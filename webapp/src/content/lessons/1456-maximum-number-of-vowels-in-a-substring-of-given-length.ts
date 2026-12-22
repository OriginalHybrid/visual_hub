import type { Lesson } from "../../lib/types";

export const maximumNumberOfVowels: Lesson = {
  question: 1456,
  statement:
    "Given a string `s` and an integer `k`, return the maximum number of vowels (`a`, `e`, `i`, `o`, `u`) in any substring of `s` with length exactly `k`.",
  example: {
    input: 's = "abciiidef", k = 3',
    output: "3",
    explanation: 'The substring s[3..5] = "iii" contains 3 vowels - the most possible in a window of 3.',
  },
  tags: ["String", "Sliding Window"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every window start, re-count the k characters from scratch.",
      time: "O(n·k)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-k:                # every window start",
        "    count = 0",
        "    for j in i..i+k-1:          # the k characters",
        "        if s[j] in vowels: count += 1",
        "    best = max(best, count)",
        "return best",
      ],
      code: `def max_vowels(s, k):
    vowels = set("aeiou")
    best = 0
    for i in range(len(s) - k + 1):
        count = 0
        for j in range(i, i + k):
            if s[j] in vowels:
                count += 1
        best = max(best, count)
    return best`,
      steps: [
        {
          title: "Window i = 0: reset count",
          body:
            "Every length-`k` window is a candidate, so try each start `i` from 0 to `n - k` (here 0..6). For each one, `count` restarts at 0 and `j` will scan the next `k = 3` characters.\n\nThe first window is outlined: `s[0..2]`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "count", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: 'a' is a vowel",
          body:
            "`s[0] = 'a'` is in `aeiou`, so the condition is true and `count` becomes 1.\n\nOnly vowels are counted - consonants pass through without changing anything.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "vowels",
              entries: [
                { key: "a", value: "match", state: "found" },
                { key: "e", value: "-", state: "muted" },
                { key: "i", value: "-", state: "muted" },
                { key: "o", value: "-", state: "muted" },
                { key: "u", value: "-", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "j = 1, 2: no more vowels → best = 1",
          body:
            "`b` and `c` are not vowels, so `count` stays 1. The window is finished, so the running maximum is updated: `best = max(0, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 0: "visited", 1: "muted", 2: "muted" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "0", op: "max", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Window i = 1: 'bci'",
          body:
            "Shift the window one step right and recount from zero. `b` and `c` add nothing, `i` is a vowel → `count = 1`.\n\n`best = max(1, 1) = 1` - no improvement.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 1: "muted", 2: "muted", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "count", value: "1" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Window i = 2: 'cii' → count 2",
          body:
            "Both `i` characters are vowels, so `count = 2`. That beats `best = 1`, so `best` becomes 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 2: "muted", 3: "active", 4: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "1", op: "max", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Window i = 3: 'iii' → count 3",
          body:
            "The all-vowel window: `i`, `i`, `i` → `count = 3`, and `best` jumps to 3.\n\nSince `k = 3`, no window can ever hold more than 3 vowels - 3 is already the maximum possible.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 5 },
            },
            { kind: "calc", left: "2", op: "max", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Remaining windows stay below 3",
          body:
            "`iid` → 2, `ide` → 2, `def` → 1. None beats 3.\n\nThe overlap between windows is re-scanned every time: 7 windows × 3 characters = 21 checks here, and far more for long strings.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "The cost",
            text: "For n = 100,000 and k = 50,000 that is about 5 billion character checks - the sliding window does it in n.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 4: "muted", 5: "muted", 6: "muted" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 6 },
            },
            {
              kind: "vars",
              items: [
                { name: "windows left", value: "iid, ide, def" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "All windows were tried and the largest count was 3, from the window `iii`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: 'window "iii" at indices 3..5' },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums",
      tagline: "Pre-count vowels once, then every window is a single subtraction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "prefix[0] = 0",
        "for i, c in enumerate(s):",
        "    prefix[i+1] = prefix[i] + (1 if c in vowels else 0)",
        "best = 0",
        "for i in 0..n-k:",
        "    count = prefix[i+k] - prefix[i]",
        "    best = max(best, count)",
        "return best",
      ],
      code: `def max_vowels(s, k):
    vowels = set("aeiou")
    prefix = [0] * (len(s) + 1)
    for i, c in enumerate(s):
        prefix[i + 1] = prefix[i] + (c in vowels)
    best = 0
    for i in range(len(s) - k + 1):
        count = prefix[i + k] - prefix[i]
        best = max(best, count)
    return best`,
      steps: [
        {
          title: "prefix[0] = 0",
          body:
            "`prefix[i]` will mean “how many vowels are in `s[0..i-1]`”. Before any character, that is 0.\n\nOnce the table exists, any window's vowel count is one subtraction: `prefix[i + k] - prefix[i]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, "·", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "active" },
              caption: "prefix[i] counts vowels before index i",
            },
          ],
        },
        {
          title: "Add 'a': prefix[1] = 1",
          body:
            "`a` is a vowel, so `prefix[1] = prefix[0] + 1 = 1`.\n\nA consonant would add 0 - the running total only moves when a vowel appears.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "visited", 1: "found" },
            },
            { kind: "calc", label: "vowel? a", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "Finish the table",
          body:
            "Continue to the end: `b`, `c` add 0 → 1, then the three `i` give 2, 3, 4, `d` stays 4, `e` gives 5, `f` stays 5.\n\n`prefix = [0, 1, 1, 1, 2, 3, 4, 4, 5, 5]` - non-decreasing, ending at 5 = total vowels in `s`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 1, 1, 2, 3, 4, 4, 5, 5],
              states: { 9: "found" },
              caption: "prefix[i] = vowels in s[0..i-1]",
            },
          ],
        },
        {
          title: "Window 0: prefix[3] − prefix[0]",
          body:
            "The window `s[0..2]` covers characters 0, 1, 2, so its vowel count is everything before index 3 minus everything before index 0: `1 - 0 = 1`.\n\n`best = max(0, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 1, 1, 2, 3, 4, 4, 5, 5],
              states: { 0: "compare", 3: "active" },
              connectors: [{ from: 0, to: 3, label: "1 − 0", tone: "amber" }],
            },
            { kind: "calc", left: "1", op: "−", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Window 1: prefix[4] − prefix[1]",
          body:
            "Shift right: `s[1..3] = \"bci\"` → `prefix[4] - prefix[1] = 2 - 1 = 1`.\n\nStill 1, so `best` is unchanged.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 1, 1, 2, 3, 4, 4, 5, 5],
              states: { 1: "compare", 4: "active" },
              connectors: [{ from: 1, to: 4, label: "2 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Window 2: prefix[5] − prefix[2]",
          body:
            "`s[2..4] = \"cii\"` → `3 - 1 = 2`.\n\nThat beats 1, so `best = max(1, 2) = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 2: "active", 3: "active", 4: "active" },
              window: { from: 2, to: 4 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 1, 1, 2, 3, 4, 4, 5, 5],
              states: { 2: "compare", 5: "active" },
              connectors: [{ from: 2, to: 5, label: "3 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Window 3: prefix[6] − prefix[3]",
          body:
            "`s[3..5] = \"iii\"` → `4 - 1 = 3`.\n\nA window of length 3 cannot hold more than 3 vowels, so `best = 3` is already final.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 3: "found", 4: "found", 5: "found" },
              window: { from: 3, to: 5 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 1, 1, 2, 3, 4, 4, 5, 5],
              states: { 3: "compare", 6: "active" },
              connectors: [{ from: 3, to: 6, label: "4 − 1", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Window 5: prefix[8] − prefix[5]",
          body:
            "Later windows only shrink: `s[5..7] = \"ide\"` → `5 - 3 = 2`. `best` stays 3.\n\nEvery window now costs one subtraction instead of re-scanning `k` characters.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 5: "active", 6: "active", 7: "active" },
              window: { from: 5, to: 7 },
            },
            {
              kind: "array",
              label: "prefix",
              values: [0, 1, 1, 1, 2, 3, 4, 4, 5, 5],
              states: { 5: "compare", 8: "active" },
              connectors: [{ from: 5, to: 8, label: "5 − 3", tone: "amber" }],
            },
            { kind: "calc", left: "5", op: "−", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The best window was found in one subtraction: `prefix[6] - prefix[3] = 4 - 1 = 3`. The table costs O(n) extra memory - the sliding window will remove even that.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "prefix[6] − prefix[3] = 4 − 1" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window",
      tagline: "Keep one running count: add the entering character, remove the one leaving.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "curr = best = 0",
        "for i, c in enumerate(s):",
        "    curr += 1 if c in vowels else 0",
        "    if i >= k:",
        "        curr -= 1 if s[i-k] in vowels else 0",
        "    best = max(best, curr)",
        "return best",
      ],
      code: `def max_vowels(s, k):
    vowels = set("aeiou")
    curr = best = 0
    for i, c in enumerate(s):
        curr += c in vowels
        if i >= k:
            curr -= s[i - k] in vowels
        best = max(best, curr)
    return best`,
      steps: [
        {
          title: "i = 0: add 'a'",
          body:
            "One window slides across the string and `curr` is the vowel count inside it. Each character enters once and - after `k` steps - leaves once.\n\n`a` is a vowel: `curr = 0 + 1 = 1`, so `best = max(0, 1) = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "curr += vowel('a')", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "curr", value: "1", state: "new" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 1, 2: 'b', 'c' add nothing",
          body:
            "Neither is a vowel, so `curr` stays 1. By `i = 2` the window `abc` is exactly `k = 3` long.\n\nFrom now on every new character must be paired with a removal.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "curr", value: "1" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 3: 'i' enters, 'a' leaves",
          body:
            "Add the entering vowel: `curr = 1 + 1 = 2`. The window is now 4 wide, so drop `s[3 - 3] = s[0] = 'a'`, also a vowel: `curr = 2 - 1 = 1`.\n\nThe window is `bci` and `best` stays 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "i-k", index: 0, tone: "muted" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "add s[3]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "remove s[0]", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "curr", value: "1" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "i = 4: 'i' enters, 'b' leaves",
          body:
            "Add the vowel `i`: 1 → 2. Remove `s[1] = 'b'`, a consonant: 2 → 2.\n\nWindow `cii` holds 2 vowels, so `best = max(1, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 4 },
                { name: "i-k", index: 1, tone: "muted" },
              ],
              window: { from: 2, to: 4 },
            },
            { kind: "calc", label: "add s[4]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "remove s[1]", left: "2", op: "−", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "curr", value: "2" }, { name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 5: 'i' enters, 'c' leaves",
          body:
            "Add the third `i`: 2 → 3. Remove `c`, a consonant: 3 → 3.\n\nWindow `iii` = 3 vowels, so `best` becomes 3 - the maximum possible for `k = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 2: "out", 3: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "i", index: 5 },
                { name: "i-k", index: 2, tone: "muted" },
              ],
              window: { from: 3, to: 5 },
            },
            { kind: "calc", label: "add s[5]", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "remove s[2]", left: "3", op: "−", right: "0", result: "3" },
            { kind: "vars", items: [{ name: "curr", value: "3" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 6: 'd' enters, 'i' leaves",
          body:
            "`d` is a consonant: `curr` stays 3. But `s[3] = 'i'` leaves the window: 3 → 2.\n\n`best = max(3, 2) = 3` - the peak is remembered even though the window shrank.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 3: "out", 4: "visited", 5: "visited", 6: "active" },
              pointers: [
                { name: "i", index: 6 },
                { name: "i-k", index: 3, tone: "muted" },
              ],
              window: { from: 4, to: 6 },
            },
            { kind: "calc", label: "add s[6]", left: "3", op: "+", right: "0", result: "3" },
            { kind: "calc", label: "remove s[3]", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "curr", value: "2" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 7: 'e' enters, 'i' leaves",
          body:
            "Add `e` (vowel): 2 → 3. Remove `s[4] = 'i'`: 3 → 2.\n\nWindow `ide` holds 2 vowels; `best` stays 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 4: "out", 5: "visited", 6: "visited", 7: "active" },
              pointers: [
                { name: "i", index: 7 },
                { name: "i-k", index: 4, tone: "muted" },
              ],
              window: { from: 5, to: 7 },
            },
            { kind: "calc", label: "add s[7]", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "remove s[4]", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "curr", value: "2" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 8: 'f' enters, 'i' leaves",
          body:
            "`f` adds 0, `s[5] = 'i'` removes 1: `curr` drops to 1.\n\nThe string is exhausted and `best` is still 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 5: "out", 6: "visited", 7: "visited", 8: "active" },
              pointers: [
                { name: "i", index: 8 },
                { name: "i-k", index: 5, tone: "muted" },
              ],
              window: { from: 6, to: 8 },
            },
            { kind: "calc", label: "add s[8]", left: "2", op: "+", right: "0", result: "2" },
            { kind: "calc", label: "remove s[5]", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "curr", value: "1" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Each character entered and left the window exactly once, so the loop is O(n) with O(1) extra state - the optimal solution.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "i", "i", "i", "d", "e", "f"],
              states: { 3: "found", 4: "found", 5: "found" },
              window: { from: 3, to: 5 },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
