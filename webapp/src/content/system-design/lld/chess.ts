import type { LldInput } from "../../../lib/sd-types";

export const chess: LldInput = {
  slug: "chess",
  name: "Chess",
  tagline: "Legal moves, a clock and two players who disagree",
  description:
    "A chess server is a game state machine plus a pure rules engine. The board and pieces answer 'what are the legal moves', the game applies one move with a version check, the clock is authoritative on the server, and spectators follow an event stream. Matchmaking races to seat two players, while a reconnect must rebuild the exact position.",
  difficulty: 3,
  concepts: ["websockets", "idempotency"],

  requirements: {
    functional: [
      "Create and join a game; assign colours",
      "Make legal moves, including castling, en passant and promotion",
      "Detect check, checkmate, stalemate and draws",
      "Clocks per player, resign and draw offers",
      "Spectate and reconnect to an ongoing game",
      "Move history and undo for analysis",
    ],
    nonFunctional: [
      "Two moves can never be applied to the same version",
      "The server is authoritative for legality and time",
      "A reconnect restores the exact position and clocks",
      "Latency under 100 ms within a region",
      "Games are durable and replayable",
    ],
  },

  entities: [
    {
      id: "game",
      name: "Game",
      kind: "class",
      responsibility: "Owns one match: board, players, turn, status and clock.",
      fields: ["id: str", "version: int", "status: GameStatus", "turn: Color"],
      methods: ["move(move, version)", "resign(color)", "offer_draw(color)"],
      relationships: [
        { to: "board", kind: "has" },
        { to: "player", kind: "has", label: "white/black" },
        { to: "clock", kind: "has" },
        { to: "move-validator", kind: "uses" },
      ],
    },
    {
      id: "board",
      name: "Board",
      kind: "class",
      responsibility: "The 8×8 position and move application.",
      fields: ["squares: dict[Square, Piece]"],
      methods: ["piece_at(square)", "apply(move)", "undo(move)", "inside(square)"],
      relationships: [{ to: "piece", kind: "has" }],
    },
    {
      id: "piece",
      name: "Piece",
      kind: "class",
      responsibility: "A colour and kind with its movement rules.",
      fields: ["color: Color", "kind: Kind", "square: Square"],
      methods: ["moves(board): set[Square]"],
    },
    {
      id: "move",
      name: "Move",
      kind: "record",
      responsibility: "One attempted move from the client.",
      fields: ["id: str", "from: Square", "to: Square", "promotion: Kind | None"],
    },
    {
      id: "player",
      name: "Player",
      kind: "class",
      responsibility: "A connected participant.",
      fields: ["id: str", "color: Color", "connected: bool"],
      methods: ["join(game)", "assign_color(color)"],
    },
    {
      id: "move-validator",
      name: "MoveValidator",
      kind: "class",
      responsibility: "Pure legality checks: shape, pins, check, special moves.",
      methods: ["is_legal(board, move): bool", "has_legal_reply(board, color): bool"],
      relationships: [
        { to: "board", kind: "uses" },
        { to: "piece", kind: "uses" },
      ],
    },
    {
      id: "clock",
      name: "Clock",
      kind: "class",
      responsibility: "Server-authoritative time per colour.",
      fields: ["remaining: dict[Color, Duration]", "increment: Duration"],
      methods: ["press(color)", "flag(color): bool"],
    },
    {
      id: "matchmaker",
      name: "Matchmaker",
      kind: "service",
      responsibility: "Pairs waiting players and creates a game.",
      methods: ["enqueue(player)", "create(): Game"],
      relationships: [
        { to: "game", kind: "uses" },
        { to: "game-store", kind: "uses" },
      ],
    },
    {
      id: "game-store",
      name: "GameStore",
      kind: "class",
      responsibility: "Durable event log and snapshots per game.",
      methods: ["save(game)", "load(gameId)", "append(gameId, event)"],
      relationships: [{ to: "game", kind: "has" }],
    },
    {
      id: "event-bus",
      name: "EventBus",
      kind: "service",
      responsibility: "Fan-out of moves and clock updates.",
      methods: ["publish(event)", "subscribe(topic, listener)"],
      relationships: [{ to: "spectator", kind: "uses", label: "notifies" }],
    },
    {
      id: "spectator",
      name: "Spectator",
      kind: "class",
      responsibility: "Reads a game without moving pieces.",
      methods: ["on_event(event)"],
    },
  ],

  stateMachine: {
    initial: "waiting",
    states: [
      { id: "waiting", label: "Waiting for players" },
      { id: "active", label: "Active" },
      { id: "check", label: "Check" },
      { id: "checkmate", label: "Checkmate" },
      { id: "stalemate", label: "Stalemate" },
      { id: "draw", label: "Draw", description: "Agreement, repetition, 50-move or insufficient material" },
      { id: "resigned", label: "Resigned" },
      { id: "finished", label: "Finished" },
    ],
    transitions: [
      { from: "waiting", to: "active", on: "start", guard: "two players" },
      { from: "active", to: "check", on: "move", guard: "king attacked" },
      { from: "check", to: "active", on: "move", guard: "resolved" },
      { from: "check", to: "checkmate", on: "move", guard: "no legal replies" },
      { from: "active", to: "stalemate", on: "move", guard: "no legal moves, not check" },
      { from: "active", to: "draw", on: "agreement or rule" },
      { from: "active", to: "resigned", on: "resign" },
      { from: "checkmate", to: "finished", on: "close" },
      { from: "stalemate", to: "finished", on: "close" },
      { from: "draw", to: "finished", on: "close" },
      { from: "resigned", to: "finished", on: "close" },
    ],
  },

  sequences: [
    {
      id: "move",
      name: "Make a move",
      steps: [
        { from: "player", to: "game", call: "move(move, version)" },
        { from: "game", to: "move-validator", call: "is_legal(board, move)" },
        { from: "move-validator", to: "board", call: "piece_at(move.from)" },
        { from: "board", to: "piece", call: "moves(board)" },
        { from: "game", to: "board", call: "apply(move)" },
        { from: "game", to: "clock", call: "press(color)" },
        { from: "game", to: "event-bus", call: "publish(move)" },
        { from: "event-bus", to: "spectator", call: "on_event(event)" },
      ],
    },
    {
      id: "match",
      name: "Start a match",
      steps: [
        { from: "matchmaker", to: "game", call: "create()" },
        { from: "matchmaker", to: "player", call: "join(game)" },
        { from: "game", to: "player", call: "assign_color(color)" },
        { from: "matchmaker", to: "game-store", call: "save(game)" },
      ],
    },
  ],

  patterns: [
    { name: "State", where: "Game", why: "Status changes only through legal events; the UI never decides the outcome." },
    { name: "Command", where: "Move", why: "Apply and undo share one object, which history and analysis reuse." },
    { name: "Strategy", where: "Piece movement", why: "Each piece kind implements its own legal-move rule." },
    { name: "Observer", where: "EventBus", why: "Spectators and other tabs react without the game knowing them." },
    { name: "Repository", where: "GameStore", why: "Snapshots plus an event log make replay and reconnect cheap." },
  ],

  concurrency: [
    "Optimistic concurrency on the game version: two clients cannot both apply a move to version n.",
    "The clock is server-authoritative; client timers are display only.",
    "Move ids make retries idempotent over a flaky WebSocket.",
    "Reconnect replays events after the client's last seen sequence.",
    "Matchmaking seats two players in one transaction, never in two.",
  ],

  snippets: [
    {
      title: "Pieces own their movement rules",
      language: "python",
      code: `from abc import ABC, abstractmethod

class Piece(ABC):
    def __init__(self, color: Color, square: Square) -> None:
        self.color = color
        self.square = square

    @abstractmethod
    def moves(self, board: "Board") -> set[Square]: ...


class Knight(Piece):
    OFFSETS = ((1, 2), (2, 1), (-1, 2), (-2, 1),
               (1, -2), (2, -1), (-1, -2), (-2, -1))

    def moves(self, board: "Board") -> set[Square]:
        return {
            self.square + offset
            for offset in self.OFFSETS
            if board.inside(self.square + offset)
        }`,
    },
    {
      title: "Versioned move application",
      language: "python",
      code: `from dataclasses import dataclass

@dataclass
class Game:
    version: int = 0

    def apply(self, move: Move, expected: int) -> None:
        if expected != self.version:
            raise StaleMove(expected, self.version)
        if not self.validator.is_legal(self.board, move):
            raise IllegalMove(move)
        self.board.apply(move)
        self.clock.press(move.piece.color)
        self.version += 1`,
    },
  ],

  extensions: [
    "Engine analysis and evaluation bars.",
    "Tournaments, pairings and rating updates.",
    "Chess960 and variant rule sets.",
    "Anti-cheat from move-time distributions.",
    "Puzzle rush and daily positions.",
  ],
};
