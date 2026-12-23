import type { LldInput } from "../../../lib/sd-types";

export const movieBooking: LldInput = {
  slug: "movie-booking",
  name: "Movie ticket booking",
  tagline: "Seats held, paid for and never sold twice",
  description:
    "A booking is a short-lived hold on specific seats followed by a payment and a confirmation. Seat rows are the contested resource, so the hold is an atomic conditional update with a TTL; payment may fail, so confirmation is a saga that refunds on any error. Search and show pages read replicas, while seat maps always read the primary for the current hold state.",
  difficulty: 3,
  concepts: ["distributed-locks", "idempotency", "saga", "caching"],

  requirements: {
    functional: [
      "Search movies, theatres and showtimes",
      "View a seat map with live availability",
      "Hold seats for a short window",
      "Pay and confirm a booking; issue a ticket",
      "Cancel and refund a booking",
      "Admin: shows, pricing, seat layout",
    ],
    nonFunctional: [
      "A seat is never sold twice",
      "Holds expire automatically",
      "Payment and confirmation are consistent (no paid seatless booking)",
      "Seat map reads are fast at peak (Friday evening)",
      "Search is eventually consistent; seat state is not",
    ],
  },

  entities: [
    {
      id: "booking-service",
      name: "BookingService",
      kind: "class",
      responsibility: "Coordinates search, holds, payment and tickets.",
      methods: ["search(filters)", "hold(showId, seats)", "book(holdId)", "cancel(bookingId)"],
      relationships: [
        { to: "seat-inventory", kind: "uses" },
        { to: "seat-hold", kind: "has" },
        { to: "booking", kind: "has" },
        { to: "payment-gateway", kind: "uses" },
        { to: "pricing-strategy", kind: "uses" },
        { to: "search-index", kind: "uses" },
        { to: "event-bus", kind: "uses" },
      ],
    },
    {
      id: "user",
      name: "User",
      kind: "class",
      responsibility: "Who books and pays.",
      fields: ["id: str", "email: str"],
      methods: ["pay(intent)"],
      relationships: [{ to: "booking", kind: "has" }],
    },
    {
      id: "movie",
      name: "Movie",
      kind: "record",
      responsibility: "Title and runtime.",
      fields: ["id: str", "title: str", "duration: Duration"],
    },
    {
      id: "show",
      name: "Show",
      kind: "class",
      responsibility: "One screening in a theatre at a time.",
      fields: ["id: str", "movieId: str", "theatreId: str", "startAt: Time", "basePrice: Money"],
      methods: ["seatLayout()"],
      relationships: [
        { to: "movie", kind: "has" },
        { to: "seat", kind: "has" },
      ],
    },
    {
      id: "seat",
      name: "Seat",
      kind: "class",
      responsibility: "One physical seat for one show.",
      fields: ["id: str", "row: str", "number: int", "type: SeatType", "status: SeatStatus"],
      methods: ["hold(userId, ttl)", "book(bookingId)", "release()"],
    },
    {
      id: "seat-inventory",
      name: "SeatInventory",
      kind: "class",
      responsibility: "Atomic seat state for a show.",
      methods: ["reserve(showId, seatIds, userId): bool", "confirm(seatIds, bookingId)", "release(seatIds)"],
      relationships: [{ to: "seat", kind: "has" }],
    },
    {
      id: "seat-hold",
      name: "SeatHold",
      kind: "class",
      responsibility: "A short-lived claim before payment.",
      fields: ["id: str", "userId: str", "seatIds: list[str]", "expiresAt: Time"],
      methods: ["create(userId, seats, ttl)", "is_expired(): bool"],
      relationships: [{ to: "seat", kind: "has" }],
    },
    {
      id: "booking",
      name: "Booking",
      kind: "class",
      responsibility: "A paid or pending purchase.",
      fields: ["id: str", "userId: str", "showId: str", "amount: Money", "status: BookingStatus"],
      methods: ["confirm(paymentId)", "cancel(reason)"],
      relationships: [
        { to: "ticket", kind: "has" },
        { to: "seat-hold", kind: "has" },
      ],
    },
    {
      id: "payment-gateway",
      name: "PaymentGateway",
      kind: "service",
      responsibility: "Charges and refunds with an idempotency key.",
      methods: ["pay(intent): PaymentId", "refund(paymentId)"],
    },
    {
      id: "pricing-strategy",
      name: "PricingStrategy",
      kind: "interface",
      responsibility: "Base, weekend, recliner and dynamic prices.",
      methods: ["price(show, seats): Money"],
    },
    {
      id: "search-index",
      name: "SearchIndex",
      kind: "interface",
      responsibility: "Movies and shows by city, date and title.",
      methods: ["query(filters): list[Show]"],
    },
    {
      id: "ticket",
      name: "Ticket",
      kind: "class",
      responsibility: "The scannable proof of purchase.",
      fields: ["qr: str", "bookingId: str"],
      methods: ["render(): bytes"],
    },
    {
      id: "event-bus",
      name: "EventBus",
      kind: "service",
      responsibility: "Booking, cancellation and seat events.",
      methods: ["publish(event)", "subscribe(topic, listener)"],
    },
  ],

  stateMachine: {
    initial: "available",
    states: [
      { id: "available", label: "Available" },
      { id: "held", label: "Held", description: "Reserved for one user until a TTL" },
      { id: "booked", label: "Booked" },
      { id: "blocked", label: "Blocked", description: "Broken seat or house hold" },
    ],
    transitions: [
      { from: "available", to: "held", on: "hold" },
      { from: "held", to: "booked", on: "payment confirmed" },
      { from: "held", to: "available", on: "expired or released" },
      { from: "booked", to: "available", on: "refunded" },
      { from: "available", to: "blocked", on: "maintenance" },
      { from: "blocked", to: "available", on: "released" },
    ],
  },

  sequences: [
    {
      id: "book",
      name: "Book seats",
      steps: [
        { from: "user", to: "booking-service", call: "hold(showId, seats)" },
        { from: "booking-service", to: "seat-inventory", call: "reserve(showId, seatIds, userId)" },
        { from: "seat-inventory", to: "seat", call: "hold(userId, ttl)" },
        { from: "booking-service", to: "seat-hold", call: "create(userId, seats, ttl)" },
        { from: "booking-service", to: "user", call: "payment_intent(holdId)" },
        { from: "user", to: "payment-gateway", call: "pay(intent)" },
        { from: "payment-gateway", to: "booking", call: "confirm(paymentId)" },
        { from: "booking", to: "seat", call: "book(bookingId)" },
        { from: "booking", to: "ticket", call: "issue()" },
        { from: "booking-service", to: "event-bus", call: "booked()" },
      ],
    },
    {
      id: "cancel",
      name: "Cancel a booking",
      steps: [
        { from: "user", to: "booking-service", call: "cancel(bookingId)" },
        { from: "booking-service", to: "booking", call: "cancel(reason)" },
        { from: "booking", to: "seat", call: "release()" },
        { from: "booking-service", to: "payment-gateway", call: "refund(paymentId)" },
        { from: "booking-service", to: "event-bus", call: "cancelled()" },
      ],
    },
    {
      id: "search",
      name: "Search shows",
      steps: [
        { from: "user", to: "booking-service", call: "search(filters)" },
        { from: "booking-service", to: "search-index", call: "query(filters)" },
        { from: "search-index", to: "show", call: "matches()" },
      ],
    },
  ],

  patterns: [
    { name: "State", where: "Seat", why: "Available, held, booked and blocked have different legal actions." },
    { name: "Strategy", where: "PricingStrategy", why: "Weekend, recliner and dynamic pricing share one call site." },
    { name: "Saga", where: "BookingService", why: "Payment and seat confirmation need compensation, not a distributed transaction." },
    { name: "Repository", where: "Booking and show stores", why: "Read models and write models can use different stores." },
    { name: "Optimistic Locking", where: "Seat rows", why: "A conditional update is cheaper than a lock per seat." },
  ],

  concurrency: [
    "Seat holds are one conditional UPDATE (status = available) with a row count check; two users cannot hold the same seat.",
    "Holds expire via TTL and a sweeper; an expired hold never blocks a sale.",
    "Payment and seat confirmation form a saga: refund if confirmation fails after the charge.",
    "Payment is idempotent by booking id, so a retry never charges twice.",
    "Search and show pages read replicas; seat maps read the primary.",
    "A short distributed lock around a whole checkout reduces retries but is not the correctness mechanism.",
  ],

  snippets: [
    {
      title: "Atomic seat hold",
      language: "python",
      code: `def hold(self, seat_ids: list[int], user_id: str, ttl: int) -> Hold:
    with self.db.transaction():
        updated = self.db.execute(
            """UPDATE seats
                  SET status = 'held', held_by = %s, hold_expires = now() + %s
                WHERE id = ANY(%s) AND status = 'available'""",
            (user_id, ttl, seat_ids),
        )
        if updated.rowcount != len(seat_ids):
            raise SeatsUnavailable(seat_ids)
        return Hold.create(user_id, seat_ids, ttl)`,
    },
    {
      title: "Saga with compensation",
      language: "python",
      code: `def book(self, hold: Hold) -> Booking:
    payment = self.payments.pay(hold.total, idempotency_key=hold.id)
    try:
        return self.repo.confirm(hold, payment.id)
    except Exception:
        # The seat could not be confirmed: give the money back.
        self.payments.refund(payment.id)
        raise`,
    },
  ],

  extensions: [
    "Seat recommendations and social groups.",
    "Food and beverage add-ons.",
    "Loyalty points and promo codes.",
    "Dynamic pricing and yield management.",
    "Accessible seats and companion seats.",
  ],
};
