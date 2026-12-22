import type { Lesson } from "../../lib/types";

export const designParkingSystem: Lesson = {
  question: 1603,
  statement:
    "Design a parking system for a lot with `big`, `medium` and `small` slots. `addCar(carType)` parks a car of type 1 (big), 2 (medium) or 3 (small): return `true` and fill one matching slot if one is free, or `false` when that size is full.",
  example: {
    input:
      '["ParkingSystem", "addCar", "addCar", "addCar", "addCar"]\n[[1, 1, 0], [1], [2], [3], [1]]',
    output: "[null, true, true, false, false]",
    explanation:
      "One big and one medium slot, no small slots: the first big and medium cars park, the small car and the second big car are turned away.",
  },
  tags: ["Design", "Simulation"],
  approaches: [
    {
      id: "if-elif-counters",
      name: "Three counters, if / elif",
      tagline: "Keep one counter per size and branch on carType with a plain if / elif / else.",
      time: "O(1) per call",
      space: "O(1)",
      pseudocode: [
        "class ParkingSystem:",
        "    def __init__(self, big, medium, small):",
        "        self.big = big; self.medium = medium; self.small = small",
        "    def addCar(self, carType):",
        "        if carType == 1:",
        "            if self.big == 0: return False",
        "            self.big -= 1",
        "        elif carType == 2:",
        "            if self.medium == 0: return False",
        "            self.medium -= 1",
        "        else:",
        "            if self.small == 0: return False",
        "            self.small -= 1",
        "        return True",
      ],
      code: `class ParkingSystem:
    def __init__(self, big, medium, small):
        self.big = big
        self.medium = medium
        self.small = small

    def addCar(self, carType):
        if carType == 1:
            if self.big == 0:
                return False
            self.big -= 1
        elif carType == 2:
            if self.medium == 0:
                return False
            self.medium -= 1
        else:
            if self.small == 0:
                return False
            self.small -= 1
        return True`,
      steps: [
        {
          title: "The constructor stores three counters",
          body:
            "The lot is fully described by three integers: how many big, medium and small slots are still free. `__init__` copies them onto `self` so every later call can read and update them.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "slots left",
              entries: [
                { key: "big", value: "1" },
                { key: "medium", value: "1" },
                { key: "small", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "addCar calls", value: "1, 2, 3, 1" },
                { name: "expected", value: "true, true, false, false" },
              ],
            },
          ],
        },
        {
          title: "addCar(1): the big branch",
          body:
            "`carType == 1` selects the first branch. Inside it the guard asks `big == 0` - with `big = 1` that is false, so a slot is available and nothing returns early.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "slots left",
              entries: [
                { key: "big", value: "1", state: "active" },
                { key: "medium", value: "1" },
                { key: "small", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "carType", value: "1" }, { name: "big == 0", value: "False" }] },
          ],
        },
        {
          title: "Park it: big 1 → 0",
          body:
            "One slot is consumed: `1 - 1 = 0`. The method falls through to the shared `return True` at the end - the car parked successfully.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "big slots", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "slots left",
              entries: [
                { key: "big", value: "0", state: "new" },
                { key: "medium", value: "1" },
                { key: "small", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "True", state: "found" }] },
          ],
        },
        {
          title: "addCar(2): medium 1 → 0",
          body:
            "`carType == 2` takes the `elif` branch. `medium = 1` is not zero, so `1 - 1 = 0` and the call returns `True` again.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "medium slots", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "slots left",
              entries: [
                { key: "big", value: "0", state: "muted" },
                { key: "medium", value: "0", state: "new" },
                { key: "small", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "True", state: "found" }] },
          ],
        },
        {
          title: "addCar(3): small is empty → False",
          body:
            "`carType == 3` falls into the `else` branch. `small == 0` is true, so the guard returns `False` immediately - the decrement on the next line never runs.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "slots left",
              entries: [
                { key: "big", value: "0", state: "muted" },
                { key: "medium", value: "0", state: "muted" },
                { key: "small", value: "0", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "addCar(1): big is empty now",
          body:
            "The second big car hits the guard `big == 0` - this time it is true, so the method returns `False` without touching any counter.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "slots left",
              entries: [
                { key: "big", value: "0", state: "active" },
                { key: "medium", value: "0", state: "muted" },
                { key: "small", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "All four calls answered",
          body:
            "Each call does a constant amount of work: one comparison, at most one decrement, one return. The constructor call itself returns `null` in the output.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[null, true, true, false, false]",
              sub: "one branch and at most one decrement per call",
            },
          ],
        },
      ],
    },
    {
      id: "indexed-list",
      name: "One list indexed by car type",
      tagline: "Store the free slots in a list where index 1, 2, 3 is the car type - carType becomes the index directly.",
      time: "O(1) per call",
      space: "O(1)",
      pseudocode: [
        "class ParkingSystem:",
        "    def __init__(self, big, medium, small):",
        "        self.free = [0, big, medium, small]",
        "    def addCar(self, carType):",
        "        if self.free[carType] == 0:",
        "            return False",
        "        self.free[carType] -= 1",
        "        return True",
      ],
      code: `class ParkingSystem:
    def __init__(self, big, medium, small):
        self.free = [0, big, medium, small]

    def addCar(self, carType):
        if self.free[carType] == 0:
            return False
        self.free[carType] -= 1
        return True`,
      steps: [
        {
          title: "Index 0 is a dummy",
          body:
            "Car types are 1, 2 and 3 - so make a list with an unused cell at index 0 and put `big`, `medium`, `small` at indexes 1, 2, 3.\n\nNow no `if / elif` is needed: `free[carType]` already points at the right counter.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "free",
              values: [0, 1, 1, 0],
              indexLabels: ["dummy", "big", "medium", "small"],
              caption: "free[carType] = slots left for that type",
            },
          ],
        },
        {
          title: "addCar(1): free[1] = 1 → 0",
          body:
            "`carType = 1` indexes straight to `free[1] = 1`. It is not 0, so the early return is skipped: `1 - 1 = 0` and the call returns `True`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free",
              values: [0, 1, 1, 0],
              indexLabels: ["dummy", "big", "medium", "small"],
              states: { 1: "active" },
              pointers: [{ name: "carType", index: 1 }],
            },
            { kind: "calc", label: "free[1]", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "returned", value: "True", state: "found" }] },
          ],
        },
        {
          title: "addCar(2): free[2] = 1 → 0",
          body:
            "Same story for the medium car: `free[2] = 1`, decrement to 0, return `True`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "free",
              values: [0, 0, 1, 0],
              indexLabels: ["dummy", "big", "medium", "small"],
              states: { 1: "muted", 2: "active" },
              pointers: [{ name: "carType", index: 2 }],
            },
            { kind: "calc", label: "free[2]", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "returned", value: "True", state: "found" }] },
          ],
        },
        {
          title: "addCar(3): free[3] = 0 → False",
          body:
            "The small car looks at `free[3] = 0`: the guard is true and the method returns `False` right away. No decrement, no negative counter.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "free",
              values: [0, 0, 0, 0],
              indexLabels: ["dummy", "big", "medium", "small"],
              states: { 1: "muted", 2: "muted", 3: "out" },
              pointers: [{ name: "carType", index: 3 }],
            },
            { kind: "vars", items: [{ name: "returned", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "addCar(1): free[1] = 0 → False",
          body:
            "The second big car finds `free[1] = 0` as well - the big row is used up, so it also gets `False`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "free",
              values: [0, 0, 0, 0],
              indexLabels: ["dummy", "big", "medium", "small"],
              states: { 1: "out", 2: "muted", 3: "muted" },
              pointers: [{ name: "carType", index: 1 }],
            },
            { kind: "vars", items: [{ name: "returned", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Same output, less branching",
          body:
            "The results are identical to the if / elif version: `[null, true, true, false, false]`. The list trick removes the branching entirely - each call is one lookup, one comparison and at most one decrement.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[null, true, true, false, false]",
              sub: "free[carType] handles all three sizes with one line",
            },
          ],
        },
      ],
    },
  ],
};
