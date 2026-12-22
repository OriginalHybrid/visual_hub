import type { Lesson } from "../../lib/types";

export const flipStringToMonotoneIncreasing: Lesson = {
  question: 926,
  statement:
    "A binary string is monotone increasing if it consists of some number of `'0'`s followed by some number of `'1'`s (either group may be empty). Given a binary string `s`, return the minimum number of flips (changing a `'0'` to `'1'` or a `'1'` to `'0'`) needed to make `s` monotone increasing.",
  example: {
    input: 's = "00110"',
    output: "1",
    explanation: 'Flip the last "0" to "1" - the string becomes "00111", all zeros followed by all ones.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "try-every-split",
      name: "Try every split",
      tagline: "A monotone string is a zero-prefix plus a one-suffix - test every cut literally.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = n",
        "for cut in 0..n:",
        "    flips = 0",
        "    for i in 0..cut-1:",
        "        if s[i] == '1': flips += 1",
        "    for i in cut..n-1:",
        "        if s[i] == '0': flips += 1",
        "    best = min(best, flips)",
        "return best",
      ],
      code: `def min_flips_mono_incr(s):
    n = len(s)
    best = n
    for cut in range(n + 1):
        flips = 0
        for i in range(cut):
            if s[i] == '1':
                flips += 1
        for i in range(cut, n):
            if s[i] == '0':
                flips += 1
        best = min(best, flips)
    return best`,
      steps: [
        {
          title: "One cut decides the shape",
          body:
            "Every monotone string looks like `000…111`, so a single **cut** fully describes it: indexes before the cut must be `'0'`, indexes from the cut on must be `'1'`. The brute force tries all `n + 1` cuts and counts the flips each one needs.\n\nFor `s = \"00110\"` that is 6 candidate cuts - compute the cost of each, then keep the smallest.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              pointers: [{ name: "cut", index: 0 }],
              caption: "cut = 0: the split sits before index 0",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "best", value: "5" },
              ],
            },
          ],
        },
        {
          title: "cut = 0: scan the suffix",
          body:
            "With the cut before index 0 the prefix is empty, so 0 ones would have to flip. Then the second loop walks the whole string as the one-suffix and counts its zeros - indexes 0, 1 and 4 - so 3 flips.\n\nThe sum is `0 + 3 = 3`. Nothing is decided yet; first just see the number.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "compare", 1: "compare", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [{ name: "cut", index: 0 }],
              caption: "highlighted = would flip · plain = already correct",
            },
            { kind: "calc", label: "ones before + zeros after", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "cut = 0 → best = min(5, 3)",
          body:
            "Now compare with the current best: `min(5, 3) = 3`, so `best` becomes 3.\n\nEvery later cut has to beat this number to matter.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "compare", 1: "compare", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [{ name: "cut", index: 0 }],
            },
            { kind: "calc", label: "best = min(5, 3)", left: "5", op: "min", right: "3", result: "3", verdict: "too-small", verdictText: "3 beats 5 → best = 3" },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "cut = 1: 0 + 2 = 2",
          body:
            "Prefix `s[:1] = \"0\"` holds 0 ones. Suffix `\"0110\"` holds 2 zeros (indexes 1 and 4). `0 + 2 = 2`, and `2 < 3`, so `best` drops again.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "compare", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [{ name: "cut", index: 1 }],
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2", verdict: "too-small", verdictText: "2 beats 3 → best = 2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "cut = 2: 0 + 1 = 1",
          body:
            "Prefix `\"00\"` still has 0 ones; suffix `\"110\"` has a single zero at index 4. `0 + 1 = 1` - the cheapest cut so far.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [{ name: "cut", index: 2 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "too-small", verdictText: "1 beats 2 → best = 1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "cut = 3: 1 + 1 = 2",
          body:
            "Now the prefix `\"001\"` contains one `'1'` (index 2) that would flip to `'0'`, and suffix `\"10\"` contains one `'0'` (index 4) that would flip to `'1'`.\n\n`1 + 1 = 2`, which does not beat `best = 1`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "visited", 4: "compare" },
              pointers: [{ name: "cut", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "too-big", verdictText: "2 > best 1 → keep best" },
          ],
        },
        {
          title: "cut = 4: 2 + 1 = 3",
          body:
            "Prefix `\"0011\"` has two ones (indexes 2, 3) and the suffix `\"0\"` has one zero. `2 + 1 = 3` - still worse than 1.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "compare", 4: "compare" },
              pointers: [{ name: "cut", index: 4 }],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "too-big", verdictText: "3 > best 1 → keep best" },
          ],
        },
        {
          title: "cut = 5: 2 + 0 = 2",
          body:
            "The last cut sits after the final index: the whole string is the prefix (2 ones) and the suffix is empty. `2 + 0 = 2`, still above 1.\n\nAll 6 cuts are done - the minimum was found at cut 2.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "compare", 4: "visited" },
              caption: "cut = 5 sits after the last index - the suffix is empty",
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2", verdict: "too-big", verdictText: "2 > best 1 → keep best" },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "The best split was `cut = 2`, where only index 4 had to flip. The final string is `\"00111\"` - monotone.",
          pseudoLine: 9,
          codeLine: 13,
          note: {
            kind: "warn",
            title: "Why this is only the easy approach",
            text: "Each of the n + 1 cuts rescans the string, so the work is about n²/2 character checks. For n = 100,000 that is billions of steps.",
          },
          visual: [
            {
              kind: "array",
              label: "s after flips",
              chars: true,
              values: ["0", "0", "1", "1", "1"],
              states: { 4: "found" },
              caption: "index 4 flipped 0 → 1",
            },
            { kind: "answer", label: "return", value: "1", sub: "one flip: s[4] '0' → '1'" },
          ],
        },
      ],
    },
    {
      id: "prefix-suffix-counts",
      name: "Prefix + suffix counts",
      tagline: "Count the zeros on the right once, then sweep the cut left to right keeping the ones behind it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "zeros_after = [0] * (n + 1)",
        "for i from n-1 down to 0:",
        "    zeros_after[i] = zeros_after[i+1] + (s[i] == '0')",
        "best, ones_before = n, 0",
        "for cut in 0..n:",
        "    flips = ones_before + zeros_after[cut]",
        "    best = min(best, flips)",
        "    if cut < n and s[cut] == '1': ones_before += 1",
        "return best",
      ],
      code: `def min_flips_mono_incr(s):
    n = len(s)
    zeros_after = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        zeros_after[i] = zeros_after[i + 1] + (s[i] == '0')
    best = n
    ones_before = 0
    for cut in range(n + 1):
        flips = ones_before + zeros_after[cut]
        best = min(best, flips)
        if cut < n and s[cut] == '1':
            ones_before += 1
    return best`,
      steps: [
        {
          title: "Precompute the zeros on the right",
          body:
            "The cost of a cut is `ones in s[:cut] + zeros in s[cut:]`. The second term depends only on the cut, so build it once from the right: `zeros_after[i] = zeros_after[i+1] + (s[i] == '0')`.\n\nFor `\"00110\"` this gives `[3, 2, 1, 1, 1, 0]` - index 5 is the empty suffix, and every index adds 1 exactly when its character is `'0'`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "zeros_after",
              values: [3, 2, 1, 1, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "active" },
              caption: "zeros_after[i] = number of '0's in s[i:]",
            },
            { kind: "calc", label: "at i = 0", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "cut = 0: 0 + 3 = 3",
          body:
            "`ones_before = 0` and `zeros_after[0] = 3`, so `flips = 0 + 3 = 3`. `best` started at `n = 5`, so it becomes 3.\n\nThen `s[0] = '0'` - a zero never increases `ones_before`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              pointers: [{ name: "cut", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "ones_before", value: "0" },
                { name: "zeros_after[0]", value: "3" },
                { name: "best", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "cut = 1: 0 + 2 = 2",
          body:
            "`s[0]` was a zero, so `ones_before` is still 0. `zeros_after[1] = 2` (indexes 1 and 4 are zeros in `s[1:]`).\n\n`0 + 2 = 2 < 3` → `best` becomes 2. `s[1] = '0'`, so no ones update.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              pointers: [{ name: "cut", index: 1 }],
              states: { 0: "visited" },
            },
            { kind: "calc", left: "0", op: "+", right: "2", result: "2", verdict: "too-small", verdictText: "2 beats 3" },
            {
              kind: "vars",
              items: [
                { name: "ones_before", value: "0" },
                { name: "zeros_after[1]", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "cut = 2: 0 + 1 = 1",
          body:
            "`zeros_after[2] = 1` (only index 4 remains). `0 + 1 = 1` → `best` becomes 1.\n\nAfter the check, `s[2] = '1'` - the next cut starts after a one, so `ones_before` must grow.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              pointers: [{ name: "cut", index: 2 }],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdict: "too-small", verdictText: "1 beats 2" },
            {
              kind: "vars",
              items: [
                { name: "zeros_after[2]", value: "1" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "s[2] is a 1: ones_before 0 → 1",
          body:
            "The `if` at the end of the loop body does exactly one job: a one that is now on the **left** side of the cut will count as a flip for every later cut.\n\nSo `ones_before` becomes 1 before moving the cut to 3.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              pointers: [{ name: "cut", index: 2 }],
              states: { 2: "active" },
              caption: "this '1' joins the prefix",
            },
            {
              kind: "vars",
              items: [
                { name: "s[2]", value: "'1'" },
                { name: "ones_before", value: "0 → 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "cut = 3: 1 + 1 = 2",
          body:
            "`ones_before = 1` (index 2) and `zeros_after[3] = 1` (index 4). `1 + 1 = 2`, which does not beat `best = 1`.\n\n`s[3] = '1'`, so `ones_before` becomes 2 afterwards.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              pointers: [{ name: "cut", index: 3 }],
              states: { 2: "compare", 3: "active" },
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "too-big", verdictText: "2 > best 1" },
            { kind: "vars", items: [{ name: "best", value: "1" }, { name: "ones_before", value: "2", state: "active" }] },
          ],
        },
        {
          title: "cut = 4: 2 + 1 = 3",
          body:
            "Now `ones_before = 2` and `zeros_after[4] = 1`: `2 + 1 = 3`. `best` stays 1.\n\n`s[4] = '0'`, so the ones count does not change.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              pointers: [{ name: "cut", index: 4 }],
              states: { 2: "compare", 3: "compare", 4: "active" },
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "too-big", verdictText: "3 > best 1" },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "cut = 5: 2 + 0 = 2",
          body:
            "Last cut: `ones_before = 2` and the suffix is empty, `zeros_after[5] = 0`. `2 + 0 = 2` - the sweep is over and `best` is still 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 2: "compare", 3: "compare" },
              caption: "cut = 5: the whole string is the prefix",
            },
            { kind: "calc", left: "2", op: "+", right: "0", result: "2", verdict: "too-big", verdictText: "2 > best 1" },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "Two linear passes - one backward for the suffix zeros, one forward for the sweep - replaced the quadratic rescanning. The answer is 1.",
          pseudoLine: 9,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "The trade",
            text: "One extra array buys O(n) time instead of O(n²). The next approach removes even that array.",
          },
          visual: [
            {
              kind: "array",
              label: "s after flips",
              chars: true,
              values: ["0", "0", "1", "1", "1"],
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass-dp",
      name: "One-pass DP (count ones)",
      tagline: "Carry two costs as you scan: the price of all zeros so far, and the best monotone prefix.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "ones = 0",
        "flips = 0",
        "for c in s:",
        "    ones += (c == '1')",
        "    flips = min(ones, flips + (c == '0'))",
        "return flips",
      ],
      code: `def min_flips_mono_incr(s):
    ones = 0
    flips = 0
    for c in s:
        ones += c == '1'
        flips = min(ones, flips + (c == '0'))
    return flips`,
      steps: [
        {
          title: "Two costs, one pass",
          body:
            "Scan once and carry two numbers. `ones` = how many `'1'`s seen so far - that is the cost of making the whole prefix all zeros (flip every one). `flips` = the cheapest monotone prefix so far.\n\nAt each character: a `'1'` only raises `ones`; a `'0'` forces a choice - flip it to `'1'` (cost `flips + 1`) or flip every earlier one to `'0'` (cost `ones`). The smaller wins.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
            },
            {
              kind: "vars",
              items: [
                { name: "ones", value: "0" },
                { name: "flips", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First two 0s: nothing to fix",
          body:
            "At index 0: `ones` stays 0 (not a one) and the two candidates are `0` and `0 + 1 = 1` → `min(0, 1) = 0`.\n\nIndex 1 is the same character, so the same computation repeats: the prefix `\"00\"` is already monotone with cost 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "c", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "flips = min(ones, flips + 1)", left: "0", op: "vs", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "ones", value: "0" },
                { name: "flips", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Index 2 is a 1 → ones = 1",
          body:
            "A `'1'` raises `ones` to 1: if the prefix ever has to be all zeros, we now owe one flip. Meanwhile `flips + 0 = 0`, so `min(1, 0) = 0` - `\"001\"` is still monotone for free.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "c", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "flips = min(ones, flips)", left: "1", op: "vs", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "ones", value: "1", state: "active" },
                { name: "flips", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Index 3 is another 1 → ones = 2",
          body:
            "`ones` becomes 2, but `flips + 0` is still 0: `min(2, 0) = 0`.\n\nTwo ones in the prefix mean the all-zero option is getting expensive - we just have not paid for it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "c", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "flips = min(ones, flips)", left: "2", op: "vs", right: "0", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "ones", value: "2", state: "active" },
                { name: "flips", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Index 4 is a 0 → min(2, 1)",
          body:
            "Now both options cost something. Flip every earlier one to zero: `ones = 2`. Or flip this zero to one: `flips + 1 = 0 + 1 = 1`.\n\n`min(2, 1) = 1` - one flip at index 4 is cheaper, so `flips` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0"],
              states: { 2: "compare", 3: "compare", 4: "active" },
              pointers: [{ name: "c", index: 4, tone: "mint" }],
            },
            { kind: "calc", label: "flips = min(ones, flips + 1)", left: "2", op: "vs", right: "1", result: "1", verdict: "too-big", verdictText: "2 > 1 → flip this 0 instead" },
            {
              kind: "vars",
              items: [
                { name: "ones", value: "2" },
                { name: "flips", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return flips = 1",
          body:
            "The loop ends and `flips = 1` is the answer: flip index 4 to `'1'`, giving `\"00111\"`.\n\nEvery character was processed once with O(1) work - O(n) time, O(1) space, no suffix table needed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s after flips",
              chars: true,
              values: ["0", "0", "1", "1", "1"],
              states: { 4: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
