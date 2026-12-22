import type { Lesson } from "../../lib/types";

export const arrayTransformation: Lesson = {
  question: 1243,
  statement:
    "Given an array `arr`, apply this rule every day: each interior element that is strictly smaller than both neighbours grows by 1, each that is strictly larger than both shrinks by 1, and everything else stays. Return the array once a day changes nothing.",
  example: {
    input: "arr = [6,2,3,4]",
    output: "[6,3,3,4]",
    explanation:
      "Day 1: 2 is smaller than 6 and 3 → 3; 3 is not a peak because 3 < 4. Day 2 changes nothing, so the array is returned.",
  },
  tags: ["Array", "Simulation"],
  approaches: [
    {
      id: "day-by-day",
      name: "Simulate day by day",
      tagline: "Check whether anything can change, build the next day from the old snapshot, repeat.",
      time: "O(days · n)",
      space: "O(n)",
      pseudocode: [
        "def is_changable(arr):",
        "    for i in 1..n-2:",
        "        if arr[i] is a strict min or max of its neighbours: return True",
        "    return False",
        "while is_changable(arr):",
        "    new_arr = copy of arr",
        "    for i in 1..n-2:",
        "        if arr[i-1] > arr[i] < arr[i+1]: new_arr[i] += 1",
        "        if arr[i-1] < arr[i] > arr[i+1]: new_arr[i] -= 1",
        "    arr = new_arr",
        "return arr",
      ],
      code: `def transform_array(arr):
    def is_changable(arr):
        return any(arr[i - 1] > arr[i] < arr[i + 1] or
                   arr[i - 1] < arr[i] > arr[i + 1]
                   for i in range(1, len(arr) - 1))

    while is_changable(arr):
        new_arr = arr[:]
        for i in range(1, len(arr) - 1):
            new_arr[i] += arr[i - 1] > arr[i] < arr[i + 1]
            new_arr[i] -= arr[i - 1] < arr[i] > arr[i + 1]
        arr = new_arr
    return arr`,
      steps: [
        {
          title: "Day 0: [6, 2, 3, 4]",
          body:
            "The rule touches only **interior** elements - the first and last never move. Every day is applied from a snapshot: each element compares with the neighbours of the *old* array, never with values already updated today.\n\nThe first question is whether anything can change at all.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "array", label: "arr", values: [6, 2, 3, 4], pointers: [{ name: "i", index: 1 }] },
            {
              kind: "vars",
              items: [
                { name: "day", value: "0" },
                { name: "ends", value: "6, 4 (fixed)" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 6 > 2 < 3 → local min",
          body:
            "Look at 2 and its neighbours 6 and 3. It is smaller than both - a valley - so the rule says it grows by one.\n\nCompute the new value before touching anything: `2 + 1 = 3`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr (old)",
              values: [6, 2, 3, 4],
              states: { 0: "compare", 1: "active", 2: "compare", 3: "muted" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [
                { from: 0, to: 1, tone: "muted" },
                { from: 1, to: 2, tone: "muted" },
              ],
            },
            { kind: "calc", label: "valley → grow", left: "2", op: "+", right: "1", result: "3", verdict: "too-small", verdictText: "smaller than both neighbours" },
          ],
        },
        {
          title: "i = 2: 2 < 3 < 4 → keep",
          body:
            "Now 3 with neighbours 2 and 4. It is bigger than 2 but smaller than 4 - neither a valley nor a peak.\n\nBoth comparisons must hold for a change, and one fails, so 3 stays as it is.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr (old)",
              values: [6, 2, 3, 4],
              states: { 1: "muted", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "arr[i-1] < arr[i]", value: "2 < 3 → true" },
                { name: "arr[i] > arr[i+1]", value: "3 > 4 → false" },
                { name: "delta", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Day 1 snapshot: [6, 3, 3, 4]",
          body:
            "Only after every interior element has been judged does the day's result replace the array: `new_arr = [6, 3, 3, 4]`.\n\nWriting into a copy is what guarantees all comparisons used old values.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "array", label: "old", values: [6, 2, 3, 4], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" } },
            { kind: "array", label: "new_arr → arr", values: [6, 3, 3, 4], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "day", value: "1" }] },
          ],
        },
        {
          title: "Day 2: nothing is changable → stop",
          body:
            "Check again: at i = 1, 6 > 3 holds but 3 < 3 fails; at i = 2, 3 > 3 fails. `is_changable` returns False and the while loop ends.\n\nThe array has settled. (A longer input settles too: [1,6,3,4,3,5] → [1,5,4,3,4,5] → [1,4,4,4,4,5] → stable after 2 days.)",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why it always stops",
            text: "A valley only rises and a peak only falls, and the process is bounded by the min and max of the array - it cannot oscillate forever.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 3, 3, 4],
              states: { 0: "muted", 1: "active", 2: "compare", 3: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "is_changable", value: "False", state: "muted" },
                { name: "day", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return [6, 3, 3, 4]",
          body:
            "The loop exits and the settled array is returned. Correct but wasteful: `is_changable` scans the array fully, and then the update loop scans it again.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "arr", values: [6, 3, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[6, 3, 3, 4]", sub: "stable after 1 day" },
          ],
        },
      ],
    },
    {
      id: "single-pass-flag",
      name: "One pass with a change flag",
      tagline: "The update pass already knows whether anything changed - drop the separate pre-scan.",
      time: "O(days · n)",
      space: "O(n)",
      pseudocode: [
        "while True:",
        "    new_arr = copy of arr",
        "    changed = False",
        "    for i in 1..n-2:",
        "        if arr[i-1] > arr[i] < arr[i+1]: new_arr[i] += 1; changed = True",
        "        elif arr[i-1] < arr[i] > arr[i+1]: new_arr[i] -= 1; changed = True",
        "    if not changed: return arr",
        "    arr = new_arr",
      ],
      code: `def transform_array(arr):
    while True:
        new_arr = arr[:]
        changed = False
        for i in range(1, len(arr) - 1):
            if arr[i - 1] > arr[i] < arr[i + 1]:
                new_arr[i] += 1
                changed = True
            elif arr[i - 1] < arr[i] > arr[i + 1]:
                new_arr[i] -= 1
                changed = True
        if not changed:
            return arr
        arr = new_arr`,
      steps: [
        {
          title: "One pass, one flag",
          body:
            "The previous version walked the array twice per day: once to ask 'can anything change?', once to change it. But the update loop already visits every element - a boolean `changed` set inside it answers the same question for free.\n\nStart the day with `changed = False`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "arr", values: [6, 2, 3, 4], pointers: [{ name: "i", index: 1 }] },
            { kind: "vars", items: [{ name: "changed", value: "False" }, { name: "day", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 6 > 2 < 3 → 2 + 1 = 3",
          body:
            "2 is a valley, so the branch fires: compute `2 + 1 = 3`, write it into the copy and set `changed = True`.\n\nThat single flag now records the fact that the day is not a no-op.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr (old)",
              values: [6, 2, 3, 4],
              states: { 0: "compare", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "too-small", verdictText: "valley → +1" },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "i = 2: 2 < 3 < 4 → no branch",
          body:
            "For 3 the neighbours are 2 and 4. `2 < 3` is true but `3 > 4` is false, so neither the `if` nor the `elif` fires - and `changed` stays as it is.\n\nNote the `elif`: an element can never be a valley and a peak at the same time.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr (old)",
              values: [6, 2, 3, 4],
              states: { 1: "muted", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "valley?", value: "2 > 3 < 4 → false" },
                { name: "peak?", value: "2 < 3 > 4 → false" },
                { name: "changed", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Day 1 applied: [6, 3, 3, 4]",
          body:
            "The pass is over, so `arr = new_arr`. `changed` is True, so the while loop runs another day.\n\nIf no branch had fired, this copy would equal the old array and we would return instead.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "array", label: "old", values: [6, 2, 3, 4], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" } },
            { kind: "array", label: "new_arr → arr", values: [6, 3, 3, 4], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Day 2: the scan finds nothing",
          body:
            "Fresh pass, `changed = False`. i = 1: 6 > 3 but 3 < 3 fails. i = 2: 3 > 3 fails. No branch fires and no element is written.\n\nThe flag is still False when the loop ends.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 3, 3, 4],
              states: { 0: "muted", 1: "active", 2: "compare", 3: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "changed", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "changed is False → return",
          body:
            "No element changed during the whole pass, so the array is stable: `if not changed: return arr`.\n\nOne scan per day instead of two - but a full copy of the array is still made every day.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "arr", values: [6, 3, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[6, 3, 3, 4]", sub: "O(days · n) time" },
          ],
        },
      ],
    },
    {
      id: "in-place-buffer",
      name: "In place with an old-value buffer",
      tagline: "Write into the same array, but remember the old left neighbour so the next element is judged correctly.",
      time: "O(days · n)",
      space: "O(1)",
      pseudocode: [
        "changed = True",
        "while changed:",
        "    changed = False",
        "    prev = arr[0]                  # OLD left neighbour",
        "    for i in 1..n-2:",
        "        cur, nxt = arr[i], arr[i+1]   # both still old",
        "        if prev > cur < nxt: arr[i] = cur + 1; changed = True",
        "        elif prev < cur > nxt: arr[i] = cur - 1; changed = True",
        "        prev = cur                 # next i sees the OLD arr[i] on its left",
        "return arr",
      ],
      code: `def transform_array(arr):
    changed = True
    while changed:
        changed = False
        prev = arr[0]
        for i in range(1, len(arr) - 1):
            cur, nxt = arr[i], arr[i + 1]
            if prev > cur < nxt:
                arr[i] = cur + 1
                changed = True
            elif prev < cur > nxt:
                arr[i] = cur - 1
                changed = True
            prev = cur
    return arr`,
      steps: [
        {
          title: "Why not just write in place?",
          body:
            "If we update `arr` directly, the next element reads its left neighbour **after** it was changed - it would compare against today's value instead of yesterday's.\n\nHere at i = 1, 2 would become 3; then i = 2 would see 3 on its left instead of the original 2. The buffer `prev` fixes exactly that.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "The classic in-place bug",
            text: "Any sequential update that reads cells it has already written gives a different, wrong result.",
          },
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 2, 3, 4],
              states: { 0: "muted", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "left neighbour?", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "prev", value: "6 (old)" }, { name: "changed", value: "True" }] },
          ],
        },
        {
          title: "i = 1: read the old trio",
          body:
            "Save the left value before the loop: `prev = arr[0] = 6`. At i = 1, `cur = arr[1] = 2` and `nxt = arr[2] = 3` - neither has been touched yet.\n\nSo `prev > cur < nxt` means `6 > 2 < 3` - a valley. Compute the new value: `2 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 2, 3, 4],
              states: { 0: "compare", 1: "active", 2: "compare", 3: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "too-small", verdictText: "valley → grow by 1" },
            { kind: "vars", items: [{ name: "prev", value: "6" }, { name: "cur", value: "2" }, { name: "nxt", value: "3" }] },
          ],
        },
        {
          title: "Write 3, keep prev = 2",
          body:
            "`arr[1]` becomes 3 and `changed` is set. Then the buffer advances with `prev = cur` - the **old** 2, not the fresh 3.\n\nThat single assignment is what keeps the next iteration honest.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "arr", values: [6, 3, 3, 4], states: { 0: "muted", 1: "found", 2: "active", 3: "compare" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "vars", items: [{ name: "prev", value: "2 (old arr[1])", state: "active" }, { name: "cur", value: "3" }, { name: "nxt", value: "4" }] },
          ],
        },
        {
          title: "i = 2: 2 < 3 < 4 → no change",
          body:
            "If the code had used the written 3 as `prev`, it would test `3 > 3` and `3 > 4` - both false here, but on other arrays that shortcut flips the result.\n\nWith the buffered old value: `2 > 3` fails, so it is not a valley; `3 > 4` fails, so it is not a peak. No branch fires.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [6, 3, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "2" },
                { name: "cur", value: "3" },
                { name: "nxt", value: "4" },
              ],
            },
          ],
        },
        {
          title: "prev = 3, day ends",
          body:
            "The last interior element was processed, so `prev` becomes 3 and the pass ends. `changed` is True from i = 1, so a second pass starts.\n\nThat pass compares `6 > 3 < 3` and `3 > 3` - nothing fires, `changed` stays False.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "arr", values: [6, 3, 3, 4], states: { 1: "visited", 2: "visited" } },
            { kind: "vars", items: [{ name: "prev", value: "3" }, { name: "changed", value: "True → then False" }] },
          ],
        },
        {
          title: "Return [6, 3, 3, 4]",
          body:
            "When a full pass changes nothing, the while loop ends and `arr` is returned. No copy was ever allocated - the buffer is two scalars.\n\nSame O(days · n) time as the simulation, but O(1) extra space.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "array", label: "arr", values: [6, 3, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: "[6, 3, 3, 4]", sub: "in place · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
