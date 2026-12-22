import type { Lesson } from "../../lib/types";

export const findLongestAwesomeSubstring: Lesson = {
  question: 1542,
  statement:
    "Given a string `s` of digits, return the length of its longest awesome substring. A substring is awesome when it can be rearranged into a palindrome - which happens exactly when at most one digit appears an odd number of times.",
  example: {
    input: 's = "3242415"',
    output: "5",
    explanation: '"24241" (indices 1-5) can be rearranged into "24142", and no longer substring qualifies.',
  },
  tags: ["Hash Table", "String", "Bit Manipulation", "Prefix Sum"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every start and end, keeping ten digit counters as the end grows.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    counts = [0] * 10",
        "    for j in range(i, n):",
        "        counts[s[j]] += 1",
        "        odd = number of odd counts",
        "        if odd <= 1:",
        "            best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def longest_awesome(s):
    best = 0
    for i in range(len(s)):
        counts = [0] * 10
        for j in range(i, len(s)):
            counts[int(s[j])] += 1
            odd = sum(c % 2 for c in counts)
            if odd <= 1:
                best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "What makes a substring awesome?",
          body:
            "A string can be rearranged into a palindrome exactly when at most one character has an odd count - the odd one (if any) goes in the middle and everything else pairs up.\n\nSo for every substring we only need its ten digit counts, and the number of odd ones. Start with `i = 0` and fresh counters.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "all ten counters at 0" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "j = 0: one 3 → odd = 1",
          body:
            "`s[0] = \"3\"` increments the 3-counter to 1. Exactly one count is odd, so `\"3\"` is awesome: `best = max(0, 0 - 0 + 1) = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "counts", entries: [{ key: "3", value: "1", state: "active" }] },
            { kind: "vars", items: [{ name: "odd", value: "1" }, { name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "j = 1: add a 2 → odd = 2",
          body:
            "The window is now `\"32\"`: the 3 and the 2 each appear once. Two odd counts - no palindrome can absorb two - so `best` stays 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "1" },
                { key: "2", value: "1", state: "active" },
              ],
            },
            { kind: "calc", label: "odd counts", left: "1 + 1", op: "=", right: "2", result: "2", verdictText: "2 > 1 → reject" },
          ],
        },
        {
          title: "j = 2: add a 4 → odd = 3",
          body: "The 4 joins as a third singleton: three odd counts. `\"324\"` is not awesome.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "1" },
                { key: "2", value: "1" },
                { key: "4", value: "1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "odd", value: "3" }] },
          ],
        },
        {
          title: "j = 3: the second 2 evens out",
          body:
            "The 2-counter becomes 2 - even - so only the 3 and the 4 are odd now: `odd = 2`. Still rejected.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "1" },
                { key: "2", value: "2", state: "active" },
                { key: "4", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "odd", value: "2" }] },
          ],
        },
        {
          title: "j = 4: the second 4 → odd = 1",
          body:
            "Now only the 3 is odd. `\"32424\"` has length `4 - 0 + 1 = 5` and can be rearranged into a palindrome (4 2 3 2 4): a new best, 5.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "1", state: "found" },
                { key: "2", value: "2" },
                { key: "4", value: "2" },
              ],
            },
            { kind: "calc", label: "length", left: "4 − 0", op: "+", right: "1", result: "5", verdict: "match", verdictText: "best = 5" },
          ],
        },
        {
          title: "j = 5, j = 6: more singles",
          body:
            "Adding the 1 and then the 5 raises the odd count to 2 and then 3. The rest of i = 0 is done - 5 is the best from this start.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 6, tone: "mint" },
              ],
              window: { from: 0, to: 6 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "3", value: "1" },
                { key: "2", value: "2" },
                { key: "4", value: "2" },
                { key: "1", value: "1" },
                { key: "5", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "odd", value: "3" }] },
          ],
        },
        {
          title: "i = 1: the window 24241 ties",
          body:
            "Restart with i = 1 and empty counters. At j = 5 the window `s[1..5] = \"24241\"` has counts 2×2, 4×2, 1×1 - one odd - and length 5 again.\n\nNo start does better: the answer is 5.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 5, tone: "mint" },
              ],
              window: { from: 1, to: 5 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "2", value: "2" },
                { key: "4", value: "2" },
                { key: "1", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "Every start scans its whole tail and recounts the window - about n²/2 updates. The next approaches reuse the counts instead of rebuilding them.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "The cost",
            text: "For n = 100,000 that is roughly 5 billion counter updates - far too slow.",
          },
          visual: [{ kind: "answer", label: "return", value: "5", sub: '"24241" · indices 1-5' }],
        },
      ],
    },
    {
      id: "prefix-masks",
      name: "Prefix parity masks",
      tagline: "Encode each prefix's digit parities as a 10-bit mask; a substring is awesome when its two end masks differ in at most one bit.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "masks = [0]",
        "for ch in s:",
        "    masks.append(masks[-1] ^ (1 << int(ch)))",
        "best = 0",
        "for i in range(len(masks)):",
        "    for j in range(i + 1, len(masks)):",
        "        diff = masks[i] ^ masks[j]",
        "        if diff & (diff - 1) == 0:",
        "            best = max(best, j - i)",
        "return best",
      ],
      code: `def longest_awesome(s):
    masks = [0]
    for ch in s:
        masks.append(masks[-1] ^ (1 << int(ch)))
    best = 0
    for i in range(len(masks)):
        for j in range(i + 1, len(masks)):
            diff = masks[i] ^ masks[j]
            if diff & (diff - 1) == 0:      # 0 or 1 bit set
                best = max(best, j - i)
    return best`,
      steps: [
        {
          title: "A mask remembers which digits are odd",
          body:
            "Bit d of a mask is 1 when digit d appeared an odd number of times. XOR-ing a digit toggles its bit, so the mask of a prefix is built with one XOR per character.\n\n`masks[k]` describes `s[0..k-1]`, and `masks` starts as `[0]` - the empty prefix has no odd digit.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "active" },
            },
            { kind: "array", label: "masks", values: [0], caption: "masks[k] = parity of the first k characters" },
          ],
        },
        {
          title: "Build every prefix mask",
          body:
            "Flip the bit of each digit as it arrives: digit 3 flips bit 8, then 2 flips 4, 4 flips 16, 2 flips 4 again, 4 flips 16 again, 1 flips 2, 5 flips 32. The result is `[0, 8, 12, 28, 24, 8, 10, 42]`.\n\nNote that mask 8 appears twice - at k = 1 and k = 5. That repeat is exactly a stretch with all-even counts.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "array",
              label: "masks",
              values: [0, 8, 12, 28, 24, 8, 10, 42],
              states: { 1: "found", 5: "found" },
              caption: "masks[k] = parity of the first k characters · equal masks are highlighted",
            },
          ],
        },
        {
          title: "Pair (0, 1): diff = 8 → one bit",
          body:
            "A substring `s[i..j-1]` has parity `masks[j] ^ masks[i]`. It is awesome when that difference has at most one bit set.\n\n`masks[1] ^ masks[0] = 8 ^ 0 = 8 = 1000₂` - one bit - so the substring of length `1 - 0 = 1` qualifies: `best = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "masks",
              values: [0, 8, 12, 28, 24, 8, 10, 42],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "diff", left: "0 ⊕ 8", op: "=", right: "8", result: "1000₂" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Pair (0, 3): diff = 28 → three bits",
          body:
            "`28 = 11100₂` has three bits set. The test `diff & (diff - 1)` is 0 only for 0 or 1 bit: `28 & 27 = 24 ≠ 0`, so `\"324\"` is rejected.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "masks",
              values: [0, 8, 12, 28, 24, 8, 10, 42],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "is diff a power of two?", left: "11100₂ & 11011₂", op: "=", right: "11000₂", result: "24", verdictText: "not 0 → more than one bit" },
          ],
        },
        {
          title: "Pair (0, 5): diff = 8 → length 5",
          body:
            "Masks 0 and 5 both involve only the bit of digit 3 flipped once: `8 ^ 0 = 8`, one bit. Length `5 - 0 = 5` - a new best, the window `s[0..4] = \"32424\"`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "masks",
              values: [0, 8, 12, 28, 24, 8, 10, 42],
              states: { 0: "active", 5: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "length = j − i", left: "5", op: "−", right: "0", result: "5", verdict: "match", verdictText: "best = 5" },
          ],
        },
        {
          title: "Pair (0, 7): diff = 42 → three bits",
          body:
            "`42 = 101010₂` - three bits, rejected. From i = 0 nothing longer works: j = 6 gives `10₂` (two bits), j = 7 gives 42.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "masks",
              values: [0, 8, 12, 28, 24, 8, 10, 42],
              states: { 0: "active", 6: "out", 7: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0 ⊕ 42", op: "=", right: "101010₂", result: "42" },
            { kind: "vars", items: [{ name: "bits set", value: "3" }] },
          ],
        },
        {
          title: "Pair (1, 6): diff = 2 → length 5",
          body:
            "Move i to 1: `masks[6] ^ masks[1] = 10 ^ 8 = 2 = 10₂`, one bit - length `6 - 1 = 5`, a tie with the best. The window is `s[1..5] = \"24241\"`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "masks",
              values: [0, 8, 12, 28, 24, 8, 10, 42],
              states: { 1: "active", 6: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            { kind: "calc", label: "length = j − i", left: "6", op: "−", right: "1", result: "5", verdictText: "ties best = 5" },
          ],
        },
        {
          title: "No pair can beat 5",
          body:
            "From i = 2 on, no pair is longer than 5 - and the only pair that long, (2, 7), gives `12 ^ 42 = 38 = 100110₂`, three bits. Pairs like `28 ^ 42 = 54` or `24 ^ 42 = 50` are no better. All 28 pairs are checked, none wins.\n\nCorrect - but O(n²) pairs for n + 1 masks.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "masks",
              values: [0, 8, 12, 28, 24, 8, 10, 42],
              states: { 0: "out", 1: "out", 2: "active", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            { kind: "calc", left: "12 ⊕ 42", op: "=", right: "100110₂", result: "38" },
          ],
        },
        {
          title: "Return 5",
          body:
            "The best difference was a single bit (or none), so the answer is 5.\n\nMasks are reused instead of recounting, but the pair scan is still quadratic - the next approach makes it linear.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "first-occurrence",
      name: "First-occurrence table",
      tagline: "Keep the earliest index of each mask: a repeated mask gives an all-even window, a one-bit neighbour gives a window with one odd digit.",
      time: "O(n · 10)",
      space: "O(2^10)",
      pseudocode: [
        "first = {0: -1}      # mask -> earliest index",
        "mask = best = 0",
        "for i, ch in enumerate(s):",
        "    mask ^= 1 << int(ch)",
        "    if mask in first:",
        "        best = max(best, i - first[mask])",
        "    else:",
        "        first[mask] = i",
        "    for d in range(10):",
        "        other = mask ^ (1 << d)",
        "        if other in first:",
        "            best = max(best, i - first[other])",
        "return best",
      ],
      code: `def longest_awesome(s):
    first = {0: -1}          # mask -> earliest index
    mask = best = 0
    for i, ch in enumerate(s):
        mask ^= 1 << int(ch)
        if mask in first:
            best = max(best, i - first[mask])
        else:
            first[mask] = i
        for d in range(10):
            other = mask ^ (1 << d)
            if other in first:
                best = max(best, i - first[other])
    return best`,
      steps: [
        {
          title: "Only the earliest mask occurrence matters",
          body:
            "If mask m reappears at index j, the stretch between the two occurrences has all-even counts, and its length is `j - first[m]`. The earliest occurrence always gives the longest window, so store only it.\n\nSeed `first = {0: -1}` so a valid prefix is measured from before the string.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "active" },
            },
            { kind: "hash", label: "first", entries: [{ key: "0", value: "-1" }] },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: flip the bit of 3",
          body: "Digit 3 is worth `1 << 3 = 8`: `mask = 0 ⊕ 8 = 8`. Always compute the new mask before any lookup.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "mask ^= 1 << 3", left: "0", op: "⊕", right: "8", result: "8" },
          ],
        },
        {
          title: "Mask 8 is new → first[8] = 0",
          body: "Mask 8 has never appeared, so index 0 is recorded as its earliest occurrence.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "8", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Probe one-bit neighbours: length 1",
          body:
            "A window with a single odd digit ends at a mask that differs from a seen mask in exactly one bit. Try all ten flips: `8 ⊕ 8 = 0` is in the table at -1, so length `0 - (-1) = 1`.\n\nThis is the whole trick - ten dictionary lookups per index.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1", state: "found" },
                { key: "8", value: "0" },
              ],
            },
            { kind: "calc", label: "d = 3", left: "8 ⊕ 8", op: "=", right: "0", result: "seen" },
            { kind: "calc", label: "length", left: "0", op: "−", right: "(−1)", result: "1", verdict: "match", verdictText: "best = 1" },
          ],
        },
        {
          title: "i = 1: mask 12, neighbour 8 → 1",
          body:
            "`mask = 8 ⊕ 4 = 12`, stored at index 1. The flip of digit 2 gives `12 ⊕ 4 = 8`, seen at 0: length `1 - 0 = 1`. No improvement - but the mechanism is the same every time.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "mask ^= 1 << 2", left: "8", op: "⊕", right: "4", result: "12" },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "8", value: "0" },
                { key: "12", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: mask 24, neighbour 8 → best 3",
          body:
            "Index 2 stored mask 28. At index 3, `mask = 28 ⊕ 4 = 24`, and the flip of digit 4 gives `24 ⊕ 16 = 8`, seen at 0: length `3 - 0 = 3` - a new best.\n\nThe window `s[0..2] = \"324\"` has one odd digit, as its mask difference `1000₂` says.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "d = 4", left: "24 ⊕ 16", op: "=", right: "8", result: "seen at 0" },
            { kind: "calc", label: "length", left: "3", op: "−", right: "0", result: "3", verdict: "match", verdictText: "best = 3" },
          ],
        },
        {
          title: "i = 4: mask 8 repeats → length 4",
          body:
            "`mask = 24 ⊕ 16 = 8` - and 8 was first seen at index 0. Same mask twice means the digits between them are all even: length `4 - 0 = 4`, the window `s[1..4] = \"2424\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "active", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 1, to: 4 },
            },
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1" },
                { key: "8", value: "0", state: "found" },
                { key: "12", value: "1" },
                { key: "28", value: "2" },
                { key: "24", value: "3" },
              ],
            },
            { kind: "calc", label: "length", left: "4", op: "−", right: "0", result: "4", verdict: "match", verdictText: "best = 4" },
          ],
        },
        {
          title: "i = 4: probe 0 → best 5",
          body:
            "Now flip one bit from 8 and look again: `8 ⊕ 8 = 0`, seen at -1. Length `4 - (-1) = 5` - the best so far, and it is the window `s[0..4] = \"32424\"`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "first",
              entries: [
                { key: "0", value: "-1", state: "found" },
                { key: "8", value: "0", state: "found" },
                { key: "12", value: "1" },
                { key: "28", value: "2" },
                { key: "24", value: "3" },
              ],
            },
            { kind: "calc", label: "d = 3", left: "8 ⊕ 8", op: "=", right: "0", result: "seen at −1" },
            { kind: "calc", label: "length", left: "4", op: "−", right: "(−1)", result: "5", verdict: "match", verdictText: "best = 5" },
          ],
        },
        {
          title: "i = 5: mask 10, neighbour 8 → tie",
          body:
            "`mask = 8 ⊕ 2 = 10`, stored at 5. The flip of digit 1 reaches 8 at index 0: length `5 - 0 = 5`, only a tie.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "mask ^= 1 << 1", left: "8", op: "⊕", right: "2", result: "10" },
            { kind: "calc", label: "neighbour 10 ⊕ 2 = 8 → length", left: "5", op: "−", right: "0", result: "5" },
          ],
        },
        {
          title: "i = 6: mask 42, neighbour 10 → 1",
          body:
            "`mask = 10 ⊕ 32 = 42`, stored at 6. The only neighbour in the table is `42 ⊕ 32 = 10` at index 5: length 1. No index extends the best.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["3", "2", "4", "2", "4", "1", "5"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", label: "mask ^= 1 << 5", left: "10", op: "⊕", right: "32", result: "42" },
            { kind: "calc", label: "neighbour 42 ⊕ 32 = 10 → length", left: "6", op: "−", right: "5", result: "1" },
          ],
        },
        {
          title: "Return 5",
          body:
            "The best over all repeats and one-bit neighbours is 5. Each index does one XOR, one store and ten lookups - O(10n) time with a table of at most 1024 masks, O(1) space.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n · 10) time · O(2^10) space" }],
        },
      ],
    },
  ],
};
