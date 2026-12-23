import type { LldInput } from "../../../lib/sd-types";

export const blackjack: LldInput = {
  slug: "blackjack",
  name: "Blackjack",
  tagline: "A shoe, a dealer and payouts that must add up",
  description:
    "Each table is a single-threaded dealer loop around rounds: bets are taken, cards are dealt from an audited shoe, players hit or stand, the dealer plays out and payouts settle. Money makes it unforgiving: a round id keys every payout so a retry never pays twice, and the shoe's shuffle is logged for fairness.",
  difficulty: 2,
  concepts: ["id-generation", "event-driven"],

  requirements: {
    functional: [
      "Seat players, take bets and deal a round",
      "Hit, stand, double, split and insurance (basic set)",
      "Dealer plays out and each hand is settled",
      "Blackjack and bust payouts per the table rules",
      "Leave the table, reconnect, view the shoe state",
    ],
    nonFunctional: [
      "The house edge comes from rules, never from bugs",
      "Payouts are exactly once per round",
      "The shoe is random and auditable",
      "A slow player cannot stall the table forever",
      "Every card drawn is recoverable from the log",
    ],
  },

  entities: [
    {
      id: "table",
      name: "BlackjackTable",
      kind: "class",
      responsibility: "One dealer loop, seats, shoe and round.",
      fields: ["id: str", "minBet: Money", "maxBet: Money"],
      methods: ["seat(player)", "deal()", "hit(player)", "stand(player)", "settle()"],
      relationships: [
        { to: "deck", kind: "has" },
        { to: "round", kind: "has" },
        { to: "player", kind: "has" },
        { to: "dealer", kind: "has" },
        { to: "rules", kind: "uses" },
        { to: "betting-service", kind: "uses" },
      ],
    },
    {
      id: "deck",
      name: "Shoe",
      kind: "class",
      responsibility: "A shuffled multi-deck shoe with a cut card.",
      fields: ["cards: list[Card]", "cut: int"],
      methods: ["draw(): Card", "shuffle(seed)", "penetration(): float"],
      relationships: [{ to: "card", kind: "has" }],
    },
    {
      id: "card",
      name: "Card",
      kind: "record",
      responsibility: "A rank and suit with its point value.",
      fields: ["rank: Rank", "suit: Suit", "value: int"],
      methods: ["reveal()"],
    },
    {
      id: "hand",
      name: "Hand",
      kind: "class",
      responsibility: "Cards held by a player or the dealer.",
      fields: ["cards: list[Card]", "bet: Money", "status: HandStatus"],
      methods: ["add(card)", "value(): int", "is_blackjack(): bool", "is_bust(): bool"],
    },
    {
      id: "player",
      name: "Player",
      kind: "class",
      responsibility: "A seated person with a bankroll and hands.",
      fields: ["id: str", "bankroll: Money", "connected: bool"],
      methods: ["bet(amount)", "credit(amount)"],
      relationships: [
        { to: "hand", kind: "has", label: "1..n" },
        { to: "round", kind: "has" },
      ],
    },
    {
      id: "dealer",
      name: "Dealer",
      kind: "class",
      responsibility: "Holds the house hand and plays by fixed rules.",
      fields: ["hand: Hand"],
      methods: ["play_out(shoe, rules)"],
      relationships: [{ to: "hand", kind: "has" }],
    },
    {
      id: "round",
      name: "Round",
      kind: "class",
      responsibility: "One deal from bets to settlement.",
      fields: ["id: str", "state: RoundState", "startedAt: Time"],
      methods: ["close()"],
    },
    {
      id: "rules",
      name: "Rules",
      kind: "class",
      responsibility: "Dealer hits soft 17, blackjack payout, splits, insurance.",
      methods: ["outcome(playerHand, dealerHand)", "payout(bet, outcome)"],
      relationships: [{ to: "hand", kind: "uses" }],
    },
    {
      id: "betting-service",
      name: "BettingService",
      kind: "service",
      responsibility: "Charges bets and pays winnings idempotently.",
      methods: ["charge(playerId, amount, roundId)", "payout(playerId, amount, roundId)"],
      relationships: [{ to: "player", kind: "uses" }],
    },
    {
      id: "event-bus",
      name: "EventBus",
      kind: "service",
      responsibility: "Card, hand and round events for UIs and audit.",
      methods: ["publish(event)", "subscribe(topic, listener)"],
      relationships: [{ to: "player", kind: "uses", label: "notifies" }],
    },
  ],

  stateMachine: {
    initial: "betting",
    states: [
      { id: "betting", label: "Betting" },
      { id: "dealing", label: "Dealing" },
      { id: "player-turns", label: "Player turns" },
      { id: "dealer-turn", label: "Dealer turn" },
      { id: "settling", label: "Settling" },
      { id: "done", label: "Done" },
    ],
    transitions: [
      { from: "betting", to: "dealing", on: "deal", guard: "bets placed and shoe ready" },
      { from: "dealing", to: "player-turns", on: "cards dealt" },
      { from: "player-turns", to: "player-turns", on: "hit or stand" },
      { from: "player-turns", to: "dealer-turn", on: "all hands done or busted" },
      { from: "dealer-turn", to: "settling", on: "dealer done" },
      { from: "settling", to: "done", on: "payouts written" },
      { from: "done", to: "betting", on: "next round" },
    ],
  },

  sequences: [
    {
      id: "hit",
      name: "Hit a hand",
      steps: [
        { from: "player", to: "table", call: "hit(player)" },
        { from: "table", to: "deck", call: "draw()" },
        { from: "deck", to: "card", call: "reveal()" },
        { from: "table", to: "hand", call: "add(card)" },
        { from: "hand", to: "rules", call: "value()" },
        { from: "table", to: "event-bus", call: "publish(state)" },
        { from: "event-bus", to: "player", call: "update()" },
      ],
    },
    {
      id: "settle",
      name: "Settle the round",
      steps: [
        { from: "table", to: "rules", call: "outcome(playerHand, dealerHand)" },
        { from: "rules", to: "hand", call: "value()" },
        { from: "table", to: "betting-service", call: "payout(playerId, amount, roundId)" },
        { from: "betting-service", to: "player", call: "credit(amount)" },
        { from: "table", to: "round", call: "close()" },
        { from: "table", to: "event-bus", call: "round_ended()" },
      ],
    },
  ],

  patterns: [
    { name: "State", where: "Round", why: "Bets, turns, dealer play and settlement are ordered phases." },
    { name: "Strategy", where: "Rules", why: "Payout tables and dealer rules vary by table." },
    { name: "Factory", where: "Shoe and hands", why: "Multi-deck shoes and split hands are built consistently." },
    { name: "Observer", where: "EventBus", why: "UIs, audit and analytics see every card event." },
    { name: "Command", where: "Hit / stand / double", why: "Each action is validated, logged and replayable." },
  ],

  concurrency: [
    "One dealer loop per table serialises actions; a player command only enqueues.",
    "Optimistic version checks stop a double-click from hitting twice.",
    "Payouts are idempotent by round id and hand id.",
    "The shoe is shuffled with an audited seed and never reshuffled mid-round.",
    "Disconnected players auto-stand after a timeout.",
  ],

  snippets: [
    {
      title: "Hand value with aces",
      language: "python",
      code: `from dataclasses import dataclass, field

@dataclass
class Hand:
    cards: list[Card] = field(default_factory=list)

    def value(self) -> int:
        total = sum(card.value for card in self.cards)
        aces = sum(1 for card in self.cards if card.rank == "A")
        while total > 21 and aces:
            total -= 10
            aces -= 1
        return total

    def is_blackjack(self) -> bool:
        return len(self.cards) == 2 and self.value() == 21`,
    },
    {
      title: "Round phases",
      language: "python",
      code: `from enum import Enum, auto

class RoundState(Enum):
    BETTING = auto()
    DEALING = auto()
    PLAYER_TURNS = auto()
    DEALER_TURN = auto()
    SETTLING = auto()
    DONE = auto()

def next_state(state: RoundState, all_done: bool, dealer_done: bool) -> RoundState:
    if state is RoundState.DEALING:
        return RoundState.PLAYER_TURNS
    if state is RoundState.PLAYER_TURNS and all_done:
        return RoundState.DEALER_TURN
    if state is RoundState.DEALER_TURN and dealer_done:
        return RoundState.SETTLING
    return state`,
    },
  ],

  extensions: [
    "Side bets (pairs, 21+3) and progressive jackpots.",
    "Card counting protection and seat limits.",
    "Tournament mode with fixed chips.",
    "Live dealer video and chat.",
    "Provably fair shoe commitments.",
  ],
};
