import type { LldInput } from "../../../lib/sd-types";

export const jigsawPuzzle: LldInput = {
  slug: "jigsaw-puzzle",
  name: "Jigsaw puzzle",
  tagline: "Edges that match and groups that merge",
  description:
    "A puzzle starts as a shuffled set of pieces, each with four edge shapes. Dropping a piece on its correct cell places it; placing it next to a compatible neighbour merges the two groups. Groups are disjoint sets, so a union-find is the core data structure, and progress is just the number of groups left (one means solved).",
  difficulty: 2,
  concepts: ["sharding", "caching"],

  requirements: {
    functional: [
      "Create a puzzle from an image with rows and columns",
      "Shuffle pieces onto a table",
      "Drop a piece on a cell; snap when the cell and edges match",
      "Merge neighbouring groups when edges fit",
      "Undo a placement; save and resume progress",
      "Support collaborative play and progress updates",
    ],
    nonFunctional: [
      "Never merge two incompatible edges",
      "A piece belongs to exactly one group",
      "Placement is idempotent under retries",
      "Progress survives a refresh",
      "Image chunks load incrementally",
    ],
  },

  entities: [
    {
      id: "puzzle",
      name: "Puzzle",
      kind: "class",
      responsibility: "Creates pieces from an image and tracks the board.",
      fields: ["id: str", "rows: int", "cols: int"],
      methods: ["create(rows, cols)", "progress(): float"],
      relationships: [
        { to: "piece", kind: "has" },
        { to: "board", kind: "has" },
        { to: "image-service", kind: "uses" },
        { to: "puzzle-store", kind: "uses" },
      ],
    },
    {
      id: "piece",
      name: "Piece",
      kind: "class",
      responsibility: "One tile with a position and four edges.",
      fields: ["id: int", "row: int", "col: int", "position: Cell | None"],
      methods: ["edges(): tuple[Edge, ...]", "place(cell)", "pick_up()"],
      relationships: [
        { to: "edge", kind: "has", label: "4" },
        { to: "group", kind: "uses" },
      ],
    },
    {
      id: "edge",
      name: "Edge",
      kind: "record",
      responsibility: "A shape (tab/blank/flat) and the id shared by matching halves.",
      fields: ["id: int", "shape: Shape"],
    },
    {
      id: "board",
      name: "Board",
      kind: "class",
      responsibility: "The grid of cells and placed pieces.",
      fields: ["cells: dict[Cell, Piece]"],
      methods: ["drop(piece, cell): bool", "shuffle()", "is_solved(): bool"],
      relationships: [{ to: "piece", kind: "has" }],
    },
    {
      id: "group",
      name: "Group",
      kind: "class",
      responsibility: "A connected set of pieces; the unit of progress.",
      fields: ["root: int", "size: int"],
      methods: ["merge(other): Group"],
      relationships: [{ to: "piece", kind: "has" }],
    },
    {
      id: "image-service",
      name: "ImageService",
      kind: "service",
      responsibility: "Slices an image into tiles and thumbnails.",
      methods: ["slice(image, rows, cols): list[bytes]"],
      relationships: [{ to: "puzzle-store", kind: "uses" }],
    },
    {
      id: "puzzle-store",
      name: "PuzzleStore",
      kind: "service",
      responsibility: "Stores image chunks and piece metadata.",
      methods: ["put(key, bytes)", "get(key): bytes"],
    },
    {
      id: "progress-service",
      name: "ProgressService",
      kind: "service",
      responsibility: "Saves and broadcasts progress per puzzle.",
      methods: ["save(puzzleId, progress)", "load(puzzleId): Progress"],
      relationships: [{ to: "board", kind: "uses" }],
    },
    {
      id: "player",
      name: "Player",
      kind: "class",
      responsibility: "Moves pieces and sees progress.",
      methods: ["drag(piece, cell)", "progress()"],
    },
    {
      id: "event-bus",
      name: "EventBus",
      kind: "service",
      responsibility: "Fan-out of placement and merge events.",
      methods: ["publish(event)", "subscribe(topic, listener)"],
      relationships: [{ to: "player", kind: "uses", label: "notifies" }],
    },
  ],

  stateMachine: {
    initial: "scattered",
    states: [
      { id: "scattered", label: "Scattered" },
      { id: "placed", label: "Placed" },
      { id: "joined", label: "Joined" },
      { id: "complete", label: "Complete" },
    ],
    transitions: [
      { from: "scattered", to: "placed", on: "drop", guard: "correct cell" },
      { from: "placed", to: "joined", on: "neighbour match" },
      { from: "joined", to: "complete", on: "group covers the board" },
      { from: "placed", to: "scattered", on: "pick up" },
      { from: "joined", to: "placed", on: "undo merge" },
    ],
  },

  sequences: [
    {
      id: "start",
      name: "Start a puzzle",
      steps: [
        { from: "player", to: "puzzle", call: "create(rows, cols)" },
        { from: "puzzle", to: "image-service", call: "slice(image, rows, cols)" },
        { from: "image-service", to: "puzzle-store", call: "put(chunkKey, bytes)" },
        { from: "puzzle", to: "piece", call: "new(region, edges)" },
        { from: "puzzle", to: "board", call: "shuffle()" },
      ],
    },
    {
      id: "place",
      name: "Place a piece",
      steps: [
        { from: "player", to: "board", call: "drop(piece, cell)" },
        { from: "board", to: "piece", call: "position()" },
        { from: "board", to: "group", call: "merge(piece)" },
        { from: "group", to: "progress-service", call: "save(progress)" },
        { from: "progress-service", to: "event-bus", call: "updated()" },
        { from: "event-bus", to: "player", call: "progress()" },
      ],
    },
  ],

  patterns: [
    { name: "Composite", where: "Group", why: "A merged group behaves like one piece for further merges." },
    { name: "Union-Find", where: "Group roots", why: "Merging two groups is near O(1) and avoids duplicate membership." },
    { name: "Flyweight", where: "Edge shapes", why: "Tabs and blanks are shared shapes keyed by id, not per-piece objects." },
    { name: "Observer", where: "ProgressService", why: "Players and other tabs see progress without polling." },
    { name: "Repository", where: "PuzzleStore", why: "Chunks can move from local disk to object storage behind one interface." },
  ],

  concurrency: [
    "Group merges take the union-find lock; two neighbours merging at once must not create two roots.",
    "Placement carries a version so a retried drop is idempotent.",
    "Image chunks upload through signed URLs and are content-addressed.",
    "Progress writes are debounced; the board is rebuilt from placements on load.",
    "Collaborative puzzles use one authoritative board per room.",
  ],

  snippets: [
    {
      title: "Edge compatibility",
      language: "python",
      code: `from dataclasses import dataclass
from enum import Enum

class Shape(Enum):
    TAB = 1
    BLANK = -1
    FLAT = 0

@dataclass(frozen=True)
class Edge:
    id: int
    shape: Shape

def fits(a: Edge, b: Edge) -> bool:
    if a.shape is Shape.FLAT or b.shape is Shape.FLAT:
        return False
    return a.id == b.id and a.shape.value == -b.shape.value`,
    },
    {
      title: "Groups as union-find",
      language: "python",
      code: `class Groups:
    def __init__(self) -> None:
        self.parent: dict[int, int] = {}

    def find(self, item: int) -> int:
        self.parent.setdefault(item, item)
        while self.parent[item] != item:
            self.parent[item] = self.parent[self.parent[item]]
            item = self.parent[item]
        return item

    def union(self, a: int, b: int) -> int:
        root_a, root_b = self.find(a), self.find(b)
        if root_a != root_b:
            self.parent[root_b] = root_a
        return root_a`,
    },
  ],

  extensions: [
    "Daily puzzles and leaderboards.",
    "Team rooms with cursors and chat.",
    "Rotatable pieces and irregular cuts.",
    "Hint that highlights one compatible neighbour.",
    "Custom images with moderation.",
  ],
};
