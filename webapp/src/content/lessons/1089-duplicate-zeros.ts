import type { Lesson } from "../../lib/types";

export const duplicateZeros: Lesson = {
  question: 1089,
  statement:
    "Given a fixed-length integer array `arr`, duplicate each occurrence of zero, shifting the remaining elements to the right. Elements pushed past the end of the array are dropped - the array keeps its original length. Modify `arr` in place.",
  example: {
    input: "arr = [1,0,2,3,0,4,5,0]",
    output: "[1,0,0,2,3,0,0,4]",
    explanation: "Each zero is duplicated, doubling the list to 11 entries; only the first 8 survive, so 5 and the last two zeros are pushed out.",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "shift-for-every-zero",
      name: "Shift right for every zero",
      tagline: "Walk left to right; each zero pushes the whole tail one slot right.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(arr)",
        "i = 0",
        "while i < n:",
        "    if arr[i] == 0:",
        "        for j from n-1 down to i+1: arr[j] = arr[j-1]",
        "        i += 1            # skip the copy we just made",
        "    i += 1",
      ],
      code: `def duplicate_zeros(arr):
    n = len(arr)
    i = 0
    while i < n:
        if arr[i] == 0:
            for j in range(n - 1, i, -1):
                arr[j] = arr[j - 1]
            i += 1
        i += 1`,
      steps: [
        {
          title: "Scan left to right",
          body:
            "The most literal in-place idea: walk `i` through the array. Whenever `arr[i]` is 0, shift everything to its right one slot right - the zero is copied forward and the last element falls off.\n\nStart at `i = 0`: `arr[0] = 1`, nothing to do.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 3, 0, 4, 5, 0],
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "arr[1] = 0 → shift 6 cells",
          body:
            "The inner loop copies from the **back**, so no value is overwritten before it is read: `arr[7] = arr[6]`, then `arr[6] = arr[5]`, ... down to `arr[2] = arr[1]`.\n\nThat is `(n - 1) - i = 7 - 1 = 6` copies.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 3, 0, 4, 5, 0],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 7, tone: "mint" }],
            },
            { kind: "calc", label: "copies = (n − 1) − i", left: "7", op: "−", right: "1", result: "6" },
          ],
        },
        {
          title: "After the shift: i jumps to 3",
          body:
            "The array is now `[1, 0, 0, 2, 3, 0, 4, 5]` - the old 5 at the end was pushed out. `i` advances by 2 (lines 8-9) so the zero we just duplicated is not processed again → `i = 3`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 0, 2, 3, 0, 4, 5],
              states: { 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "Skip 2, 3 - then arr[5] = 0",
          body:
            "`arr[3] = 2` and `arr[4] = 3` are not zeros, so `i` reaches 5. There `arr[5] = 0` triggers the inner loop once more: `arr[7] = arr[6]` and `arr[6] = arr[5]`.\n\nOnly `7 - 5 = 2` copies this time.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 0, 2, 3, 0, 4, 5],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "copies = (n − 1) − i", left: "7", op: "−", right: "5", result: "2" },
          ],
        },
        {
          title: "Result: [1, 0, 0, 2, 3, 0, 0, 4]",
          body:
            "The zero at index 5 is duplicated into 6, and 4 slides to the end. `i` becomes 7, `arr[7] = 4` is not zero, and the scan ends.\n\nEvery zero costs a full shift, so a worst case like all zeros is O(n²).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 0, 2, 3, 0, 0, 4],
              states: { 1: "found", 2: "found", 5: "found", 6: "found" },
            },
          ],
        },
        {
          title: "Return the mutated array",
          body:
            "The function returns nothing - the caller sees the changed list. Correct, but every zero re-copies the tail, which is why this is the easy baseline and not the expected solution.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "arr", value: "[1, 0, 0, 2, 3, 0, 0, 4]", sub: "modified in place · O(n²)" },
          ],
        },
      ],
    },
    {
      id: "copy-into-new-list",
      name: "Copy into a new list",
      tagline: "Build the fully doubled list first, then keep only the first n entries.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: ["out = []", "for x in arr:", "    out.append(x)", "    if x == 0: out.append(0)", "arr[:] = out[:len(arr)]"],
      code: `def duplicate_zeros(arr):
    out = []
    for x in arr:
        out.append(x)
        if x == 0:
            out.append(0)
    arr[:] = out[:len(arr)]`,
      steps: [
        {
          title: "Collect into a new list",
          body:
            "Drop the in-place constraint for a moment: build the fully doubled list in `out`, then copy back only what fits. Every element is appended once - and a zero twice.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [1, 0, 2, 3, 0, 4, 5, 0] },
            { kind: "vars", items: [{ name: "out", value: "[]" }] },
          ],
        },
        {
          title: "1 appended once → [1]",
          body: "`x = 1` is not zero, so it is appended exactly once: `out = [1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "array", label: "out", values: [1], states: { 0: "found" } }],
        },
        {
          title: "0 appended twice → [1, 0, 0]",
          body:
            "`x = 0`: append it, and because it is zero append one more → `out = [1, 0, 0]`.\n\nTwo inputs became three entries.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "out", values: [1, 0, 0], states: { 2: "found" } },
            { kind: "calc", label: "entries from 2 inputs", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "2 and 3 → [1, 0, 0, 2, 3]",
          body: "Non-zero values are appended exactly once, so the list just grows by two.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "array", label: "out", values: [1, 0, 0, 2, 3], states: { 3: "visited", 4: "visited" } }],
        },
        {
          title: "The second 0 doubles again",
          body: "`x = 0` at index 4 → two appends: `out = [1, 0, 0, 2, 3, 0, 0]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [{ kind: "array", label: "out", values: [1, 0, 0, 2, 3, 0, 0], states: { 5: "found", 6: "found" } }],
        },
        {
          title: "4, 5 and the last 0 → 11 entries",
          body:
            "After 4 and 5: `[1, 0, 0, 2, 3, 0, 0, 4, 5]`. The final zero appends twice → length 11.\n\nThe array only has 8 slots, so the last 3 entries will be dropped.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "out",
              values: [1, 0, 0, 2, 3, 0, 0, 4, 5, 0, 0],
              states: { 9: "found", 10: "found" },
              caption: "11 entries - only the first 8 survive",
            },
          ],
        },
        {
          title: "Keep the first 8, copy back",
          body:
            "`out[:8] = [1, 0, 0, 2, 3, 0, 0, 4]`, assigned through `arr[:]` so the original list object is mutated.\n\nSimple and O(n) - but it costs O(n) extra memory.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr[:]",
              values: [1, 0, 0, 2, 3, 0, 0, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "arr", value: "[1, 0, 0, 2, 3, 0, 0, 4]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "count-zeros-fill-backwards",
      name: "Count zeros, fill backwards",
      tagline: "First find how many zeros fit, then copy from the back so nothing unread is overwritten.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "shift, i = 0, 0",
        "while i + shift < n:",
        "    shift += int(arr[i] == 0)",
        "    i += 1",
        "i -= 1                    # last element that survives",
        "while shift:",
        "    if i + shift < n:",
        "        arr[i + shift] = arr[i]",
        "    if arr[i] == 0:",
        "        shift -= 1",
        "        arr[i + shift] = arr[i]",
        "    i -= 1",
      ],
      code: `def duplicate_zeros(arr):
    n = len(arr)
    shift, i = 0, 0
    while i + shift < n:
        shift += int(arr[i] == 0)
        i += 1
    i -= 1
    while shift:
        if i + shift < n:
            arr[i + shift] = arr[i]
        if arr[i] == 0:
            shift -= 1
            arr[i + shift] = arr[i]
        i -= 1`,
      steps: [
        {
          title: "Fill from the end instead",
          body:
            "Writing forward is the problem: duplicating a zero overwrites elements that have not been read yet. But the result has the **same length**, and the source data sits at the front - so copy from the back, where the destination is always ahead of the source.\n\nFirst pass: find out how many zeros actually fit.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 3, 0, 4, 5, 0],
              pointers: [{ name: "read i", index: 0 }, { name: "write", index: 7, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "shift", value: "0" }] },
          ],
        },
        {
          title: "Count the zeros that fit: shift = 2",
          body:
            "`i` walks forward while `i + shift < n`; every zero bumps `shift` by 1 because everything after it moves one extra slot right.\n\nAt `i = 4` the second zero makes `shift = 2`. By `i = 6` we have `6 + 2 = 8 = n` - the doubled array is full, so the loop stops. The zero at index 7 never fits.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 3, 0, 4, 5, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "visited", 6: "out", 7: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "6" },
                { name: "shift", value: "2" },
                { name: "n", value: "8" },
              ],
            },
            { kind: "calc", label: "stop when i + shift = n", left: "6", op: "+", right: "2", result: "8", verdict: "match", verdictText: "= n → stop" },
          ],
        },
        {
          title: "Last survivor: i = 5",
          body:
            "`i -= 1` → `i = 5`. Elements 0..5 are the ones that survive (6 originals + 2 duplicated zeros = 8 slots); `arr[5] = 4` is the last one. The write pointer is `i + shift = 5 + 2 = 7`, exactly the last slot.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 3, 0, 4, 5, 0],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active" },
              pointers: [{ name: "i", index: 5 }, { name: "i + shift", index: 7, tone: "mint" }],
            },
            { kind: "calc", left: "5", op: "+", right: "2", result: "7" },
          ],
        },
        {
          title: "Write arr[7] = arr[5] = 4",
          body:
            "Compute the destination first: `i + shift = 7 < 8`, so the copy is legal: `arr[7] = arr[5] = 4`.\n\n`arr[5]` is not zero, so nothing else is written; `i` drops to 4.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 3, 0, 4, 5, 4],
              states: { 5: "active", 7: "found" },
              connectors: [{ from: 5, to: 7, label: "copy", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "shift", value: "2" },
              ],
            },
          ],
        },
        {
          title: "arr[4] = 0 → write twice",
          body:
            "`i = 4`, `arr[4] = 0`: first the normal copy `arr[4 + 2] = arr[6] = 0`. Then the zero branch runs: `shift` drops to 1 and `arr[4 + 1] = arr[5] = 0` writes it again.\n\nArray: `[1, 0, 2, 3, 0, 0, 0, 4]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 3, 0, 0, 0, 4],
              states: { 5: "found", 6: "found" },
              connectors: [{ from: 4, to: 6, tone: "amber" }, { from: 4, to: 5, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "shift", value: "1" },
                { name: "i", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Slide 3 and 2 one slot right",
          body:
            "`i = 3`: `arr[3 + 1] = arr[4] = 3`. Then `i = 2`: `arr[2 + 1] = arr[3] = 2`.\n\nNo zeros in between, so `shift` stays 1 - each value lands exactly one slot right of where it was.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 0, 2, 2, 3, 0, 0, 4],
              states: { 3: "found", 4: "found" },
              connectors: [{ from: 2, to: 3, label: "2", tone: "amber" }, { from: 3, to: 4, label: "3", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "shift", value: "1" },
              ],
            },
          ],
        },
        {
          title: "arr[1] = 0 → write twice, shift = 0",
          body:
            "`i = 1`: the copy `arr[1 + 1] = arr[2] = 0` happens first. Since `arr[1]` is zero: `shift = 0` and `arr[1 + 0] = arr[1] = 0`.\n\n`while shift` is now false - every slot is filled: `[1, 0, 0, 2, 3, 0, 0, 4]`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "arr", values: [1, 0, 0, 2, 3, 0, 0, 4], states: { 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "shift", value: "0", state: "muted" }] },
            { kind: "answer", label: "arr", value: "[1, 0, 0, 2, 3, 0, 0, 4]", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
