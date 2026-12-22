import type { Lesson } from "../../lib/types";

export const maxCandiesFromBoxes: Lesson = {
  question: 1298,
  statement:
    "You have `n` boxes labeled `0` to `n - 1`. `status[i]` is 1 if box `i` is open and 0 if it is locked, `candies[i]` is the number of candies inside, `keys[i]` lists the boxes that the key inside box `i` opens, and `containedBoxes[i]` lists the boxes inside box `i`. Starting with `initialBoxes`, return the maximum number of candies you can collect.",
  example: {
    input:
      "status = [1,0,1,0], candies = [7,5,4,100], keys = [[],[],[1],[1]], containedBoxes = [[1,2],[3],[],[]], initialBoxes = [0]",
    output: "16",
    explanation:
      "Open box 0 (+7) and get boxes 1, 2. Open box 2 (+4) and get the key to box 1. Open box 1 (+5) and get box 3. No key for box 3 ever appears, so its 100 candies stay locked away: 7 + 4 + 5 = 16.",
  },
  tags: ["Array", "Breadth-First Search", "Queue"],
  approaches: [
    {
      id: "requeue-locked",
      name: "Re-queue locked boxes",
      tagline: "Keep every box in one queue; locked boxes go to the back until a key shows up.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "q = deque(initialBoxes)",
        "while q:",
        "    changed = False",
        "    for each box queued at the start of this pass:",
        "        box = q.popleft()",
        "        if status[box] == 0:",
        "            q.append(box)            # locked: retry next pass",
        "            continue",
        "        changed = True",
        "        total += candies[box]",
        "        for k in keys[box]: status[k] = 1",
        "        for b in containedBoxes[box]: q.append(b)",
        "    if not changed:",
        "        break",
        "return total",
      ],
      code: `from collections import deque

def max_candies(status, candies, keys, contained_boxes, initial_boxes):
    total = 0
    q = deque(initial_boxes)
    while q:
        changed = False
        for _ in range(len(q)):
            box = q.popleft()
            if status[box] == 0:
                q.append(box)
                continue
            changed = True
            total += candies[box]
            for k in keys[box]:
                status[k] = 1
            for b in contained_boxes[box]:
                q.append(b)
        if not changed:
            break
    return total`,
      steps: [
        {
          title: "Start: we own box 0",
          body:
            "`initialBoxes = [0]`, so the queue starts with box 0. `status[0] = 1` means it is open, while boxes 1 and 3 are locked (`status = 0`).\n\nThe plan is blunt: repeatedly drain the queue. Locked boxes are pushed to the back and wait for a key.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "status (1 = open, 0 = locked)",
              values: [1, 0, 1, 0],
              states: { 0: "found", 1: "out", 2: "found", 3: "out" },
            },
            {
              kind: "array",
              label: "candies",
              values: [7, 5, 4, 100],
              states: {},
            },
            { kind: "array", label: "queue (front → back)", values: [0], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Pop box 0: it is open",
          body:
            "`status[0] = 1`, so we take its candies: `total = 0 + 7 = 7`. `changed` becomes True - this pass did real work.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "status",
              values: [1, 0, 1, 0],
              states: { 0: "active", 1: "out", 2: "found", 3: "out" },
            },
            { kind: "array", label: "candies", values: [7, 5, 4, 100], states: { 0: "active" } },
            { kind: "array", label: "queue (front → back)", values: [] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "7", state: "new" },
                { name: "changed", value: "true" },
              ],
            },
          ],
        },
        {
          title: "Box 0 contains boxes 1 and 2",
          body:
            "`keys[0]` is empty, but `containedBoxes[0] = [1, 2]`, so both are appended: `q = [1, 2]`.\n\nThey are only *owned* now - box 1 is still locked.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "containedBoxes",
              values: ["[1, 2]", "[3]", "[]", "[]"],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "status",
              values: [1, 0, 1, 0],
              states: { 0: "visited", 1: "out", 2: "found", 3: "out" },
            },
            { kind: "array", label: "queue (front → back)", values: [1, 2], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop box 1: locked → re-queue",
          body:
            "`status[1] = 0` and we hold no key for it, so box 1 goes to the back: `q = [2, 1]`. It is not lost - it will be retried in the next pass.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "status",
              values: [1, 0, 1, 0],
              states: { 1: "compare" },
            },
            { kind: "array", label: "queue (front → back)", values: [2, 1], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pop box 2: +4 candies",
          body:
            "Box 2 is open (`status[2] = 1`): `total = 7 + 4 = 11`, and only box 1 remains queued.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "status",
              values: [1, 0, 1, 0],
              states: { 0: "visited", 2: "active", 1: "out", 3: "out" },
            },
            { kind: "array", label: "candies", values: [7, 5, 4, 100], states: { 0: "visited", 2: "active" } },
            { kind: "array", label: "queue (front → back)", values: [1], pointers: [{ name: "front", index: 0 }] },
            { kind: "vars", items: [{ name: "total", value: "11", state: "new" }] },
          ],
        },
        {
          title: "Box 2 holds the key to box 1",
          body:
            "`keys[2] = [1]`, so we set `status[1] = 1`. Box 1 is already sitting in the queue - the next time it is popped it will open.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "keys (box → opens)",
              values: ["[]", "[]", "[1]", "[1]"],
              states: { 2: "active" },
            },
            {
              kind: "array",
              label: "status",
              values: [1, 1, 1, 0],
              states: { 1: "found", 2: "visited" },
            },
            { kind: "array", label: "queue (front → back)", values: [1], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pass 2: box 1 finally opens",
          body:
            "The first pass ended with `changed = True`, so another pass runs. Box 1 is popped again - now `status[1] = 1` - and its 5 candies are collected: `total = 11 + 5 = 16`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "status",
              values: [1, 1, 1, 0],
              states: { 1: "active", 3: "out" },
            },
            { kind: "array", label: "candies", values: [7, 5, 4, 100], states: { 0: "visited", 1: "active", 2: "visited" } },
            { kind: "array", label: "queue (front → back)", values: [], },
            { kind: "vars", items: [{ name: "total", value: "16", state: "new" }] },
          ],
        },
        {
          title: "Box 1 contains box 3",
          body:
            "`containedBoxes[1] = [3]`, so box 3 enters the queue. It is locked, and no key for it exists anywhere.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "containedBoxes",
              values: ["[1, 2]", "[3]", "[]", "[]"],
              states: { 1: "active" },
            },
            {
              kind: "array",
              label: "status",
              values: [1, 1, 1, 0],
              states: { 3: "out" },
            },
            { kind: "array", label: "queue (front → back)", values: [3], pointers: [{ name: "front", index: 0 }] },
          ],
        },
        {
          title: "Pass 3: box 3 locked → stop",
          body:
            "Box 3 is popped, found locked, and put back. This pass opened nothing, so `changed = False` and the loop breaks - no future pass could ever open it.\n\nBox 3 holds 100 candies, but a box you cannot open gives none.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "status",
              values: [1, 1, 1, 0],
              states: { 3: "compare" },
            },
            { kind: "array", label: "queue (front → back)", values: [3], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "changed", value: "false", state: "active" },
                { name: "total", value: "16" },
              ],
            },
          ],
        },
        {
          title: "Return 16",
          body:
            "`total = 7 + 4 + 5 = 16` and no more boxes can be opened. The 100 candies in box 3 are unreachable.",
          pseudoLine: 16,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "candies (collected in green)",
              values: [7, 5, 4, 100],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out" },
            },
            { kind: "answer", label: "return", value: "16", sub: "7 + 4 + 5 · box 3 stays locked" },
          ],
        },
      ],
    },
    {
      id: "bfs-owned-opened",
      name: "BFS over owned and opened boxes",
      tagline: "Open each box once: remember what you own, what you hold keys for, and push a box the moment both meet.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "total = 0",
        "owned = set(initialBoxes)",
        "have_key, opened = set(), set()",
        "q = deque(initialBoxes)",
        "while q:",
        "    box = q.popleft()",
        "    if box in opened:",
        "        continue                # candies already taken",
        "    if status[box] == 0 and box not in have_key:",
        "        continue                # owned but locked: wait",
        "    opened.add(box)",
        "    total += candies[box]",
        "    for k in keys[box]:",
        "        have_key.add(k)",
        "        if k in owned and k not in opened:",
        "            q.append(k)         # key opens a box we already have",
        "    for b in containedBoxes[box]:",
        "        owned.add(b)",
        "        q.append(b)",
        "return total",
      ],
      code: `from collections import deque

def max_candies(status, candies, keys, contained_boxes, initial_boxes):
    total = 0
    owned = set(initial_boxes)
    have_key, opened = set(), set()
    q = deque(initial_boxes)
    while q:
        box = q.popleft()
        if box in opened:
            continue
        if status[box] == 0 and box not in have_key:
            continue
        opened.add(box)
        total += candies[box]
        for k in keys[box]:
            have_key.add(k)
            if k in owned and k not in opened:
                q.append(k)
        for b in contained_boxes[box]:
            owned.add(b)
            q.append(b)
    return total`,
      steps: [
        {
          title: "Track owned, keys and opened",
          body:
            "Same simulation, but each box is opened at most once and nothing is guessed. Three sets: `owned` (boxes we hold), `have_key` (keys we hold), `opened` (boxes already drained).\n\nStart: `owned = {0}`, keys and opened empty, queue `[0]`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "status",
              values: [1, 0, 1, 0],
              states: { 0: "found", 1: "out", 2: "found", 3: "out" },
            },
            { kind: "array", label: "queue (front → back)", values: [0], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "owned", value: "{0}" },
                { key: "have_key", value: "{}", state: "muted" },
                { key: "opened", value: "{}", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "Box 0 is open → +7",
          body:
            "Pop 0: it is not opened yet and `status[0] = 1`, so it opens. `opened = {0}` and `total = 7`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "array", label: "status", values: [1, 0, 1, 0], states: { 0: "active" } },
            { kind: "array", label: "candies", values: [7, 5, 4, 100], states: { 0: "active" } },
            { kind: "array", label: "queue (front → back)", values: [] },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "owned", value: "{0}" },
                { key: "have_key", value: "{}", state: "muted" },
                { key: "opened", value: "{0}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "7", state: "new" }] },
          ],
        },
        {
          title: "Boxes 1 and 2 are inside",
          body:
            "`containedBoxes[0] = [1, 2]`: both are added to `owned` and queued. Box 2 is open, box 1 is locked - the queue does not care yet.",
          pseudoLine: 19,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "containedBoxes",
              values: ["[1, 2]", "[3]", "[]", "[]"],
              states: { 0: "active" },
            },
            { kind: "array", label: "queue (front → back)", values: [1, 2], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "owned", value: "{0, 1, 2}", state: "new" },
                { key: "have_key", value: "{}", state: "muted" },
                { key: "opened", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "Pop 1: locked, no key → wait",
          body:
            "`status[1] = 0` and `1` is not in `have_key`, so box 1 is skipped. Unlike the queue version it is *not* requeued - `owned` remembers it, and the moment its key appears it is pushed again.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "status", values: [1, 0, 1, 0], states: { 1: "compare" } },
            { kind: "array", label: "queue (front → back)", values: [2], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "owned", value: "{0, 1, 2}" },
                { key: "have_key", value: "{}", state: "muted" },
                { key: "opened", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: open → +4",
          body:
            "Box 2 opens: `opened = {0, 2}` and `total = 7 + 4 = 11`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "array", label: "status", values: [1, 0, 1, 0], states: { 0: "visited", 2: "active", 1: "out", 3: "out" } },
            { kind: "array", label: "candies", values: [7, 5, 4, 100], states: { 0: "visited", 2: "active" } },
            { kind: "array", label: "queue (front → back)", values: [] },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "owned", value: "{0, 1, 2}" },
                { key: "have_key", value: "{}", state: "muted" },
                { key: "opened", value: "{0, 2}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "11", state: "new" }] },
          ],
        },
        {
          title: "Key 1 found - and box 1 is owned",
          body:
            "`keys[2] = [1]` → `have_key = {1}`. Box 1 is already owned and not opened, so it is pushed back on the queue immediately.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "keys (box → opens)",
              values: ["[]", "[]", "[1]", "[1]"],
              states: { 2: "active" },
            },
            { kind: "array", label: "status", values: [1, 1, 1, 0], states: { 1: "found", 2: "visited" } },
            { kind: "array", label: "queue (front → back)", values: [1], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "owned", value: "{0, 1, 2}" },
                { key: "have_key", value: "{1}", state: "new" },
                { key: "opened", value: "{0, 2}" },
              ],
            },
          ],
        },
        {
          title: "Pop 1: now it opens → +5",
          body:
            "The key check passes: box 1 opens, `opened = {0, 1, 2}` and `total = 11 + 5 = 16`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "array", label: "status", values: [1, 1, 1, 0], states: { 1: "active", 3: "out" } },
            { kind: "array", label: "candies", values: [7, 5, 4, 100], states: { 0: "visited", 1: "active", 2: "visited" } },
            { kind: "array", label: "queue (front → back)", values: [] },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "owned", value: "{0, 1, 2}" },
                { key: "have_key", value: "{1}" },
                { key: "opened", value: "{0, 1, 2}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "16", state: "new" }] },
          ],
        },
        {
          title: "Box 3 is owned, never openable",
          body:
            "`containedBoxes[1] = [3]` → box 3 is owned and queued. But `status[3] = 0` and no key for 3 ever appears: `keys[3] = [1]` sits *inside* box 3 - a circular dependency.",
          pseudoLine: 19,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "containedBoxes",
              values: ["[1, 2]", "[3]", "[]", "[]"],
              states: { 1: "active" },
            },
            { kind: "array", label: "queue (front → back)", values: [3], pointers: [{ name: "front", index: 0 }] },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "owned", value: "{0, 1, 2, 3}", state: "new" },
                { key: "have_key", value: "{1}" },
                { key: "opened", value: "{0, 1, 2}" },
              ],
            },
          ],
        },
        {
          title: "Pop 3: locked, no key → skip",
          body:
            "`status[3] = 0` and `3` is not in `have_key`, so box 3 is dropped from the queue. The queue is now empty.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "status", values: [1, 1, 1, 0], states: { 3: "compare" } },
            { kind: "array", label: "queue (front → back)", values: [] },
            {
              kind: "hash",
              label: "sets",
              entries: [
                { key: "owned", value: "{0, 1, 2, 3}" },
                { key: "have_key", value: "{1}" },
                { key: "opened", value: "{0, 1, 2}" },
              ],
            },
          ],
        },
        {
          title: "Return 16",
          body:
            "The queue is empty, so the BFS ends. Every box and key was handled at most once - O(n) instead of the repeated passes.",
          pseudoLine: 20,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "candies (collected in green)",
              values: [7, 5, 4, 100],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out" },
            },
            { kind: "answer", label: "return", value: "16", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
