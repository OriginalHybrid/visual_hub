import type { Lesson } from "../../lib/types";

export const swapForLongestRepeatedCharacterSubstring: Lesson = {
  question: 1156,
  statement:
    "You are given a string `text`. You may swap two characters at most once. Return the length of the longest substring made of a single repeated character that you can obtain after the swap.",
  example: {
    input: 'text = "ababa"',
    output: "3",
    explanation:
      'Swap the "b" at index 1 with the "a" at index 4: "aaabb". Swapping indexes 0 and 3 gives "bbaaa" too - either way, three equal letters in a row.',
  },
  tags: ["String", "Hash Table", "Sliding Window"],
  approaches: [
    {
      id: "try-every-swap",
      name: "Try every swap",
      tagline: "Swap each pair, scan all runs, keep the longest, undo.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "chars = list(text)",
        "best = 1",
        "for i in 0..n-1:",
        "    for j in i..n-1:",
        "        swap chars[i], chars[j]",
        "        run = 1",
        "        for k in 1..n-1:",
        "            run = run+1 if chars[k] == chars[k-1] else 1",
        "            best = max(best, run)",
        "        swap back",
        "return best",
      ],
      code: `def max_rep_opt1(text):
    chars = list(text)
    best = 1
    for i in range(len(chars)):
        for j in range(i, len(chars)):
            chars[i], chars[j] = chars[j], chars[i]
            run = 1
            for k in range(1, len(chars)):
                run = run + 1 if chars[k] == chars[k - 1] else 1
                best = max(best, run)
            chars[i], chars[j] = chars[j], chars[i]
    return best`,
      steps: [
        {
          title: "Make a mutable copy",
          body:
            "The most literal idea: actually perform a swap, measure the longest run, undo it, and repeat for every pair.\n\nA string cannot be modified in place, so copy it into a list of characters. `best = 1` holds the longest run seen so far - any single character is already a run of length 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
            },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "Swap 0 ↔ 1",
          body:
            "The loops try every pair with `i ≤ j`. `j = i` is the no-op swap, which covers \"do nothing\". Here `i = 0, j = 1`: swap the first `a` with the `b` next to it.\n\n`ababa` becomes `baaba` - both touched cells are highlighted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "a", "b", "a"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Scan all runs: longest is 2",
          body:
            "After the swap, `k` walks from 1 to n−1: extend the run when `chars[k] == chars[k-1]`, otherwise restart at 1.\n\nRuns in `baaba`: `b | aa | b | a`. The longest is `aa` with length 2, so `best = max(1, 2) = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "a", "b", "a"],
              states: { 1: "found", 2: "found" },
              window: { from: 1, to: 2 },
            },
            { kind: "vars", items: [{ name: "run", value: "2" }, { name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Swap back, now try 0 ↔ 3",
          body:
            "The swap is undone, then the next pair is tried: `i = 0, j = 3` swaps the first `a` with the `b` at index 3.\n\n`ababa` becomes `bbaaa` - the two `b`s are now neighbours at the front.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "b", "a", "a", "a"],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Scan bbaaa: longest is 3",
          body:
            "Runs now: `bb | aaa`. The three `a`s give length 3, so `best = max(2, 3) = 3`.\n\nNothing can beat 3: the string only contains three `a`s, and a run can never be longer than the total count of its character.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "b", "a", "a", "a"],
              states: { 2: "found", 3: "found", 4: "found" },
              window: { from: 2, to: 4 },
            },
            { kind: "vars", items: [{ name: "run", value: "3" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "All 15 pairs were swapped, scanned and restored. The best run ever seen is 3.\n\nCost: n² pairs times an O(n) scan - **O(n³)** time, O(n) for the copy.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "3", sub: "longest run after at most one swap" },
          ],
        },
      ],
    },
    {
      id: "window-per-character",
      name: "Window per character",
      tagline: "For each letter, slide a window that may contain one imposter, then cap by how many copies exist.",
      time: "O(26n) = O(n)",
      space: "O(1)",
      pseudocode: [
        "total = Counter(text)",
        "best = 0",
        "for c in total:",
        "    left = gap = 0",
        "    for right, ch in enumerate(text):",
        "        gap += (ch != c)",
        "        while gap > 1:",
        "            gap -= (text[left] != c)",
        "            left += 1",
        "        best = max(best, min(right-left+1, total[c]))",
        "return best",
      ],
      code: `def max_rep_opt1(text):
    total = Counter(text)
    best = 0
    for c in total:
        left = gap = 0
        for right, ch in enumerate(text):
            gap += ch != c
            while gap > 1:
                gap -= text[left] != c
                left += 1
            best = max(best, min(right - left + 1, total[c]))
    return best`,
      steps: [
        {
          title: "Plan: one pass per character",
          body:
            "Fix a character `c`. The largest block we could build around `c` is a window filled with `c`s plus at most one other character - the one we swap out.\n\n`total` counts every character in the string; the result for `c` can never exceed `total[c]`, no matter how long the window is.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "total", entries: [{ key: "a", value: "3" }, { key: "b", value: "2" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "c = 'a', right = 2: gap = 1",
          body:
            "`c = 'a'`, and `gap` counts characters in the window that are *not* `a`. At `right = 2` the window is `aba`: two `a`s and one `b`, so `gap = 1` - still allowed.\n\nWindow length: 2 − 0 + 1 = 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
              states: { 0: "visited", 1: "active", 2: "visited" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "total", entries: [{ key: "a", value: "3", state: "active" }, { key: "b", value: "2" }] },
            { kind: "vars", items: [{ name: "gap", value: "1" }, { name: "length", value: "3" }] },
          ],
        },
        {
          title: "Cap by total: min(3, 3) = 3",
          body:
            "The window is 3 long, but only three `a`s exist in the whole string - exactly enough. The candidate is `min(3, 3) = 3`, so `best` becomes 3.\n\nIf the window held more cells than there are `a`s, the swap could not fill it and `total[c]` would win the `min`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
              states: { 0: "found", 1: "active", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "3",
              op: "min",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "candidate = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 3: gap becomes 2",
          body:
            "Next character is `b`: `gap += ('b' != 'a')` turns 1 into 2. Two imposters cannot be repaired with a single swap.\n\nThe window `abab` is invalid - the `while` loop must shrink it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "vars", items: [{ name: "gap", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Shrink while gap > 1",
          body:
            "Drop `text[left]` and advance `left`: removing an `a` leaves `gap` at 2, removing the `b` lowers it to 1. Now `left = 2` and the window is `ab`.\n\nLength 2 capped by `total['a'] = 3` gives 2 - no improvement over 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active" },
              pointers: [{ name: "left", index: 2 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 2, to: 3 },
            },
            { kind: "vars", items: [{ name: "gap", value: "1" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Second pass caps at 2 → return 3",
          body:
            "The same sweep for `c = 'b'` never improves: only two `b`s exist, so its best window is capped at `min(3, 2) = 2`.\n\nEach character is scanned once per distinct letter - with a fixed alphabet that is **O(n)** time and O(1) extra space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "total", entries: [{ key: "a", value: "3" }, { key: "b", value: "2", state: "found" }] },
            { kind: "answer", label: "return", value: "3", sub: "O(26n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "run-lengths",
      name: "Run lengths",
      tagline: "Compress into runs, then glue two equal runs across a single-character gap.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "groups = run-length encode text",
        "total = Counter(text)",
        "best = max(min(run+1, total[c]) for each run)",
        "for i in 1..len(groups)-2:",
        "    c, length = groups[i]",
        "    if length == 1 and neighbor chars are equal:",
        "        merged = left_len + 1 + right_len",
        "        best = max(best, min(merged, total[that char]))",
        "return best",
      ],
      code: `def max_rep_opt1(text):
    groups = [(c, len(list(g))) for c, g in groupby(text)]
    total = Counter(text)
    best = max(min(length + 1, total[c]) for c, length in groups)
    for i in range(1, len(groups) - 1):
        c, length = groups[i]
        if length == 1 and groups[i - 1][0] == groups[i + 1][0]:
            merged = groups[i - 1][1] + 1 + groups[i + 1][1]
            best = max(best, min(merged, total[groups[i + 1][0]]))
    return best`,
      steps: [
        {
          title: "Compress into runs",
          body:
            "Equal neighbours are collapsed: `ababa` becomes `a¹ b¹ a¹ b¹ a¹`. Each cell below is one run, and the small number under it is the run length.\n\nOnly run boundaries matter - inside a run every character is identical.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "groups",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
              indexLabels: [1, 1, 1, 1, 1],
              caption: "run character · run length",
            },
            { kind: "hash", label: "total", entries: [{ key: "a", value: "3" }, { key: "b", value: "2" }] },
          ],
        },
        {
          title: "Base score: extend one run by 1",
          body:
            "A run of length L of character c can grow by one borrowed c: `min(L + 1, total[c])`.\n\nEvery run here has length 1 - `a` runs give `min(2, 3) = 2`, `b` runs give `min(2, 2) = 2` - so `best = 2` before any merging.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "groups",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
              indexLabels: [1, 1, 1, 1, 1],
              states: { 0: "active", 2: "active", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "a run", value: "min(2, 3) = 2" },
                { name: "b run", value: "min(2, 2) = 2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: bridge a one-character gap",
          body:
            "The run at index 1 is a single `b`, and both neighbours are `a` runs. Swapping that lone `b` for an `a` glues the left and right blocks together.\n\nMerged length: 1 + 1 + 1 = 3 - this is the only pattern a swap can create.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "groups",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
              indexLabels: [1, 1, 1, 1, 1],
              states: { 0: "found", 1: "out", 2: "found" },
              connectors: [{ from: 0, to: 2, label: "merge over b", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "merged", value: "3" }, { name: "total[a]", value: "3" }] },
          ],
        },
        {
          title: "Cap by available a's: min(3, 3) = 3",
          body:
            "Three `a`s exist, so a merged block of 3 is fully achievable. `best` rises from 2 to 3.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "min",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "best = 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 2: a run capped by b's",
          body:
            "The middle `a` is also a single run between two `b` runs, so the merge again suggests 3 - but only two `b`s exist.\n\n`min(3, 2) = 2`, so `best` stays 3. The cap stops us from promising a block we cannot fill.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "groups",
              chars: true,
              values: ["a", "b", "a", "b", "a"],
              indexLabels: [1, 1, 1, 1, 1],
              states: { 1: "found", 2: "out", 3: "found" },
            },
            {
              kind: "calc",
              left: "3",
              op: "min",
              right: "2",
              result: "2",
              verdictText: "capped by the two b's - no improvement",
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "All runs checked. The answer is 3.\n\nO(n) time - one pass to group, one pass over the runs - and O(n) space for the groups.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
