import type { LldInput } from "../../../lib/sd-types";

export const library: LldInput = {
  slug: "library",
  name: "Library",
  tagline: "Copies, loans, holds and fines",
  description:
    "A member searches the catalogue, checks out a physical copy and returns it before the due date. The interesting part is the copy lifecycle: one ISBN has many copies, each copy can be on a shelf, reserved, on loan or overdue, and only one member may hold it at a time. Reservations queue behind the current borrower, and fines are computed from the due date rather than stored as mutable state.",
  difficulty: 2,
  concepts: ["search-indexing", "caching", "authentication"],

  requirements: {
    functional: [
      "Search books by title, author, ISBN or subject",
      "Check out and return individual copies",
      "Renew a loan and queue a reservation",
      "Compute and collect fines",
      "Manage members, branches and copy status",
      "Notify the next member in the hold queue",
    ],
    nonFunctional: [
      "A copy is never lent to two members",
      "Returns are idempotent; fines are reproducible",
      "Search stays fast as the catalogue grows",
      "Loans survive a restart",
      "Branch staff can mark a copy lost or in repair",
    ],
  },

  entities: [
    {
      id: "library",
      name: "Library",
      kind: "class",
      responsibility: "Coordinates branches, the catalogue and lending.",
      fields: ["name: str"],
      methods: ["checkout(memberId, isbn)", "return_copy(copyId)", "search(query)"],
      relationships: [
        { to: "branch", kind: "has" },
        { to: "catalog", kind: "has" },
        { to: "reservation", kind: "has" },
        { to: "fine", kind: "uses" },
        { to: "notification", kind: "uses" },
      ],
    },
    {
      id: "member",
      name: "Member",
      kind: "class",
      responsibility: "Who borrows and holds.",
      fields: ["id: str", "name: str", "loans: list[Loan]", "holds: int"],
      methods: ["borrow(copy)", "return_copy(copy)"],
      relationships: [{ to: "loan", kind: "has" }],
    },
    {
      id: "book",
      name: "Book",
      kind: "record",
      responsibility: "The bibliographic title, shared by copies.",
      fields: ["isbn: str", "title: str", "author: str", "subjects: list[str]"],
    },
    {
      id: "book-copy",
      name: "BookCopy",
      kind: "class",
      responsibility: "One physical copy and its lifecycle.",
      fields: ["copyId: str", "isbn: str", "status: CopyStatus", "branchId: str"],
      methods: ["checkout(member)", "make_available()", "mark_lost()"],
      relationships: [{ to: "book", kind: "has" }],
    },
    {
      id: "loan",
      name: "Loan",
      kind: "class",
      responsibility: "One member holding one copy for a period.",
      fields: ["id: str", "copyId: str", "memberId: str", "dueAt: Date", "returnedAt: Date | None"],
      methods: ["create(copy, member)", "close(at)"],
      relationships: [
        { to: "book-copy", kind: "has" },
        { to: "member", kind: "has" },
      ],
    },
    {
      id: "catalog",
      name: "Catalog",
      kind: "class",
      responsibility: "Finds copies and books.",
      methods: ["find_copy(isbn): BookCopy | None", "search(query): list[Book]"],
      relationships: [
        { to: "search-index", kind: "uses" },
        { to: "book", kind: "has" },
      ],
    },
    {
      id: "search-index",
      name: "SearchIndex",
      kind: "interface",
      responsibility: "Full-text index over books.",
      methods: ["index(book)", "query(text): list[str]"],
    },
    {
      id: "reservation",
      name: "Reservation",
      kind: "class",
      responsibility: "A FIFO hold queue per title.",
      fields: ["isbn: str", "queue: list[str]"],
      methods: ["next_in_queue(): str | None"],
      relationships: [{ to: "book", kind: "has" }],
    },
    {
      id: "notification",
      name: "Notification",
      kind: "interface",
      responsibility: "Emails or pushes due dates and hold pickups.",
      methods: ["send(memberId, message)"],
    },
    {
      id: "fine",
      name: "Fine",
      kind: "class",
      responsibility: "Derives what a member owes from a returned loan.",
      fields: ["memberId: str", "amount: Money"],
      methods: ["assess(copy, returnedAt): Money"],
    },
    {
      id: "branch",
      name: "Branch",
      kind: "class",
      responsibility: "A physical location with copies.",
      fields: ["id: str", "name: str"],
      relationships: [{ to: "book-copy", kind: "has" }],
    },
  ],

  stateMachine: {
    initial: "available",
    states: [
      { id: "available", label: "Available" },
      { id: "reserved", label: "Reserved", description: "Held for the next member in the queue" },
      { id: "on-loan", label: "On loan" },
      { id: "overdue", label: "Overdue" },
      { id: "maintenance", label: "In repair" },
      { id: "lost", label: "Lost" },
    ],
    transitions: [
      { from: "available", to: "reserved", on: "reserve" },
      { from: "reserved", to: "on-loan", on: "checkout" },
      { from: "reserved", to: "available", on: "hold expired" },
      { from: "on-loan", to: "overdue", on: "due date passed" },
      { from: "on-loan", to: "available", on: "returned" },
      { from: "overdue", to: "available", on: "returned with fine" },
      { from: "available", to: "maintenance", on: "damaged" },
      { from: "maintenance", to: "available", on: "repaired" },
      { from: "on-loan", to: "lost", on: "reported lost" },
      { from: "lost", to: "available", on: "replaced" },
    ],
  },

  sequences: [
    {
      id: "checkout",
      name: "Check out a copy",
      steps: [
        { from: "member", to: "library", call: "checkout(memberId, isbn)" },
        { from: "library", to: "catalog", call: "find_copy(isbn)" },
        { from: "catalog", to: "book-copy", call: "is_available()" },
        { from: "library", to: "member", call: "borrow(copy)" },
        { from: "member", to: "loan", call: "create(copy, member)" },
        { from: "loan", to: "book-copy", call: "checkout(member)" },
        { from: "library", to: "notification", call: "send(memberId, due_date)" },
      ],
    },
    {
      id: "return",
      name: "Return a copy",
      steps: [
        { from: "member", to: "library", call: "return_copy(copyId)" },
        { from: "library", to: "loan", call: "close(now)" },
        { from: "loan", to: "book-copy", call: "make_available()" },
        { from: "library", to: "reservation", call: "next_in_queue(isbn)" },
        { from: "library", to: "member", call: "notify_hold_ready()" },
        { from: "library", to: "fine", call: "assess(copy, returnedAt)" },
      ],
    },
    {
      id: "search",
      name: "Search the catalogue",
      steps: [
        { from: "member", to: "library", call: "search(query)" },
        { from: "library", to: "catalog", call: "search(query)" },
        { from: "catalog", to: "search-index", call: "query(query)" },
      ],
    },
  ],

  patterns: [
    { name: "Repository", where: "Catalog and loans", why: "Storage can move from SQL to a search-backed catalogue behind one interface." },
    { name: "State", where: "BookCopy", why: "Lending rules depend on the copy's lifecycle, not on scattered flags." },
    { name: "Observer", where: "Reservation queue", why: "The next holder is notified when a copy returns." },
    { name: "Strategy", where: "Fine policy", why: "Per-day, capped or waive-all policies are interchangeable." },
    { name: "Factory", where: "Loan and copy creation", why: "Due dates and ids are built in one place." },
  ],

  concurrency: [
    "Checkout claims the copy with a row lock or compare-and-set; two members can never get the same copy.",
    "The hold queue is ordered and advanced in one transaction with the return.",
    "Returns are idempotent by loan id, so a double scan does not double-close or double-fine.",
    "Fines are derived from dueAt and returnedAt, so a retry produces the same amount.",
    "The search index is eventually consistent; availability is checked against the database.",
  ],

  snippets: [
    {
      title: "Atomic checkout",
      language: "python",
      code: `import threading
from dataclasses import dataclass, field

@dataclass
class BookCopy:
    id: str
    status: str = "available"
    _lock: threading.Lock = field(default_factory=threading.Lock, repr=False)

    def checkout(self, member: "Member") -> "Loan":
        with self._lock:
            if self.status != "available":
                raise CopyUnavailable(self.id)
            self.status = "on-loan"
        loan = Loan.create(self, member, due_at=days_from_now(21))
        member.loans.append(loan)
        return loan`,
    },
    {
      title: "Search behind an interface",
      language: "python",
      code: `from typing import Protocol

class SearchIndex(Protocol):
    def index(self, book: Book) -> None: ...
    def query(self, text: str) -> list[str]: ...

class Catalog:
    def __init__(self, index: SearchIndex) -> None:
        self.index = index

    def search(self, query: str) -> list[Book]:
        return [self.books[isbn] for isbn in self.index.query(query)]`,
    },
  ],

  extensions: [
    "E-book and audiobook lending with DRM-free expiry.",
    "Inter-branch transfers and a pickup locker.",
    "Recommendations from borrowing history.",
    "Self-service kiosks and RFID returns.",
    "Membership tiers and borrowing limits.",
  ],
};
