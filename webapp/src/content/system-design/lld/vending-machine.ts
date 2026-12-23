import type { LldInput } from "../../../lib/sd-types";

export const vendingMachine: LldInput = {
  slug: "vending-machine",
  name: "Vending machine",
  tagline: "Coins, stock and a dispenser that must agree",
  description:
    "A vending machine is a state machine around a payment flow and a mechanical dispenser. The machine accepts coins or a card, lets the customer pick a slot, verifies stock and credit, dispenses, returns change and records a transaction. Because the payment and the hardware cannot be one atomic operation, every purchase carries an id and is reconciled if the dispenser jams after the charge.",
  difficulty: 2,
  concepts: ["idempotency", "event-driven"],

  requirements: {
    functional: [
      "Accept coins, bills and cards; show credit",
      "Select a product by slot code",
      "Dispense the item and return change",
      "Refund before dispensing",
      "Restock and price items per slot",
      "Show out-of-stock and out-of-service states",
    ],
    nonFunctional: [
      "One purchase at a time per machine",
      "Never charge without dispensing (or refund)",
      "Survive power loss mid-purchase",
      "Dispense only when the sensor confirms the item left",
      "Auditable sales and cash reconciliation",
    ],
  },

  entities: [
    {
      id: "machine",
      name: "VendingMachine",
      kind: "class",
      responsibility: "Owns the session state and coordinates payment, stock and dispensing.",
      fields: ["state: State", "credit: Money", "pending: Slot | None"],
      methods: ["insert(coin)", "select(code)", "confirm()", "cancel()", "restock(code, qty)"],
      relationships: [
        { to: "inventory", kind: "has" },
        { to: "payment", kind: "has" },
        { to: "dispenser", kind: "uses" },
        { to: "transaction", kind: "has", label: "current" },
      ],
    },
    {
      id: "inventory",
      name: "Inventory",
      kind: "class",
      responsibility: "Maps slot codes to slots and answers stock queries.",
      fields: ["slots: dict[str, Slot]"],
      methods: ["find(code): Slot | None", "add(code, qty)", "take(code)"],
      relationships: [{ to: "slot", kind: "has" }],
    },
    {
      id: "slot",
      name: "Slot",
      kind: "class",
      responsibility: "One shelf position: product, price and quantity.",
      fields: ["code: str", "product: Product", "price: Money", "quantity: int"],
      methods: ["take_one()", "increase(n)"],
      relationships: [{ to: "product", kind: "has" }],
    },
    {
      id: "product",
      name: "Product",
      kind: "record",
      responsibility: "What is being sold.",
      fields: ["sku: str", "name: str", "size: str"],
    },
    {
      id: "payment",
      name: "Payment",
      kind: "class",
      responsibility: "Accumulates credit and settles or refunds it.",
      fields: ["credit: Money"],
      methods: ["insert(coin)", "commit(amount): PaymentId", "refund()"],
      relationships: [
        { to: "coin-acceptor", kind: "uses" },
        { to: "card-terminal", kind: "uses" },
      ],
    },
    {
      id: "coin-acceptor",
      name: "CoinAcceptor",
      kind: "interface",
      responsibility: "Validates coins and returns change.",
      methods: ["accept(coin): bool", "return_change(amount)"],
    },
    {
      id: "card-terminal",
      name: "CardTerminal",
      kind: "interface",
      responsibility: "Charges and reverses card payments.",
      methods: ["charge(amount): PaymentId", "reverse(paymentId)"],
    },
    {
      id: "dispenser",
      name: "Dispenser",
      kind: "interface",
      responsibility: "Releases an item and reports the sensor.",
      methods: ["can_dispense(slot): bool", "dispense(slot): bool", "sensor_clear(): bool"],
    },
    {
      id: "transaction",
      name: "Transaction",
      kind: "class",
      responsibility: "Idempotent record of one purchase.",
      fields: ["id: str", "slot: str", "amount: Money", "payment_id: str | None", "status: Status"],
      methods: ["complete(paymentId)", "refund(reason)"],
    },
    {
      id: "restock-service",
      name: "RestockService",
      kind: "service",
      responsibility: "Refills slots and records cash collections.",
      methods: ["restock(machineId, code, qty)"],
      relationships: [{ to: "machine", kind: "uses" }],
    },
  ],

  stateMachine: {
    initial: "idle",
    states: [
      { id: "idle", label: "Idle" },
      { id: "has-credit", label: "Has credit" },
      { id: "item-selected", label: "Item selected" },
      { id: "dispensing", label: "Dispensing" },
      { id: "refunding", label: "Refunding" },
      { id: "out-of-service", label: "Out of service" },
    ],
    transitions: [
      { from: "idle", to: "has-credit", on: "coin inserted" },
      { from: "has-credit", to: "has-credit", on: "coin inserted" },
      { from: "has-credit", to: "item-selected", on: "item selected", guard: "in stock" },
      { from: "item-selected", to: "dispensing", on: "confirm", guard: "credit >= price and dispenser ready" },
      { from: "item-selected", to: "has-credit", on: "cancel" },
      { from: "dispensing", to: "idle", on: "dispensed and change returned" },
      { from: "has-credit", to: "refunding", on: "cancel" },
      { from: "refunding", to: "idle", on: "refunded" },
      { from: "idle", to: "out-of-service", on: "hardware fault" },
      { from: "out-of-service", to: "idle", on: "service reset" },
    ],
  },

  sequences: [
    {
      id: "buy",
      name: "Buy an item",
      steps: [
        { from: "machine", to: "coin-acceptor", call: "accept(coin)" },
        { from: "machine", to: "inventory", call: "find(code)" },
        { from: "inventory", to: "slot", call: "take_one()" },
        { from: "machine", to: "payment", call: "commit(price)" },
        { from: "machine", to: "dispenser", call: "dispense(slot)" },
        { from: "machine", to: "coin-acceptor", call: "return_change(credit - price)" },
        { from: "machine", to: "transaction", call: "complete(paymentId)" },
      ],
    },
    {
      id: "restock",
      name: "Restock a slot",
      steps: [
        { from: "restock-service", to: "machine", call: "restock(code, qty)" },
        { from: "machine", to: "inventory", call: "add(code, qty)" },
        { from: "inventory", to: "slot", call: "increase(qty)" },
      ],
    },
  ],

  patterns: [
    { name: "State", where: "VendingMachine", why: "The legal order (pay → select → dispense) lives in one place, not in scattered ifs." },
    { name: "Strategy", where: "CoinAcceptor, CardTerminal", why: "Payment methods are interchangeable and testable without hardware." },
    { name: "Command", where: "Transaction", why: "Each purchase has an id and can be completed or reversed after a failure." },
    { name: "Repository", where: "Inventory", why: "Stock can move from memory to a database behind the same query surface." },
  ],

  concurrency: [
    "One purchase at a time per machine: a mutex around the session state.",
    "The dispense sensor must confirm the item left before the transaction is marked complete.",
    "Card charge and dispense are not atomic: record the payment id first and reconcile a jam on startup.",
    "Restock and cash collection are blocked while a purchase is in progress.",
  ],

  snippets: [
    {
      title: "State-guarded purchase",
      language: "python",
      code: `from enum import Enum, auto

class State(Enum):
    IDLE = auto()
    HAS_CREDIT = auto()
    ITEM_SELECTED = auto()
    DISPENSING = auto()


class VendingMachine:
    def __init__(self, inventory, payment, dispenser):
        self.state = State.IDLE
        self.inventory = inventory
        self.payment = payment
        self.dispenser = dispenser
        self.pending = None

    def select(self, code: str) -> None:
        if self.state is not State.HAS_CREDIT:
            raise InvalidState(self.state)
        slot = self.inventory.find(code)
        if slot is None or not self.dispenser.can_dispense(slot):
            raise OutOfStock(code)
        self.pending = slot
        self.state = State.ITEM_SELECTED`,
    },
    {
      title: "A retry-safe transaction",
      language: "python",
      code: `from dataclasses import dataclass, field
from uuid import uuid4

@dataclass
class Transaction:
    id: str = field(default_factory=lambda: uuid4().hex)
    amount: int = 0
    status: str = "pending"
    payment_id: str | None = None

    def complete(self, payment_id: str) -> None:
        if self.status == "completed":
            return  # the same call after a retry is harmless
        self.payment_id = payment_id
        self.status = "completed"

    def refund(self, reason: str) -> None:
        if self.status == "refunded":
            return
        self.status = "refunded"`,
    },
  ],

  extensions: [
    "Contactless and mobile wallet payments.",
    "Telemetry for stock and faults across a fleet.",
    "Age-restricted products with ID checks.",
    "Cashless-only machines with a remote price list.",
    "Dynamic pricing and promotions.",
  ],
};
