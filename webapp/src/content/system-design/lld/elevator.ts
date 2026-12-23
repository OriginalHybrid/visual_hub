import type { LldInput } from "../../../lib/sd-types";

export const elevator: LldInput = {
  slug: "elevator",
  name: "Elevator",
  tagline: "Hall calls, car scheduling and doors that must not close on people",
  description:
    "A controller assigns hall calls to cars, each car runs a LOOK-style schedule and the doors are a safety-critical state machine. Requests arrive from every floor at once, so the assignment and the per-car stop set are the core model; the motor and door are hardware interfaces that can fail independently.",
  difficulty: 2,
  concepts: ["back-pressure", "idempotency"],

  requirements: {
    functional: [
      "Hall buttons (up/down) and cabin buttons (floor, open, close, alarm)",
      "Assign a call to a suitable car",
      "Move a car to its next stop, opening doors on arrival",
      "Handle obstruction, overload and emergency braking",
      "Display floor and direction; out-of-service mode",
    ],
    nonFunctional: [
      "Fair and bounded waiting time",
      "Never close the doors while someone is in the doorway",
      "No call is lost; duplicate presses are harmless",
      "The emergency brake always wins",
      "A single car failure leaves the rest of the system usable",
    ],
  },

  entities: [
    {
      id: "system",
      name: "ElevatorSystem",
      kind: "class",
      responsibility: "Coordinates cars, requests and the display.",
      fields: ["cars: list[Car]", "pending: set[Request]"],
      methods: ["request(floor, direction)", "step()"],
      relationships: [
        { to: "scheduler", kind: "has" },
        { to: "car", kind: "has", label: "1..n" },
        { to: "display", kind: "has" },
      ],
    },
    {
      id: "car",
      name: "ElevatorCar",
      kind: "class",
      responsibility: "Owns one cabin's position, direction, stop set and door state.",
      fields: ["id: str", "floor: int", "direction: int", "stops: set[int]", "door: DoorState"],
      methods: ["add_stop(floor)", "move_to(floor)", "open_doors()"],
      relationships: [
        { to: "motor", kind: "uses" },
        { to: "door", kind: "uses" },
        { to: "display", kind: "uses" },
      ],
    },
    {
      id: "scheduler",
      name: "Scheduler",
      kind: "class",
      responsibility: "Assigns a hall call to the car with the best score.",
      methods: ["assign(request, cars): Car"],
    },
    {
      id: "request",
      name: "Request",
      kind: "record",
      responsibility: "A hall or cabin call.",
      fields: ["floor: int", "direction: -1 | 0 | 1", "cabin: str | None", "at: Time"],
    },
    {
      id: "hall-button",
      name: "HallButton",
      kind: "interface",
      responsibility: "Up/down buttons on each floor.",
      methods: ["pressed(floor, direction): Request"],
    },
    {
      id: "motor",
      name: "Motor",
      kind: "interface",
      responsibility: "Moves the cabin, reports position and faults.",
      methods: ["move_to(floor)", "current_floor(): int", "fault(): bool"],
    },
    {
      id: "door",
      name: "Door",
      kind: "interface",
      responsibility: "Opens and closes, with a sensor and manual hold.",
      methods: ["open()", "close()", "is_open(): bool"],
    },
    {
      id: "safety-sensor",
      name: "SafetySensor",
      kind: "interface",
      responsibility: "Detects an obstruction in the doorway.",
      methods: ["is_obstructed(): bool", "is_overloaded(): bool"],
    },
    {
      id: "emergency-brake",
      name: "EmergencyBrake",
      kind: "interface",
      responsibility: "Stops the car immediately.",
      methods: ["engage()", "release()"],
    },
    {
      id: "display",
      name: "Display",
      kind: "class",
      responsibility: "Shows floor, direction and door state.",
      methods: ["update(car)"],
    },
  ],

  stateMachine: {
    initial: "idle",
    states: [
      { id: "idle", label: "Idle" },
      { id: "moving-up", label: "Moving up" },
      { id: "moving-down", label: "Moving down" },
      { id: "stopped", label: "Stopped" },
      { id: "doors-opening", label: "Doors opening" },
      { id: "doors-open", label: "Doors open" },
      { id: "doors-closing", label: "Doors closing" },
      { id: "emergency", label: "Emergency brake" },
      { id: "out-of-service", label: "Out of service" },
    ],
    transitions: [
      { from: "idle", to: "moving-up", on: "stop above", guard: "doors closed" },
      { from: "idle", to: "moving-down", on: "stop below", guard: "doors closed" },
      { from: "moving-up", to: "stopped", on: "target floor" },
      { from: "moving-down", to: "stopped", on: "target floor" },
      { from: "stopped", to: "doors-opening", on: "arrived" },
      { from: "doors-opening", to: "doors-open", on: "opened" },
      { from: "doors-open", to: "doors-closing", on: "timeout" },
      { from: "doors-closing", to: "doors-opening", on: "obstruction" },
      { from: "doors-closing", to: "idle", on: "closed", guard: "no obstruction" },
      { from: "moving-up", to: "emergency", on: "brake" },
      { from: "moving-down", to: "emergency", on: "brake" },
      { from: "emergency", to: "idle", on: "reset" },
      { from: "idle", to: "out-of-service", on: "fault" },
    ],
  },

  sequences: [
    {
      id: "hall-call",
      name: "A hall call arrives",
      steps: [
        { from: "hall-button", to: "system", call: "request(floor, direction)" },
        { from: "system", to: "scheduler", call: "assign(request, cars)" },
        { from: "scheduler", to: "car", call: "add_stop(floor)" },
        { from: "car", to: "motor", call: "move_to(floor)" },
        { from: "car", to: "door", call: "open()" },
        { from: "car", to: "display", call: "update(car)" },
      ],
    },
    {
      id: "obstruction",
      name: "Door obstruction",
      steps: [
        { from: "safety-sensor", to: "door", call: "is_obstructed()" },
        { from: "door", to: "car", call: "obstructed" },
        { from: "car", to: "door", call: "open()" },
        { from: "car", to: "emergency-brake", call: "engage()", note: "only if the car is moving with doors not closed" },
      ],
    },
  ],

  patterns: [
    { name: "State", where: "ElevatorCar", why: "Movement and door states have legal transitions; the hardware drives events." },
    { name: "Strategy", where: "Scheduler", why: "Nearest-car, SCAN/LOOK and energy-aware policies are interchangeable." },
    { name: "Mediator", where: "ElevatorSystem", why: "Cars never talk to each other; the system owns assignment." },
    { name: "Observer", where: "Display and indicators", why: "Displays react to car state without polling hardware." },
    { name: "Command", where: "Request queue", why: "Each call can be queued, logged and de-duplicated." },
  ],

  concurrency: [
    "Hall calls from many floors race into one queue; assignment takes a lock per system.",
    "Each car has its own lock around position, direction and stop set.",
    "The obstruction sensor must preempt a closing door: closing is cancellable.",
    "The emergency brake bypasses the scheduler entirely.",
    "Duplicate presses are idempotent by (floor, direction) within a short window.",
  ],

  snippets: [
    {
      title: "LOOK scheduling for one car",
      language: "python",
      code: `from dataclasses import dataclass, field

@dataclass
class Car:
    floor: int = 1
    direction: int = 0
    stops: set[int] = field(default_factory=set)

    def next_target(self) -> int | None:
        if not self.stops:
            return None
        ahead = [f for f in self.stops if f >= self.floor]
        if self.direction >= 0 and ahead:
            return min(ahead)
        behind = [f for f in self.stops if f <= self.floor]
        return max(behind) if behind else max(self.stops)`,
    },
    {
      title: "Doors never close on an obstruction",
      language: "python",
      code: `from enum import Enum, auto

class DoorState(Enum):
    CLOSED = auto()
    OPENING = auto()
    OPEN = auto()
    CLOSING = auto()

def begin_close(state: DoorState, sensor: SafetySensor) -> DoorState:
    if state is not DoorState.OPEN:
        raise InvalidState(state)
    if sensor.is_obstructed():
        return DoorState.OPEN
    return DoorState.CLOSING

def on_closed(sensor: SafetySensor) -> DoorState:
    # A late arrival must reopen, not trap anyone.
    return DoorState.OPEN if sensor.is_obstructed() else DoorState.CLOSED`,
    },
  ],

  extensions: [
    "Destination dispatch: riders type a floor and get an assigned car.",
    "Energy-aware scheduling across banks.",
    "Freight and service modes with a key switch.",
    "Predictive maintenance from motor vibration.",
    "Access control per floor.",
  ],
};
