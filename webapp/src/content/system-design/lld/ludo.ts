import type { LldInput } from "../../../lib/sd-types";

export const ludo: LldInput = {
  slug: "ludo",
  name: "Ludo",
  tagline: "Dice, four tokens and a turn clock",
  description:
    "A Ludo server is a turn state machine over a shared board. The server rolls the dice, enforces the rules variant, validates the chosen token move and resolves captures; clients only animate what the server already decided. Each token has its own lifecycle (home, on track, safe, captured, finished) and the game must survive reconnects and idle players.",
  difficulty: 2,
  concepts: ["websockets", "id-generation", "event-driven"],

  requirements: {
    functional: [
      "Create/join a game with 2-4 players and colours",
      "Roll the dice, move a chosen token, capture opponents, enter on a six",
      "Handle extra turns on a six or a capture",
      "Safe cells, home column and finishing all tokens",
      "Turn timer with auto-play on timeout",
      "Reconnect and spectate",
    ],
    nonFunctional: [
      "One authoritative dice roll per turn",
      "A move is applied once; retries are idempotent",
      "A disconnected player cannot stall the game",
      "State survives a server restart",
      "Latency under 100 ms within a region",
    ],
  },

  entities: [
    {
      id: "ludo-game",
      name: "LudoGame",
      kind: "class",
      responsibility: "Owns the board, players, turn and rules version.",
      fields: ["id: str", "version: int", "turn: int", "status: Status"],
      methods: ["roll()", "move(tokenId, steps)", "timeout()"],
      relationships: [
        { to: "player", kind: "has" },
        { to: "board", kind: "has" },
        { to: "turn-manager", kind: "has" },
        { to: "rules", kind: "uses" },
        { to: "dice", kind: "uses" },
      ],
    },
    {
      id: "player",
      name: "Player",
      kind: "class",
      responsibility: "One colour and its four tokens.",
      fields: ["id: str", "color: Color", "connected: bool"],
      methods: ["choose(moves)", "update(state)"],
      relationships: [{ to: "token", kind: "has", label: "4" }],
    },
    {
      id: "token",
      name: "Token",
      kind: "class",
      responsibility: "Position and lifecycle of one pawn.",
      fields: ["id: str", "player: int", "position: int", "state: TokenState"],
      methods: ["enter(start)", "advance(steps)", "capture()", "finish()"],
      relationships: [{ to: "path", kind: "uses" }],
    },
    {
      id: "dice",
      name: "Dice",
      kind: "class",
      responsibility: "Server-side random roll with an audit trail.",
      methods: ["roll(): int"],
    },
    {
      id: "path",
      name: "Path",
      kind: "class",
      responsibility: "Main track, start offsets, safe cells and home columns.",
      fields: ["length: int", "starts: list[int]", "safe: set[int]"],
      methods: ["next_position(pos, steps, player)", "is_safe(pos)", "reset(token)"],
      relationships: [{ to: "board", kind: "has" }],
    },
    {
      id: "board",
      name: "Board",
      kind: "class",
      responsibility: "The static geometry of the track.",
      fields: ["cells: list[Cell]"],
    },
    {
      id: "rules",
      name: "Rules",
      kind: "class",
      responsibility: "Legal moves, captures, extra turns and win conditions.",
      methods: ["legal_moves(player, roll)", "capture(token)", "winner()"],
      relationships: [
        { to: "board", kind: "uses" },
        { to: "token", kind: "uses" },
      ],
    },
    {
      id: "turn-manager",
      name: "TurnManager",
      kind: "class",
      responsibility: "Advances the turn and enforces the timer.",
      methods: ["next()", "deadline()"],
      relationships: [{ to: "dice", kind: "uses" }],
    },
    {
      id: "matchmaker",
      name: "Matchmaker",
      kind: "service",
      responsibility: "Groups waiting players into a game.",
      methods: ["enqueue(player)", "create(): LudoGame"],
    },
    {
      id: "event-bus",
      name: "EventBus",
      kind: "service",
      responsibility: "Publishes turns, rolls and captures.",
      methods: ["publish(event)", "subscribe(topic, listener)"],
      relationships: [{ to: "player", kind: "uses", label: "notifies" }],
    },
  ],

  stateMachine: {
    initial: "home",
    states: [
      { id: "home", label: "Home" },
      { id: "active", label: "On track" },
      { id: "safe", label: "Safe cell" },
      { id: "captured", label: "Captured" },
      { id: "finished", label: "Finished" },
    ],
    transitions: [
      { from: "home", to: "active", on: "roll six", guard: "start cell free or own" },
      { from: "active", to: "safe", on: "land safe" },
      { from: "safe", to: "active", on: "leave safe" },
      { from: "active", to: "captured", on: "opponent lands" },
      { from: "safe", to: "captured", on: "opponent lands", guard: "variant allows" },
      { from: "captured", to: "home", on: "reset" },
      { from: "active", to: "finished", on: "reach home column end" },
      { from: "safe", to: "finished", on: "reach home column end" },
    ],
  },

  sequences: [
    {
      id: "turn",
      name: "Play one turn",
      steps: [
        { from: "player", to: "ludo-game", call: "roll()" },
        { from: "ludo-game", to: "dice", call: "roll()" },
        { from: "dice", to: "ludo-game", call: "value" },
        { from: "ludo-game", to: "rules", call: "legal_moves(player, value)" },
        { from: "rules", to: "token", call: "position()" },
        { from: "ludo-game", to: "player", call: "choose(moves)" },
        { from: "player", to: "ludo-game", call: "move(tokenId, steps)" },
        { from: "ludo-game", to: "path", call: "next_position(pos, steps, player)" },
        { from: "ludo-game", to: "rules", call: "capture(token)" },
        { from: "ludo-game", to: "event-bus", call: "publish(turn)" },
        { from: "event-bus", to: "player", call: "update(state)" },
      ],
    },
    {
      id: "capture",
      name: "Capture an opponent",
      steps: [
        { from: "rules", to: "token", call: "capture()" },
        { from: "token", to: "path", call: "reset()" },
        { from: "ludo-game", to: "event-bus", call: "token_captured()" },
        { from: "event-bus", to: "player", call: "animate()" },
      ],
    },
  ],

  patterns: [
    { name: "State", where: "Token", why: "Home, active, safe, captured and finished have different legal actions." },
    { name: "Strategy", where: "Rules", why: "Classic, quick and house variants share one game loop." },
    { name: "Command", where: "Move", why: "Validate, apply and replay a move from the event log." },
    { name: "Observer", where: "EventBus", why: "Players and spectators react without the game knowing them." },
    { name: "Template Method", where: "TurnManager", why: "Roll → choose → move → capture → next turn is fixed; steps vary." },
  ],

  concurrency: [
    "The server rolls the dice; clients may only animate the result.",
    "One move per turn guarded by the game version, so a double click cannot move twice.",
    "The turn timer is server-side and auto-plays on expiry.",
    "Reconnect rebuilds state from the event log instead of trusting the client.",
    "The RNG is seeded and audited for tournament play.",
  ],

  snippets: [
    {
      title: "Token lifecycle",
      language: "python",
      code: `from dataclasses import dataclass
from enum import Enum, auto

class TokenState(Enum):
    HOME = auto()
    ACTIVE = auto()
    SAFE = auto()
    CAPTURED = auto()
    FINISHED = auto()

@dataclass
class Token:
    player: int
    position: int = -1
    state: TokenState = TokenState.HOME

    def enter(self, start: int) -> None:
        if self.state is not TokenState.HOME:
            raise InvalidMove(self.state)
        self.position = start
        self.state = TokenState.ACTIVE`,
    },
    {
      title: "The path owns geometry",
      language: "python",
      code: `class Path:
    def __init__(self, length: int, starts: list[int], safe: set[int]) -> None:
        self.length = length
        self.starts = starts
        self.safe = safe

    def next_position(self, position: int, steps: int, player: int) -> int:
        if position < 0:
            return self.starts[player] if steps == 6 else position
        return (position + steps) % self.length

    def is_safe(self, position: int) -> bool:
        return position in self.safe`,
    },
  ],

  extensions: [
    "Ranked seasons and tournaments.",
    "AI opponents for solo play.",
    "Chat, emotes and replays.",
    "Board skins and variants (quick Ludo, team Ludo).",
    "Anti-collusion for ranked games.",
  ],
};
