import type { Lesson } from "../../lib/types";

export const faultySensor: Lesson = {
  question: 1826,
  statement:
    "Two sensors record the same run, but one is defective: it drops a single reading, shifts everything after it left, and fills the last slot with a random value. Given the two arrays `sensor1` and `sensor2`, return `1` if the first sensor is defective, `2` if the second one is, or `-1` if the data cannot tell which.",
  example: {
    input: "sensor1 = [2, 3, 4, 5], sensor2 = [2, 1, 3, 4]",
    output: "1",
    explanation:
      "sensor2 recorded [2, 1, 3, 4]; sensor1 dropped the 1, shifted the rest left, and its last slot holds a random 5.",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "try-every-drop",
      name: "Try every dropped index",
      tagline: "Simulate the defect: for each position, delete one value from the supposedly correct sensor and compare.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(sensor1)",
        "bad1 = any j: sensor1[:n-1] == sensor2 without j",
        "bad2 = any j: sensor2[:n-1] == sensor1 without j",
        "if bad1 and bad2: return -1",
        "return 1 if bad1 else 2",
      ],
      code: `def bad_sensor(sensor1, sensor2):
    n = len(sensor1)
    bad1 = any(sensor1[:n-1] == sensor2[:j] + sensor2[j+1:]
               for j in range(n))
    bad2 = any(sensor2[:n-1] == sensor1[:j] + sensor1[j+1:]
               for j in range(n))
    if bad1 and bad2:
        return -1
    return 1 if bad1 else 2`,
      steps: [
        {
          title: "Two sensors, one dropped reading",
          body:
            "The defective sensor lost one value, so its first `n-1` readings are the correct sequence with one element removed. Its last reading is random - we ignore it.\n\nSo: does `sensor1[:3]` equal `sensor2` with some element deleted? And the other way round?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "sensor1", values: [2, 3, 4, 5], caption: "last cell may be the random one" },
            { kind: "array", label: "sensor2", values: [2, 1, 3, 4], caption: "last cell may be the random one" },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "Drop sensor2[0] = 2",
          body:
            "First candidate: remove the 2 → `[1, 3, 4]`. Compare it with `sensor1[:3] = [2, 3, 4]`.\n\nThe very first cell already disagrees (1 ≠ 2), so this position is not the dropped one.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "sensor1[:3]", values: [2, 3, 4], states: { 0: "compare" } },
            { kind: "array", label: "sensor2", values: [2, 1, 3, 4], states: { 0: "out" }, caption: "drop index 0 → [1, 3, 4]" },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "[1, 3, 4]" },
                { name: "target", value: "[2, 3, 4]" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Drop sensor2[1] = 1 → match",
          body:
            "Next candidate: remove the 1 → `[2, 3, 4]`. Now it equals `sensor1[:3]` exactly.\n\nSo `sensor1` could be the defective one: `bad1 = True`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "sensor1[:3]", values: [2, 3, 4], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "array", label: "sensor2", values: [2, 1, 3, 4], states: { 1: "out" }, caption: "drop index 1 → [2, 3, 4]" },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "[2, 3, 4]" },
                { name: "target", value: "[2, 3, 4]" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Other direction: drop from sensor1",
          body:
            "Now ask whether `sensor2` could be the broken one. Its first three readings are `[2, 1, 3]`, so try deleting one value from `sensor1`.\n\nDeleting the last 5 gives `[2, 3, 4]` - not `[2, 1, 3]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "sensor1", values: [2, 3, 4, 5], states: { 3: "out" }, caption: "drop index 3 → [2, 3, 4]" },
            { kind: "array", label: "sensor2[:3]", values: [2, 1, 3], states: { 1: "compare", 2: "compare" } },
          ],
        },
        {
          title: "All four drops fail → bad2 = False",
          body:
            "The four possible deletions from `sensor1` are `[3, 4, 5]`, `[2, 4, 5]`, `[2, 3, 5]` and `[2, 3, 4]`. None equals the target `[2, 1, 3]`.\n\nSo `sensor2` cannot be the defective one.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              label: "deleting one value from sensor1",
              items: [
                { name: "target sensor2[:3]", value: "[2, 1, 3]", state: "active" },
                { name: "drop 2", value: "[3, 4, 5]", state: "muted" },
                { name: "drop 3", value: "[2, 4, 5]", state: "muted" },
                { name: "drop 4", value: "[2, 3, 5]", state: "muted" },
                { name: "drop 5", value: "[2, 3, 4]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Only sensor1 fits → return 1",
          body:
            "`bad1` is true and `bad2` is false, so the answer is `1`.\n\nThe whole method is just “try all deletions in both directions” - correct, but it rebuilds lists for every candidate.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "badSensor(sensor1, sensor2) returns", value: "1", sub: "only sensor1 is consistent with a dropped reading" },
          ],
        },
      ],
    },
    {
      id: "first-mismatch-scan",
      name: "First-mismatch scan",
      tagline: "Skip the equal prefix, then walk the shifted alignment - one pass, no list rebuilding.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for i in range(n - 1):",
        "    if sensor1[i] == sensor2[i]: continue",
        "    while i+1 < n and sensor2[i+1] == sensor1[i]:",
        "        i += 1",
        "    return 1 if i+1 == n else 2",
        "return -1",
      ],
      code: `def bad_sensor(sensor1, sensor2):
    for i in range(len(sensor1) - 1):
        if sensor1[i] == sensor2[i]:
            continue
        while i + 1 < len(sensor2) and sensor2[i+1] == sensor1[i]:
            i += 1
        return 1 if i + 1 == len(sensor2) else 2
    return -1`,
      steps: [
        {
          title: "Start at i = 0",
          body:
            "Walk both arrays together with one index. As long as they agree, nothing can be concluded - the dropped value must be at or before the first disagreement.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "sensor1", values: [2, 3, 4, 5], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "sensor2", values: [2, 1, 3, 4], pointers: [{ name: "i", index: 0 }] },
          ],
        },
        {
          title: "i = 0: 2 == 2 → skip",
          body:
            "The first readings agree, so the dropped value is not at index 0. `continue` advances the loop to `i = 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "sensor1", values: [2, 3, 4, 5], states: { 0: "muted" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "sensor2", values: [2, 1, 3, 4], states: { 0: "muted" }, pointers: [{ name: "i", index: 0 }] },
          ],
        },
        {
          title: "i = 1: 3 ≠ 1 → first mismatch",
          body:
            "Now the arrays disagree. From here on, the defective sensor is shifted by one relative to the correct one.\n\nWhich one is shifted? The next loop decides by checking whether `sensor1` lines up with `sensor2` moved one step right.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "sensor1", values: [2, 3, 4, 5], states: { 0: "muted", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "sensor2", values: [2, 1, 3, 4], states: { 0: "muted", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
          ],
        },
        {
          title: "Check the shift: sensor2[2] == sensor1[1]?",
          body:
            "Compare `sensor2[i+1] = sensor2[2] = 3` with `sensor1[i] = sensor1[1] = 3`. They match, so the hypothesis “sensor1 skipped a value of sensor2” survives.\n\nAdvance `i` to 2 and keep checking.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "sensor1", values: [2, 3, 4, 5], states: { 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "sensor2", values: [2, 1, 3, 4], states: { 1: "out", 2: "active" }, pointers: [{ name: "i+1", index: 2, tone: "mint" }] },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "still aligned" },
          ],
        },
        {
          title: "Next pair: sensor2[3] == sensor1[2]?",
          body:
            "`sensor2[3] = 4` and `sensor1[2] = 4` - aligned again. `i` becomes 3, the last index of the shifted comparison.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "sensor1", values: [2, 3, 4, 5], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "array", label: "sensor2", values: [2, 1, 3, 4], states: { 1: "out" }, pointers: [{ name: "i+1", index: 3, tone: "mint" }] },
            { kind: "calc", left: "4", op: "==", right: "4", result: "True", verdict: "match", verdictText: "shift confirmed" },
          ],
        },
        {
          title: "i + 1 = 4 = n → return 1",
          body:
            "The shifted comparison reached the end of `sensor2`, so every remaining value of `sensor1` matched `sensor2` one index later: `sensor1` is the one that lost a reading.\n\nIf the shifted walk had failed, the answer would have been 2 instead.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why the shift test works",
            text: "After a sensor drops one reading, its entire suffix equals the correct sensor's suffix shifted one position left. A single mismatch breaks the chain.",
          },
          visual: [
            { kind: "array", label: "sensor1", values: [2, 3, 4, 5], states: { 1: "found", 2: "found", 3: "muted" } },
            { kind: "array", label: "sensor2", values: [2, 1, 3, 4], states: { 1: "out" } },
            { kind: "answer", label: "return", value: "1", sub: "sensor1 skipped sensor2[1]" },
          ],
        },
      ],
    },
    {
      id: "check-both-directions",
      name: "Check both directions",
      tagline: "Run the alignment test twice - once per sensor - and return -1 when both survive.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "can_be_bad(a, b):              # a faulty, b correct",
        "    i = first index < n-1 with a[i] != b[i]",
        "    return a[i:n-1] == b[i+1:n]",
        "",
        "bad1 = can_be_bad(sensor1, sensor2)",
        "bad2 = can_be_bad(sensor2, sensor1)",
        "if bad1 and bad2: return -1",
        "return 1 if bad1 else 2",
      ],
      code: `def bad_sensor(sensor1, sensor2):
    def can_be_bad(a, b):
        i = 0
        while i < len(a) - 1 and a[i] == b[i]:
            i += 1
        for j in range(i, len(a) - 1):
            if a[j] != b[j + 1]:
                return False
        return True

    bad1 = can_be_bad(sensor1, sensor2)
    bad2 = can_be_bad(sensor2, sensor1)
    if bad1 and bad2:
        return -1
    return 1 if bad1 else 2`,
      steps: [
        {
          title: "Helper: can_be_bad(a, b)",
          body:
            "If `a` is the defective sensor and `b` recorded correctly, then `a` is `b` with one value deleted, shifted left, and a junk value appended.\n\nSo find the first mismatch `i`: the deleted value can only be `b[i]`, and everything after must satisfy `a[j] == b[j+1]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "the suspect" },
                { name: "b", value: "the correct one" },
                { name: "test", value: "a[i:n-1] == b[i+1:n]" },
              ],
            },
          ],
        },
        {
          title: "Direction 1: first mismatch at i = 1",
          body:
            "For `a = sensor1 = [2, 3, 4, 5]` and `b = sensor2 = [2, 1, 3, 4]`, index 0 agrees and index 1 does not: `3 ≠ 1`.\n\nSo if sensor1 is defective, the dropped value must be `sensor2[1] = 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "a = sensor1", values: [2, 3, 4, 5], states: { 0: "muted", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "b = sensor2", values: [2, 1, 3, 4], states: { 0: "muted", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
          ],
        },
        {
          title: "Compare the tails: [3, 4] == [3, 4] → True",
          body:
            "`a[i:n-1]` is `[3, 4]` (the random last 5 is ignored) and `b[i+1:]` is `[3, 4]`. They are equal, so deleting `b[1]` explains everything: `bad1 = True`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "a = sensor1", values: [2, 3, 4, 5], states: { 0: "muted", 1: "found", 2: "found", 3: "muted" } },
            { kind: "array", label: "b = sensor2", values: [2, 1, 3, 4], states: { 0: "muted", 1: "out", 2: "found", 3: "found" } },
            { kind: "vars", items: [{ name: "a[1:3]", value: "[3, 4]" }, { name: "b[2:]", value: "[3, 4]" }, { name: "bad1", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Direction 2: swap the roles",
          body:
            "Now test whether `sensor2` could be the defective one: `a = [2, 1, 3, 4]`, `b = [2, 3, 4, 5]`.\n\nAgain index 0 agrees and index 1 differs (`1 ≠ 3`), so the dropped value would have to be `b[1] = 3`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "array", label: "a = sensor2", values: [2, 1, 3, 4], states: { 0: "muted", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "b = sensor1", values: [2, 3, 4, 5], states: { 0: "muted", 1: "compare" }, pointers: [{ name: "i", index: 1 }] },
          ],
        },
        {
          title: "Tails: [1, 3] vs [4, 5] → False",
          body:
            "`a[1:3]` is `[1, 3]` but `b[2:]` is `[4, 5]`. They differ, so deleting `b[1]` does not explain the readings: `bad2 = False`.\n\nNo other deletion can work either - the first mismatch fixes the only candidate position.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "array", label: "a = sensor2", values: [2, 1, 3, 4], states: { 1: "compare", 2: "compare" } },
            { kind: "array", label: "b = sensor1", values: [2, 3, 4, 5], states: { 2: "compare", 3: "compare" } },
            { kind: "vars", items: [{ name: "a[1:3]", value: "[1, 3]" }, { name: "b[2:]", value: "[4, 5]" }, { name: "bad2", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Exactly one direction → return 1",
          body:
            "`bad1` is true and `bad2` is false, so the answer is `1`.\n\nIf both tests had passed, the data would fit either story and the honest answer would be `-1` - for example `[2, 2, 2, 2, 2]` against `[2, 2, 2, 2, 5]`.",
          pseudoLine: 8,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "Each direction is a single left-to-right pass, and the arrays are never copied: O(n) time, O(1) extra space. Returning -1 needs both directions, so checking only one is not enough.",
          },
          visual: [
            { kind: "calc", left: "bad1 + bad2", op: "=", right: "1 + 0", result: "1", verdict: "match", verdictText: "only sensor1 is explainable" },
            { kind: "answer", label: "badSensor(sensor1, sensor2) returns", value: "1", sub: "sensor2 is the correct sensor" },
          ],
        },
      ],
    },
  ],
};
