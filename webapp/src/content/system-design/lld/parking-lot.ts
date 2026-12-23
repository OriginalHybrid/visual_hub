import type { LldInput } from "../../../lib/sd-types";

export const parkingLot: LldInput = {
  slug: "parking-lot",
  name: "Parking lot",
  tagline: "Ticket, spot allocation and hourly billing",
  description:
    "Entry assigns a compatible free spot, reserves it atomically, creates a ticket and opens the barrier. Exit prices the ticket, charges the payment service, releases the spot and opens the second barrier. Allocation and pricing are strategies, the spot and ticket lifecycles are state machines, and every gate action is idempotent so a retry or a flaky sensor can never double-charge or double-book.",
  difficulty: 2,
  concepts: ["distributed-locks", "idempotency", "caching", "horizontal-scaling"],

  requirements: {
    functional: [
      "Assign a compatible spot on entry (motorcycle, car, EV, truck)",
      "Issue a ticket, handle a lost ticket and reservations",
      "Price by duration, spot type and time of day",
      "Pay at exit (or prepay) and open the barrier",
      "Display live capacity per level and per type",
      "Admin: pricing rules, spots, hours and maintenance",
    ],
    nonFunctional: [
      "Never assign one spot to two vehicles",
      "Gate latency under ~500 ms",
      "Survive a network outage with offline gates and reconciliation",
      "Accurate occupancy counts; idempotent payments",
      "Scale to many lots from one control plane",
    ],
  },

  entities: [
    {
      id: "parking-lot",
      name: "ParkingLot",
      kind: "class",
      responsibility: "Coordinates entry and exit for one lot.",
      fields: ["lotId: string", "levels: Level[]", "pricing: PricingStrategy"],
      methods: ["enter(plate, type): Ticket", "checkout(ticketId): Receipt", "occupancy(): Counts"],
      relationships: [
        { to: "level", kind: "has" },
        { to: "spot-allocator", kind: "uses" },
        { to: "pricing-strategy", kind: "uses" },
        { to: "ticket-repository", kind: "uses" },
        { to: "payment-service", kind: "uses" },
        { to: "capacity-display", kind: "uses" },
      ],
    },
    {
      id: "level",
      name: "Level",
      kind: "class",
      responsibility: "A floor with its spots and counters.",
      fields: ["number: int", "spots: Spot[]"],
      methods: ["freeSpots(size): Spot[]", "countBySize(): Counts"],
      relationships: [{ to: "spot", kind: "has" }],
    },
    {
      id: "spot",
      name: "Spot",
      kind: "class",
      responsibility: "One physical bay with an atomic status.",
      fields: ["id: string", "size: Size", "state: State", "reservedUntil: Time"],
      methods: ["tryReserve(): bool", "occupy()", "release()", "block()"],
      relationships: [{ to: "ticket", kind: "has", label: "current ticket" }],
    },
    {
      id: "vehicle",
      name: "Vehicle",
      kind: "record",
      responsibility: "What is being parked.",
      fields: ["plate: string", "type: Size", "isEv: bool"],
    },
    {
      id: "ticket",
      name: "Ticket",
      kind: "class",
      responsibility: "The contract between entry and exit.",
      fields: ["ticketId: string", "spotId: string", "entryAt: Time", "exitAt: Time", "fee: Money", "state: State"],
      methods: ["close(at)", "setFee(amount)", "markPaid(paymentId)"],
      relationships: [{ to: "vehicle", kind: "has" }],
    },
    {
      id: "entry-gate",
      name: "EntryGate",
      kind: "service",
      responsibility: "Reads the plate, asks the lot, opens the barrier.",
      methods: ["open()", "close()", "sensorTripped(): bool"],
      relationships: [{ to: "parking-lot", kind: "uses" }],
    },
    {
      id: "exit-gate",
      name: "ExitGate",
      kind: "service",
      responsibility: "Checks out a ticket and opens the barrier.",
      methods: ["open()", "readTicket(): string"],
      relationships: [{ to: "parking-lot", kind: "uses" }],
    },
    {
      id: "payment-service",
      name: "PaymentService",
      kind: "service",
      responsibility: "Charges the driver idempotently.",
      methods: ["charge(ticketId, amount): PaymentId", "refund(paymentId)"],
    },
    {
      id: "pricing-strategy",
      name: "PricingStrategy",
      kind: "interface",
      responsibility: "Turns a ticket into a fee.",
      methods: ["price(ticket: Ticket): Money"],
      relationships: [{ to: "ticket", kind: "uses" }],
    },
    {
      id: "spot-allocator",
      name: "SpotAllocator",
      kind: "interface",
      responsibility: "Chooses a compatible spot.",
      methods: ["find(vehicle: Vehicle, level?: int): Spot | null"],
      relationships: [{ to: "spot", kind: "uses" }],
    },
    {
      id: "ticket-repository",
      name: "TicketRepository",
      kind: "class",
      responsibility: "Stores and finds tickets.",
      methods: ["create(ticket)", "find(ticketId)", "update(ticket)"],
      relationships: [{ to: "ticket", kind: "has" }],
    },
    {
      id: "capacity-display",
      name: "CapacityDisplay",
      kind: "class",
      responsibility: "Shows free spots at the entrance.",
      fields: ["freeBySize: Counts"],
      methods: ["update(counts)"],
    },
  ],

  stateMachine: {
    initial: "free",
    states: [
      { id: "free", label: "Free" },
      { id: "reserved", label: "Reserved", description: "Held for a vehicle while the ticket is created" },
      { id: "occupied", label: "Occupied" },
      { id: "released", label: "Released", description: "Vehicle left, waiting for cleanup" },
      { id: "blocked", label: "Blocked", description: "Maintenance or a sensor fault" },
    ],
    transitions: [
      { from: "free", to: "reserved", on: "reserve" },
      { from: "reserved", to: "occupied", on: "vehicle entered" },
      { from: "reserved", to: "free", on: "reservation expired" },
      { from: "occupied", to: "released", on: "vehicle exited" },
      { from: "released", to: "free", on: "cleared" },
      { from: "free", to: "blocked", on: "maintenance" },
      { from: "blocked", to: "free", on: "repaired" },
    ],
  },

  sequences: [
    {
      id: "enter",
      name: "Enter the lot",
      steps: [
        { from: "entry-gate", to: "parking-lot", call: "enter(plate, type)" },
        { from: "parking-lot", to: "spot-allocator", call: "find(vehicle)" },
        { from: "spot-allocator", to: "spot", call: "tryReserve()" },
        { from: "parking-lot", to: "ticket-repository", call: "create(ticket)" },
        { from: "ticket-repository", to: "ticket", call: "new(spot, entryAt)" },
        { from: "parking-lot", to: "spot", call: "occupy()" },
        { from: "parking-lot", to: "capacity-display", call: "update(counts)" },
        { from: "parking-lot", to: "entry-gate", call: "open()" },
      ],
    },
    {
      id: "exit",
      name: "Exit and pay",
      steps: [
        { from: "exit-gate", to: "parking-lot", call: "checkout(ticketId)" },
        { from: "parking-lot", to: "ticket-repository", call: "find(ticketId)" },
        { from: "parking-lot", to: "pricing-strategy", call: "price(ticket)" },
        { from: "pricing-strategy", to: "ticket", call: "setFee(amount)" },
        { from: "parking-lot", to: "payment-service", call: "charge(ticketId, amount)" },
        { from: "payment-service", to: "ticket", call: "markPaid(paymentId)" },
        { from: "parking-lot", to: "spot", call: "release()" },
        { from: "parking-lot", to: "capacity-display", call: "update(counts)" },
        { from: "parking-lot", to: "exit-gate", call: "open()" },
      ],
    },
  ],

  patterns: [
    { name: "Strategy", where: "SpotAllocator", why: "Nearest spot, EV priority or reserved-only can change without touching the lot." },
    { name: "Strategy", where: "PricingStrategy", why: "Flat, hourly, weekend and surge rules are interchangeable." },
    { name: "State", where: "Spot and Ticket", why: "The legal lifecycle is in one place; gates only trigger events." },
    { name: "Factory", where: "Vehicle and Spot sizes", why: "Motorcycle, car, EV and truck differ by compatibility rules." },
    { name: "Repository", where: "TicketRepository", why: "Persistence can move from SQL to a distributed store behind one interface." },
  ],

  concurrency: [
    "Spot reservation is compare-and-set (or SELECT … FOR UPDATE): two gates must never reserve the same bay.",
    "Per-level counters are atomic; sharding by level avoids one hot row for the whole lot.",
    "Offline gates queue entries locally and reconcile later; a spot is only promised after the commit.",
    "Payment is idempotent by ticket id, so a retried checkout never charges twice.",
    "Barrier sensors are the source of truth: open, wait for the sensor, then mark the spot occupied.",
  ],

  snippets: [
    {
      title: "Atomic spot reservation",
      language: "python",
      code: `import threading

class Spot:
    def __init__(self, spot_id: str, size: Size) -> None:
        self.id = spot_id
        self.size = size
        self._lock = threading.Lock()
        self._occupied = False

    def try_occupy(self) -> bool:
        with self._lock:
            if self._occupied:
                return False
            self._occupied = True
            return True`,
    },
    {
      title: "Strategies for allocation and pricing",
      language: "python",
      code: `from dataclasses import dataclass
from typing import Protocol

class Allocator(Protocol):
    def find(self, vehicle: Vehicle) -> Spot | None: ...

class Pricing(Protocol):
    def price(self, ticket: Ticket) -> Money: ...

@dataclass
class Lot:
    allocator: Allocator
    pricing: Pricing
    tickets: TicketRepository`,
    },
  ],

  extensions: [
    "License-plate recognition at both gates.",
    "EV chargers and reserved spots.",
    "Valet mode and monthly passes.",
    "Dynamic pricing by demand.",
    "Mobile app for prepay and spot finding.",
  ],
};
