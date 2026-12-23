import type { LldInput } from "../../../lib/sd-types";

export const atm: LldInput = {
  slug: "atm",
  name: "ATM",
  tagline: "Cash withdrawal with a card, a PIN and a dispenser",
  description:
    "An ATM session is a small state machine wrapped around unreliable hardware: insert a card, authenticate a PIN, choose a transaction, validate funds with the bank, dispense cash and print a receipt. Hardware devices sit behind interfaces so the machine can be tested without a real dispenser, and every money movement is tied to one idempotent transaction id that can be reconciled after a jam or power loss.",
  difficulty: 2,
  concepts: ["authentication", "idempotency", "distributed-locks", "ledger"],

  requirements: {
    functional: [
      "Authenticate a card and PIN, with retry limits and card capture",
      "Withdraw cash in supported denominations",
      "Accept deposits and print a receipt",
      "Show the account balance",
      "Debit or credit the bank account for each transaction",
      "Cancel at any point and eject the card",
    ],
    nonFunctional: [
      "Never dispense cash without a committed debit",
      "Recover safely from a power loss or dispenser jam",
      "One session per machine at a time",
      "Every operation is auditable with a transaction id",
      "Hardware faults fail closed, not open",
    ],
  },

  entities: [
    {
      id: "atm-controller",
      name: "AtmController",
      kind: "class",
      responsibility: "Orchestrates a session and talks to the bank and the hardware through interfaces.",
      fields: ["session: AtmSession", "bank: BankNetwork", "dispenser: CashDispenser"],
      methods: ["run(): void", "handle(event: AtmEvent): void"],
      relationships: [
        { to: "atm-session", kind: "has", label: "one active session" },
        { to: "bank-network", kind: "uses" },
        { to: "cash-dispenser", kind: "uses" },
        { to: "deposit-acceptor", kind: "uses" },
      ],
    },
    {
      id: "atm-session",
      name: "AtmSession",
      kind: "class",
      responsibility: "Owns the legal state transitions for one card.",
      fields: ["state: State", "card: Card | null", "pinAttempts: int", "txnId: string"],
      methods: ["insertCard(card)", "enterPin(pin): bool", "selectTransaction(kind)", "cancel()", "eject()"],
      relationships: [
        { to: "card-reader", kind: "uses" },
        { to: "pin-pad", kind: "uses" },
        { to: "transaction-log", kind: "has" },
      ],
    },
    {
      id: "card-reader",
      name: "CardReader",
      kind: "interface",
      responsibility: "Reads, ejects and captures cards.",
      methods: ["read(): Card", "eject(): void", "capture(): void"],
    },
    {
      id: "pin-pad",
      name: "PinPad",
      kind: "interface",
      responsibility: "Collects the PIN and the amount.",
      methods: ["readPin(): string", "readAmount(): Money", "prompt(text)"],
    },
    {
      id: "cash-dispenser",
      name: "CashDispenser",
      kind: "interface",
      responsibility: "Checks cassette levels and dispenses notes.",
      fields: ["cassettes: map<Denomination, int>"],
      methods: ["canDispense(amount): bool", "dispense(amount): Dispensed", "reconcile(): void"],
    },
    {
      id: "deposit-acceptor",
      name: "DepositAcceptor",
      kind: "interface",
      responsibility: "Validates and counts deposited notes.",
      methods: ["accept(): Money", "reject(): void"],
    },
    {
      id: "receipt-printer",
      name: "ReceiptPrinter",
      kind: "interface",
      responsibility: "Prints or emails a receipt.",
      methods: ["print(receipt: Receipt): void"],
    },
    {
      id: "bank-network",
      name: "BankNetwork",
      kind: "service",
      responsibility: "Authorises the card and moves money on the account.",
      methods: ["authorize(card, pin): Auth", "debit(accountId, amount, txnId)", "credit(accountId, amount, txnId)", "balance(accountId)"],
      relationships: [{ to: "account", kind: "uses" }],
    },
    {
      id: "account",
      name: "Account",
      kind: "record",
      responsibility: "The balance a transaction changes.",
      fields: ["accountId: string", "balance: Money", "currency: string"],
      methods: ["debit(amount)", "credit(amount)", "verifyPin(pin): bool"],
    },
    {
      id: "transaction-log",
      name: "TransactionLog",
      kind: "class",
      responsibility: "Durable record of every attempt, for audit and reconciliation.",
      fields: ["txnId: string", "kind: Kind", "amount: Money", "status: Status"],
      methods: ["append(entry)", "pending(): Entry[]", "settle(txnId, result)"],
    },
  ],

  stateMachine: {
    initial: "idle",
    states: [
      { id: "idle", label: "Idle" },
      { id: "card-inserted", label: "Card inserted" },
      { id: "pin-entry", label: "PIN entry" },
      { id: "authenticated", label: "Authenticated" },
      { id: "transaction", label: "Choose transaction" },
      { id: "dispensing", label: "Dispensing" },
      { id: "complete", label: "Complete" },
      { id: "out-of-service", label: "Out of service", description: "Card captured or hardware fault" },
    ],
    transitions: [
      { from: "idle", to: "card-inserted", on: "card inserted" },
      { from: "card-inserted", to: "pin-entry", on: "card read" },
      { from: "pin-entry", to: "authenticated", on: "correct PIN", guard: "attempts < 3" },
      { from: "pin-entry", to: "pin-entry", on: "wrong PIN", guard: "attempts < 3" },
      { from: "pin-entry", to: "out-of-service", on: "wrong PIN", guard: "attempts = 3 → capture" },
      { from: "authenticated", to: "transaction", on: "select transaction" },
      { from: "transaction", to: "dispensing", on: "confirm withdrawal", guard: "funds OK and dispenser can pay" },
      { from: "transaction", to: "authenticated", on: "cancel" },
      { from: "dispensing", to: "complete", on: "cash dispensed" },
      { from: "dispensing", to: "out-of-service", on: "jam", guard: "reversal required" },
      { from: "complete", to: "idle", on: "card ejected" },
      { from: "out-of-service", to: "idle", on: "service reset" },
    ],
  },

  sequences: [
    {
      id: "withdraw",
      name: "Withdraw cash",
      steps: [
        { from: "atm-controller", to: "card-reader", call: "read()" },
        { from: "atm-controller", to: "pin-pad", call: "readPin()" },
        { from: "atm-controller", to: "bank-network", call: "authorize(card, pin)" },
        { from: "bank-network", to: "account", call: "verifyPin(pin)" },
        { from: "atm-controller", to: "bank-network", call: "debit(accountId, amount, txnId)" },
        { from: "bank-network", to: "account", call: "debit(amount)" },
        { from: "atm-controller", to: "cash-dispenser", call: "canDispense(amount)" },
        { from: "atm-controller", to: "cash-dispenser", call: "dispense(amount)" },
        { from: "atm-controller", to: "receipt-printer", call: "print(receipt)" },
        { from: "atm-controller", to: "card-reader", call: "eject()" },
      ],
    },
    {
      id: "deposit",
      name: "Deposit notes",
      steps: [
        { from: "atm-controller", to: "deposit-acceptor", call: "accept()" },
        { from: "atm-controller", to: "bank-network", call: "credit(accountId, amount, txnId)" },
        { from: "bank-network", to: "account", call: "credit(amount)" },
        { from: "atm-controller", to: "receipt-printer", call: "print(receipt)" },
      ],
    },
  ],

  patterns: [
    {
      name: "State",
      where: "AtmSession",
      why: "One object owns the legal transitions; hardware events can never skip a step.",
    },
    {
      name: "Strategy",
      where: "BankNetwork, CashDispenser, DepositAcceptor",
      why: "Swap real hardware and the bank simulator behind the same interfaces.",
    },
    {
      name: "Command",
      where: "Withdraw, Deposit, BalanceQuery",
      why: "Every transaction has execute and reverse, which is what recovery needs.",
    },
    {
      name: "Repository",
      where: "TransactionLog",
      why: "Pending entries survive a crash and are reconciled on startup.",
    },
  ],

  concurrency: [
    "One session per machine: a process-level lock prevents two cards being handled at once.",
    "Debit and dispense cannot be atomic across the bank and the hardware: debit first with a txn id, dispense with retries, and reconcile any stuck txn on startup.",
    "Cassette updates use compare-and-swap; a jam reverses the debit before the card is returned.",
    "The transaction log is append-only and idempotent by txn id, so a retried message is harmless.",
  ],

  snippets: [
    {
      title: "Hardware behind interfaces",
      language: "python",
      code: `from abc import ABC, abstractmethod

class CardReader(ABC):
    @abstractmethod
    def read(self) -> Card: ...

    @abstractmethod
    def eject(self) -> None: ...

    @abstractmethod
    def capture(self) -> None: ...


class Dispenser(ABC):
    @abstractmethod
    def can_dispense(self, amount: Money) -> bool: ...

    @abstractmethod
    def dispense(self, amount: Money) -> Dispensed: ...`,
    },
    {
      title: "Session state handling",
      language: "python",
      code: `from enum import Enum, auto

class State(Enum):
    IDLE = auto()
    CARD_INSERTED = auto()
    PIN_ENTRY = auto()
    AUTHENTICATED = auto()
    DISPENSING = auto()


class Session:
    def handle(self, event: Event) -> None:
        match (self.state, event):
            case (State.IDLE, CardInserted()):
                self.state = State.CARD_INSERTED
            case (State.PIN_ENTRY, PinEntered(pin)) if self.bank.authorize(self.card, pin):
                self.state = State.AUTHENTICATED
            case (State.PIN_ENTRY, PinEntered()):
                self.attempts += 1
                if self.attempts >= 3:
                    self.state = State.OUT_OF_SERVICE
            case _:
                raise UnexpectedEvent(event)`,
    },
  ],

  extensions: [
    "Contactless cards and mobile wallet authentication.",
    "Cash recycling (deposited notes feed withdrawals).",
    "Multi-language UI and accessibility audio prompts.",
    "Remote monitoring of cassette levels and faults.",
    "Email receipts and statement printing.",
  ],
};
