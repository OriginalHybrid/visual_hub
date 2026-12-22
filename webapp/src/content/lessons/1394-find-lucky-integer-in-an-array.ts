import type { Lesson } from "../../lib/types";

export const findLuckyInteger: Lesson = {
  question: 1394,
  statement:
    "Given an array of integers `arr`, a lucky integer is an integer whose frequency in the array equals its value. Return the largest lucky integer in the array, or `-1` if there is none.",
  example: {
    input: "arr = [2,2,3,4]",
    output: "2",
    explanation: "2 appears twice, so frequency[2] = 2 and 2 is lucky. 3 and 4 appear once, which does not match their values.",
  },
  tags: ["Array", "Hash Table", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every element, rescan the array to count it, then keep the largest value whose count equals itself.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "for i in range(n):",
        "    count = 0",
        "    for x in arr:",
        "        if x == arr[i]:",
        "            count += 1",
        "    if count == arr[i]:",
        "        best = max(best, arr[i])",
        "return best",
      ],
      code: `def find_lucky(arr):
    best = -1
    for i in range(len(arr)):
        count = 0
        for x in arr:
            if x == arr[i]:
                count += 1
        if count == arr[i]:
            best = max(best, arr[i])
    return best`,
      steps: [
        {
          title: "Count each value by rescanning",
          body:
            "A value `v` is lucky when it appears exactly `v` times. The most literal check: take each index in turn, walk the whole array, and count how many cells hold the same value.\n\nStart with `best = -1` - the answer if nothing turns out lucky.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 4],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: "-1" }] },
          ],
        },
        {
          title: "i = 0 · count the 2s",
          body:
            "Compare every cell with `arr[0] = 2`: cells 0 and 1 match, cells 2 and 3 do not. Two matches → `count = 2`.\n\nThen the check: `2 == 2` is true, so 2 is lucky.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 4],
              states: { 0: "active", 1: "found", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "2 = 2", tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "count equals the value" },
          ],
        },
        {
          title: "Lucky → best = 2",
          body:
            "`max(-1, 2) = 2`, so `best` becomes 2.\n\n`i` then moves to 1 - where the same value 2 is about to be recounted from scratch.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 1 · 2 again → best stays 2",
          body:
            "Index 1 holds 2 as well, so the rescan finds two occurrences again and `2 == 2` passes again.\n\nBut `max(2, 2) = 2` - nothing changes. Duplicates make the brute force redo identical work.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 4],
              states: { 0: "found", 1: "active", 2: "muted", 3: "muted" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }, { name: "best", value: "2 (unchanged)" }] },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match" },
          ],
        },
        {
          title: "i = 2 · 3 appears once",
          body:
            "The value 3 occurs in exactly one cell → `count = 1`. The check `1 == 3` is false, so `best` keeps its value.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False", verdict: "too-small", verdictText: "1 ≠ 3 → skip" },
          ],
        },
        {
          title: "i = 3 · 4 appears once",
          body:
            "Same for 4: one occurrence and `1 == 4` is false. Every index has now been checked.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
            { kind: "calc", left: "1", op: "==", right: "4", result: "False", verdict: "too-small", verdictText: "1 ≠ 4 → skip" },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The largest lucky value seen was 2. For `[1,2,2,3,3,3]` the same loop would return 3, because 1, 2 and 3 are all lucky and `max` keeps the biggest.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "2", sub: "the only lucky integer" },
          ],
        },
      ],
    },
    {
      id: "sort-runs",
      name: "Sort + runs",
      tagline: "Sort so equal values touch, then measure each run - the run length is the frequency.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "arr = sorted(arr)",
        "best = -1",
        "i = 0",
        "while i < n:",
        "    j = i",
        "    while j < n and arr[j] == arr[i]:",
        "        j += 1",
        "    run = j - i",
        "    if run == arr[i]:",
        "        best = max(best, arr[i])",
        "    i = j",
        "return best",
      ],
      code: `def find_lucky(arr):
    arr = sorted(arr)
    best = -1
    i = 0
    while i < len(arr):
        j = i
        while j < len(arr) and arr[j] == arr[i]:
            j += 1
        run = j - i
        if run == arr[i]:
            best = max(best, arr[i])
        i = j
    return best`,
      steps: [
        {
          title: "Sort first",
          body:
            "After sorting, equal values sit next to each other, so a value's frequency is just the length of its run. One left-to-right walk can measure every run.\n\n`[2,2,3,4]` is already sorted here - but the algorithm never assumes that.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "arr (given)", values: [2, 2, 3, 4], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" } },
            { kind: "array", label: "sorted(arr)", values: [2, 2, 3, 4], caption: "equal values are neighbours now" },
          ],
        },
        {
          title: "i = 0 · slide j over the 2s",
          body:
            "`j` starts at `i` and advances while `arr[j] == arr[i]`. It stops at index 2, where the value switches to 3.\n\nThe run is the half-open range `[i, j)` - here cells 0 and 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted(arr)",
              values: [2, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "arr[i]", value: "2" }, { name: "arr[j]", value: "3" }] },
          ],
        },
        {
          title: "run = j − i = 2 − 0 = 2",
          body:
            "The run length is the frequency: `2 - 0 = 2`. So 2 appears exactly twice.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted(arr)",
              values: [2, 2, 3, 4],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "run = j − i", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "2 == 2 → best = 2",
          body:
            "`if run == arr[i]` holds (2 == 2), so `best = max(-1, 2) = 2`.\n\nThen `i = j = 2` jumps past the whole run - no element is visited twice.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "sorted(arr)",
              values: [2, 2, 3, 4],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "run equals value" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2 · the 3-run has length 1",
          body:
            "`j` slides from 2 to 3 (the 4 stops it), so `run = 3 - 2 = 1`. The check `1 == 3` fails - 3 is not lucky - and `i` jumps to 3.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted(arr)",
              values: [2, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", label: "run = j − i", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False", verdict: "too-small", verdictText: "1 ≠ 3 → skip" },
          ],
        },
        {
          title: "i = 3 · the 4-run has length 1",
          body:
            "`j` slides to 4, `run = 4 - 3 = 1`, and `1 == 4` fails. `i` becomes 4, which ends the while loop.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted(arr)",
              values: [2, 2, 3, 4],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 3 },
              caption: "j = 4 - the run's end marker, past the last cell",
            },
            { kind: "calc", label: "run = j − i", left: "4", op: "−", right: "3", result: "1" },
            { kind: "calc", left: "1", op: "==", right: "4", result: "False", verdict: "too-small", verdictText: "1 ≠ 4 → skip" },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "All runs were checked and only 2 matched its length. Same answer as brute force, but after sorting each element is touched a constant number of times.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) - the sort dominates" },
          ],
        },
      ],
    },
    {
      id: "counter",
      name: "Counter",
      tagline: "Tally every value once into a frequency table, then test each entry: does value == count?",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = Counter(arr)",
        "best = -1",
        "for value, freq in count.items():",
        "    if value == freq:",
        "        best = max(best, value)",
        "return best",
      ],
      code: `from collections import Counter
def find_lucky(arr):
    count = Counter(arr)
    best = -1
    for value, freq in count.items():
        if value == freq:
            best = max(best, value)
    return best`,
      steps: [
        {
          title: "Counter reads arr once",
          body:
            "`Counter` is a dict that tallies as it reads. After the first three cells `[2, 2, 3]` it holds `2: 2, 3: 1`.\n\nNo nested scan - every element is seen exactly once.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 2, 3, 4],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count so far",
              entries: [
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
          ],
        },
        {
          title: "The finished table",
          body:
            "The last cell adds `4: 1`. The table now says: 2 appears twice, 3 once, 4 once.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "arr", values: [2, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" } },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "new" },
                { key: "3", value: "1", state: "new" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "value 2, freq 2 → lucky",
          body:
            "Walk the entries and compare each key with its count: `2 == 2`. True, so `best = max(-1, 2) = 2`.\n\nThe entry turns green while the others wait their turn.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "value 3, freq 1 → skip",
          body:
            "`3 == 1` is false - 3 appears once, not three times - so `best` is untouched.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "1", state: "active" },
                { key: "4", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "1", result: "False", verdict: "too-big", verdictText: "3 > 1 → not lucky" },
          ],
        },
        {
          title: "value 4, freq 1 → skip",
          body:
            "`4 == 1` is false as well. Every entry has now been tested.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "active" },
              ],
            },
            { kind: "calc", left: "4", op: "==", right: "1", result: "False", verdict: "too-big", verdictText: "4 > 1 → not lucky" },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The dict pass is O(n) and the entry check is O(distinct) ≤ O(n) - linear overall. The price is storing the counts.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "1", state: "muted" },
                { key: "4", value: "1", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
