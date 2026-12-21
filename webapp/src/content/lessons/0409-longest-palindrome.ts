import type { Lesson } from "../../lib/types";

export const longestPalindrome: Lesson = {
  question: 409,
  statement:
    "Given a string `s` of uppercase and lowercase letters, return the length of the longest palindrome that can be built with those letters. Letters are case sensitive, and a palindrome reads the same forwards and backwards.",
  example: {
    input: 's = "abccccdd"',
    output: "7",
    explanation: "One longest palindrome is dccaccd: the four c's and two d's pair up, and one a sits in the middle.",
  },
  tags: ["Hash Table", "String", "Greedy"],
  approaches: [
    {
      id: "sort-pair",
      name: "Sort + pair neighbours",
      tagline: "Sort so equal letters touch, then consume matching neighbours two at a time.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "chars = sorted(s)",
        "pairs, i = 0, 0",
        "while i < len(chars) - 1:",
        "    if chars[i] == chars[i + 1]:",
        "        pairs += 1",
        "        i += 2          # consume the pair",
        "    else:",
        "        i += 1          # skip a lone letter",
        "length = pairs * 2",
        "if length < len(chars):",
        "    length += 1         # one leftover letter becomes the center",
        "return length",
      ],
      code: `def longest_palindrome(s):
    chars = sorted(s)
    pairs, i = 0, 0
    while i < len(chars) - 1:
        if chars[i] == chars[i + 1]:
            pairs += 1
            i += 2
        else:
            i += 1
    length = pairs * 2
    if length < len(chars):
        length += 1
    return length`,
      steps: [
        {
          title: "Sort so equal letters touch",
          body:
            "A palindrome is mirrored: every letter on the left needs a twin on the right. Sorting `s` puts identical letters next to each other, so one left-to-right scan can find every pair.\n\n`i` walks the sorted string and `pairs` counts the mirrored pairs collected so far. (This example happens to be sorted already.)",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chars = sorted(s)",
              chars: true,
              values: ["a", "b", "c", "c", "c", "c", "d", "d"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "a ≠ b → skip a",
          body:
            "Compare the two neighbours under the scan. `'a'` and `'b'` differ, so the condition fails and the `else` branch runs: `i` moves one cell right.\n\nThe lone `a` is left behind - in a sorted string it can never pair with anything later.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "c", "c", "c", "d", "d"],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'b'", result: "False", verdictText: "not a pair" },
            { kind: "vars", items: [{ name: "i", value: "0 → 1" }, { name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "b ≠ c → skip b",
          body:
            "The next neighbours are `'b'` and `'c'` - another mismatch, another skip. `i` advances to 2, where two c's finally sit side by side.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "c", "c", "c", "d", "d"],
              states: { 0: "out", 1: "compare", 2: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'c'", result: "False", verdictText: "not a pair" },
            { kind: "vars", items: [{ name: "i", value: "1 → 2" }, { name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "c = c → first pair",
          body:
            "Now the neighbours match. This is a mirrored pair, so `pairs` becomes 1 and `i` jumps two cells ahead to 4 - both c's are consumed in one move.\n\nThey will sit symmetrically in the final palindrome.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "c", "c", "c", "d", "d"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 3, label: "pair", tone: "mint" }],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True", verdict: "match", verdictText: "a mirrored pair" },
            { kind: "vars", items: [{ name: "pairs", value: "1", state: "found" }, { name: "i", value: "2 → 4" }] },
          ],
        },
        {
          title: "c = c again → pairs = 2",
          body:
            "The second pair of c's matches too: `pairs` becomes 2 and `i` jumps to 6. Four c's now form two mirrored pairs.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "c", "c", "c", "d", "d"],
              states: { 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 4, to: 5, label: "pair", tone: "mint" }],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "pairs", value: "2", state: "found" }, { name: "i", value: "4 → 6" }] },
          ],
        },
        {
          title: "d = d → pairs = 3",
          body:
            "The last two letters pair up as well: `pairs` becomes 3 and `i` jumps to 8, past the end of the string.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "c", "c", "c", "d", "d"],
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
              pointers: [{ name: "i", index: 6 }],
              connectors: [{ from: 6, to: 7, label: "pair", tone: "mint" }],
            },
            { kind: "calc", left: "'d'", op: "==", right: "'d'", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "pairs", value: "3", state: "found" }, { name: "i", value: "6 → 8" }] },
          ],
        },
        {
          title: "i = 8 → loop ends",
          body:
            "The while condition is `i < len(chars) - 1`, and `8 < 7` is false, so the scan stops.\n\nEvery letter has been either paired or skipped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "c", "c", "c", "d", "d"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "8" }, { name: "pairs", value: "3" }] },
          ],
        },
        {
          title: "length = 3 pairs × 2 = 6",
          body:
            "Each pair contributes two characters to the palindrome, so the paired length is `pairs * 2 = 6`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "2", result: "6" },
            { kind: "array", label: "paired letters", chars: true, values: ["c", "c", "c", "c", "d", "d"] },
            { kind: "vars", items: [{ name: "length", value: "6" }] },
          ],
        },
        {
          title: "6 < 8 → add one center",
          body:
            "The string has 8 letters but only 6 are paired, so at least one unpaired letter exists. Any single one of them can sit in the very middle, adding exactly 1.\n\nCompute the comparison first, then act on it.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "6", op: "<", right: "8", result: "True", verdictText: "an unpaired letter exists" },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7", verdict: "match", verdictText: "one letter as the center" },
            { kind: "vars", items: [{ name: "length", value: "7", state: "found" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "Assemble the pairs around the center: `d` `c` `c` `a` `c` `c` `d` - length 7. Any leftover letter works as the center; here `a` is used.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "one longest palindrome",
              chars: true,
              values: ["d", "c", "c", "a", "c", "c", "d"],
              states: { 3: "active" },
              caption: "the center letter is highlighted",
            },
            { kind: "answer", label: "return", value: "7", sub: "3 pairs + 1 center" },
          ],
        },
      ],
    },
    {
      id: "count-even-parts",
      name: "Count + keep even parts",
      tagline: "Count each letter, use its largest even part, and save one odd letter for the middle.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "counts = {}",
        "for ch in s:",
        "    counts[ch] += 1",
        "length, has_odd = 0, False",
        "for c in counts.values():",
        "    length += c - (c % 2)    # largest even part of c",
        "    if c % 2 == 1:",
        "        has_odd = True",
        "if has_odd:",
        "    length += 1             # one odd letter becomes the center",
        "return length",
      ],
      code: `def longest_palindrome(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    length = 0
    has_odd = False
    for c in counts.values():
        length += c - (c % 2)
        if c % 2 == 1:
            has_odd = True
    if has_odd:
        length += 1
    return length`,
      steps: [
        {
          title: "Count every letter",
          body:
            "Only the frequency of each letter matters - a palindrome uses a letter twice for every pair it can form. Walk `s` once and tally the counts.\n\nCase matters: 'A' and 'a' would be different keys.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "c", "c", "d", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "4" },
                { key: "d", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Start: length = 0, has_odd = False",
          body:
            "`length` accumulates usable characters. `has_odd` remembers whether any count is odd, because one such letter can become the center at the end.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "length", value: "0" }, { name: "has_odd", value: "False" }] },
          ],
        },
        {
          title: "a: keep 1 − 1 = 0",
          body:
            "For a count `c`, the largest even number we can use is `c - (c % 2)` - pair everything and discard a single leftover.\n\nFor `a`, `c = 1`: `1 % 2 = 1`, so `1 - 1 = 0` characters are added, and `has_odd` flips to True because that leftover could be the center.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "b", value: "1" },
                { key: "c", value: "4" },
                { key: "d", value: "2" },
              ],
            },
            { kind: "calc", label: "odd?", left: "1", op: "%", right: "2", result: "1" },
            { kind: "calc", label: "usable", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "length", value: "0" }, { name: "has_odd", value: "True", state: "new" }] },
          ],
        },
        {
          title: "b: keep 1 − 1 = 0",
          body:
            "`b` also appears once: `1 % 2 = 1`, add `1 - 1 = 0`, keep `has_odd` True. Still no usable characters - two lone letters so far.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "muted" },
                { key: "b", value: "1", state: "active" },
                { key: "c", value: "4" },
                { key: "d", value: "2" },
              ],
            },
            { kind: "calc", label: "odd?", left: "1", op: "%", right: "2", result: "1" },
            { kind: "calc", label: "usable", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "length", value: "0" }, { name: "has_odd", value: "True" }] },
          ],
        },
        {
          title: "c: keep 4 − 0 = 4",
          body:
            "`c` appears 4 times - even. `4 % 2 = 0`, so all four c's are usable: `length` becomes 4 and `has_odd` is untouched.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "muted" },
                { key: "b", value: "1", state: "muted" },
                { key: "c", value: "4", state: "active" },
                { key: "d", value: "2" },
              ],
            },
            { kind: "calc", label: "odd?", left: "4", op: "%", right: "2", result: "0" },
            { kind: "calc", label: "usable", left: "4", op: "−", right: "0", result: "4" },
            { kind: "vars", items: [{ name: "length", value: "0 + 4 = 4", state: "found" }, { name: "has_odd", value: "True" }] },
          ],
        },
        {
          title: "d: keep 2 − 0 = 2",
          body:
            "`d` appears twice - also even. Add `2 - 0 = 2`, so `length` reaches 6. Every pair is now accounted for.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "muted" },
                { key: "b", value: "1", state: "muted" },
                { key: "c", value: "4", state: "muted" },
                { key: "d", value: "2", state: "active" },
              ],
            },
            { kind: "calc", label: "odd?", left: "2", op: "%", right: "2", result: "0" },
            { kind: "calc", label: "usable", left: "2", op: "−", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "length", value: "4 + 2 = 6", state: "found" }, { name: "has_odd", value: "True" }] },
          ],
        },
        {
          title: "has_odd → 6 + 1 = 7",
          body:
            "At least one odd count exists (a and b), so one leftover letter can sit in the middle. Check the flag, then add: `6 + 1 = 7`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "has_odd", op: "==", right: "True", result: "True", verdict: "match" },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7", verdict: "match", verdictText: "one center letter" },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "odd-count-rule",
      name: "Odd-count rule",
      tagline: "Every odd count wastes exactly one letter - subtract them all, then give one back as the center.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "counts = {}",
        "for ch in s:",
        "    counts[ch] += 1",
        "odds = 0",
        "for c in counts.values():",
        "    odds += c % 2        # 1 when c is odd, else 0",
        "keep = len(s) - odds    # every odd group gives back one letter",
        "if odds > 0:",
        "    return keep + 1     # that letter returns as the center",
        "return keep",
      ],
      code: `def longest_palindrome(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    odds = 0
    for c in counts.values():
        odds += c % 2
    keep = len(s) - odds
    if odds > 0:
        return keep + 1
    return keep`,
      steps: [
        {
          title: "Count the letters",
          body:
            "Same tally as before: a, b, c, d with counts 1, 1, 4, 2. This time we only care about how many counts are odd.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "4" },
                { key: "d", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "odds", value: "0" }] },
          ],
        },
        {
          title: "a: 1 % 2 = 1 → odds = 1",
          body:
            "`c % 2` is 1 for an odd count and 0 for an even one, so adding it to `odds` counts odd groups. `a` appears once → `odds = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "1", state: "active" }, { key: "b", value: "1" }, { key: "c", value: "4" }, { key: "d", value: "2" }] },
            { kind: "calc", left: "1", op: "%", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "odds", value: "0 + 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "b: 1 % 2 = 1 → odds = 2",
          body:
            "`b` is odd too: `1 % 2 = 1`, so `odds` becomes 2. Each odd group will cost us exactly one letter.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "1", state: "muted" }, { key: "b", value: "1", state: "active" }, { key: "c", value: "4" }, { key: "d", value: "2" }] },
            { kind: "calc", left: "1", op: "%", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "odds", value: "1 + 1 = 2", state: "found" }] },
          ],
        },
        {
          title: "c: 4 % 2 = 0 → odds stays 2",
          body:
            "`c` is even: `4 % 2 = 0`. Nothing is wasted on an even group, so `odds` does not change.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "1", state: "muted" }, { key: "b", value: "1", state: "muted" }, { key: "c", value: "4", state: "active" }, { key: "d", value: "2" }] },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "odds", value: "2 + 0 = 2" }] },
          ],
        },
        {
          title: "d: 2 % 2 = 0 → odds stays 2",
          body:
            "`d` is even as well. Final tally: `odds = 2` - two groups (a and b) have a letter left over.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "1", state: "muted" }, { key: "b", value: "1", state: "muted" }, { key: "c", value: "4", state: "muted" }, { key: "d", value: "2", state: "active" }] },
            { kind: "calc", left: "2", op: "%", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "odds", value: "2 + 0 = 2" }] },
          ],
        },
        {
          title: "keep = 8 − 2 = 6",
          body:
            "Inside an odd group of size `c`, the biggest usable even chunk is `c - 1`; even groups lose nothing. So the total kept is `len(s) - odds`.\n\nHere `8 - 2 = 6` - one letter from each odd group is set aside.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "len(s) − odds", op: "=", right: "8 − 2", result: "6" },
            { kind: "vars", items: [{ name: "keep", value: "6", state: "found" }, { name: "set aside", value: "a, b" }] },
          ],
        },
        {
          title: "odds > 0 → return 6 + 1 = 7",
          body:
            "One of the set-aside letters can be placed in the middle, so if any odd group exists we add exactly 1 back.\n\nCompute the condition, then the final sum.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "0", result: "True", verdictText: "a center is possible" },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7", verdict: "match" },
            { kind: "answer", label: "return", value: "7", sub: "len(s) − odds + 1 = 8 − 2 + 1" },
          ],
        },
      ],
    },
  ],
};
