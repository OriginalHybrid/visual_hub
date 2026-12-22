import type { Lesson } from "../../lib/types";

const TEXT = "ghiabcdefhelloadamhelloabcdefghi";

export const longestChunkedPalindromeDecomposition: Lesson = {
  question: 1147,
  statement:
    "You are given a string `text`. Split it into `k` substrings `sub1, sub2, ..., subk` such that `sub1 + sub2 + ... + subk == text` and `sub1 == subk`, `sub2 == subk-1`, and so on - the chunks themselves read the same from both ends. Return the largest possible `k`.",
  example: {
    input: `text = "${TEXT}"`,
    output: "7",
    explanation:
      '"ghi" + "abcdef" + "hello" + "adam" + "hello" + "abcdef" + "ghi" - seven chunks.',
  },
  tags: ["String", "Greedy", "Rolling Hash"],
  approaches: [
    {
      id: "brute-recursion",
      name: "Brute-force recursion",
      tagline: "Try every matching prefix/suffix pair and keep the deepest split.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "solve(text):",
        "    if text is empty: return 0",
        "    best = 1                  # whole text as one chunk",
        "    n = len(text)",
        "    for k in 1 .. n // 2:",
        "        if text[:k] == text[n-k:]:",
        "            best = max(best, 2 + solve(text[k:n-k]))",
        "    return best",
      ],
      code: `def solve(text):
    if not text:
        return 0
    best = 1
    n = len(text)
    for k in range(1, n // 2 + 1):
        if text[:k] == text[n - k:]:
            best = max(best, 2 + solve(text[k:n - k]))
    return best`,
      steps: [
        {
          title: "Start: the whole string is one chunk",
          body:
            "Any string is trivially a chunked palindrome with `k = 1` - the entire text is the single middle chunk. So `best` starts at 1 and the recursion can only improve it.\n\n`solve` receives one substring and returns the best `k` for that substring.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              caption: "32 characters",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve", args: "full 32-char text", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "n", value: "32" },
              ],
            },
          ],
        },
        {
          title: "k = 1: g vs i",
          body:
            "Try the shortest chunks first: one character from each end. `g` and `i` differ, so k = 1 cannot pair the ends - the loop moves on with k = 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: { 0: "compare", 31: "compare" },
              connectors: [{ from: 0, to: 31, label: "g vs i", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "k = 2: gh vs hi",
          body:
            "Two characters from each side: `gh` against `hi`. Still different - k grows again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: { 0: "compare", 1: "compare", 30: "compare", 31: "compare" },
              connectors: [{ from: 0, to: 31, label: "gh vs hi", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "k = 3: ghi == ghi",
          body:
            "Third try matches: the first three characters equal the last three. That makes `2 + solve(middle)` a candidate for `best`.\n\nThe call recurses into the 26-character middle, everything between the matched chunks.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: {
                0: "found",
                1: "found",
                2: "found",
                29: "found",
                30: "found",
                31: "found",
              },
              window: { from: 3, to: 28 },
              connectors: [{ from: 0, to: 31, label: "ghi = ghi", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "middle 26 chars", state: "active" },
                { name: "solve", args: "full 32-char text", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "candidate", value: "2 + solve(middle)" }] },
          ],
        },
        {
          title: "Inside: abcdef == abcdef",
          body:
            "The inner call runs the same loop on `abcdefhelloadamhelloabcdef`: k = 1 compares `a` with `f`, k = 2 `ab` with `ef`, ... - only **k = 6** agrees.\n\nAnother pair is cut off, and the middle shrinks to `helloadamhello`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: {
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                23: "found",
                24: "found",
                25: "found",
                26: "found",
                27: "found",
                28: "found",
              },
              window: { from: 9, to: 22 },
              connectors: [{ from: 3, to: 28, label: "abcdef = abcdef", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "helloadamhello", state: "active" },
                { name: "solve", args: "abcdef…abcdef", state: "waiting" },
                { name: "solve", args: "full 32-char text", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inside: hello == hello",
          body:
            "In `helloadamhello`, k = 5 matches immediately: `hello` on both ends. Cut it off and only `adam` remains.\n\nEach level keeps its own `best`, and the middle result comes back through the recursion.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: {
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "found",
                18: "found",
                19: "found",
                20: "found",
                21: "found",
                22: "found",
              },
              window: { from: 14, to: 17 },
              connectors: [{ from: 9, to: 22, label: "hello = hello", tone: "mint" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "adam", state: "active" },
                { name: "solve", args: "helloadamhello", state: "waiting" },
                { name: "solve", args: "abcdef…abcdef", state: "waiting" },
                { name: "solve", args: "full 32-char text", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "adam: nothing matches",
          body:
            "`solve(\"adam\")` tries k = 1 (`a` vs `m`) and k = 2 (`ad` vs `am`) - no match, and no longer chunk fits either. The whole string must stay one chunk, so this call returns 1.\n\nIt is the deepest call, and the first one to return.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: 'text = "adam"',
              chars: true,
              values: ["a", "d", "a", "m"],
              states: { 0: "compare", 3: "compare" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "adam", state: "returning" },
                { name: "solve", args: "helloadamhello", state: "waiting" },
                { name: "solve", args: "abcdef…abcdef", state: "waiting" },
                { name: "solve", args: "full 32-char text", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Unwind: 2 + 1 = 3",
          body:
            "Back in `solve(\"helloadamhello\")` the matched pair contributes 2 and the middle returned 1, so the candidate is `2 + 1 = 3`. No other k at this level beats it, and the call returns 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "hello pair + adam",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "helloadamhello", state: "returning" },
                { name: "solve", args: "abcdef…abcdef", state: "waiting" },
                { name: "solve", args: "full 32-char text", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 2 + 3 = 5",
          body:
            "The `abcdef…` level also had exactly one matching pair, so its candidate is `2 + 3 = 5`. Return 5 to the outer call.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "abcdef pair + inner 3",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve", args: "abcdef…abcdef", state: "returning" },
                { name: "solve", args: "full 32-char text", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: 2 + 5 = 7",
          body:
            "At the top: `2 + 5 = 7`. The brute force has now tried every possible split and kept the best one - 7 chunks.\n\nIt is correct but exponential: every level re-explores all remaining splits. The next approaches cut that work with a greedy rule.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "5",
              result: "7",
              verdict: "match",
              verdictText: "the best of all splits",
            },
            {
              kind: "answer",
              label: "return",
              value: "7",
              sub: '"ghi" + "abcdef" + "hello" + "adam" + "hello" + "abcdef" + "ghi"',
            },
          ],
        },
      ],
    },
    {
      id: "two-ended-greedy",
      name: "Two-ended greedy",
      tagline: "Take the shortest matching prefix/suffix pair, strip it, and repeat inside.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "left, right = 0, len(text) - 1",
        "parts = 0",
        "while left <= right:",
        "    k = 1",
        "    while 2*k <= right-left+1:",
        "        if text[left:left+k] == text[right-k+1:right+1]:",
        "            break",
        "        k += 1",
        "    if 2*k > right-left+1:",
        "        parts += 1                 # the middle is one chunk",
        "        break",
        "    parts += 2                     # a matched pair",
        "    left += k",
        "    right -= k",
        "return parts",
      ],
      code: `def longest_decomposition(text):
    left, right = 0, len(text) - 1
    parts = 0
    while left <= right:
        k = 1
        while 2 * k <= right - left + 1:
            if text[left:left + k] == text[right - k + 1:right + 1]:
                break
            k += 1
        if 2 * k > right - left + 1:
            parts += 1
            break
        parts += 2
        left += k
        right -= k
    return parts`,
      steps: [
        {
          title: "Grow a chunk from both ends",
          body:
            "Greedy idea: cut off the **shortest** prefix/suffix pair that matches. A shorter pair leaves a longer middle, and a longer middle can only produce more chunks.\n\nKeep pointers at the ends, grow `k`, and take the pair as soon as `text[left:left+k]` equals `text[right-k+1:right+1]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 31, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "parts", value: "0" },
              ],
            },
          ],
        },
        {
          title: "k = 1: g vs i",
          body:
            "Compare one character from each end: `g` vs `i`. They differ, so the chunk is too short - k becomes 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: { 0: "compare", 31: "compare" },
              connectors: [{ from: 0, to: 31, label: "g vs i", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "k = 2: gh vs hi",
          body:
            "Two characters each: `gh` vs `hi`. Still different - k grows to 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: { 0: "compare", 1: "compare", 30: "compare", 31: "compare" },
              connectors: [{ from: 0, to: 31, label: "gh vs hi", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "k = 3: take the pair",
          body:
            "`ghi` equals `ghi` - a matching pair. Count 2 chunks, move both pointers inward (`left = 3`, `right = 28`) and reset `k` to 1.\n\nThe middle is now `abcdefhelloadamhelloabcdef`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: { 0: "found", 1: "found", 2: "found", 29: "found", 30: "found", 31: "found" },
              window: { from: 3, to: 28 },
              connectors: [{ from: 0, to: 31, label: "ghi = ghi", tone: "mint" }],
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 28, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parts", value: "2" },
                { name: "k", value: "1 (reset)" },
              ],
            },
          ],
        },
        {
          title: "Inside: k = 1..5 all fail",
          body:
            "Within the new middle every chunk shorter than 6 disagrees: `a` vs `f`, `ab` vs `ef`, `abc` vs `def`, `abcd` vs `cdef`, `abcde` vs `bcdef`.\n\nNothing is taken until both slices are identical.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: {
                3: "compare",
                4: "compare",
                5: "compare",
                6: "compare",
                7: "compare",
                24: "compare",
                25: "compare",
                26: "compare",
                27: "compare",
                28: "compare",
              },
              connectors: [{ from: 3, to: 28, label: "abcde vs bcdef", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "k", value: "5" }] },
          ],
        },
        {
          title: "k = 6: abcdef == abcdef",
          body:
            "Six characters each finally agree. Take the pair: `parts = 4`, `left = 9`, `right = 22`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: {
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                23: "found",
                24: "found",
                25: "found",
                26: "found",
                27: "found",
                28: "found",
              },
              window: { from: 9, to: 22 },
              pointers: [
                { name: "left", index: 9 },
                { name: "right", index: 22, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "parts", value: "4" }] },
          ],
        },
        {
          title: "k = 5: hello == hello",
          body:
            "Inside `helloadamhello` the first match is at k = 5. `parts = 6`, and the pointers land on `adam`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: {
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "found",
                18: "found",
                19: "found",
                20: "found",
                21: "found",
                22: "found",
              },
              window: { from: 14, to: 17 },
              pointers: [
                { name: "left", index: 14 },
                { name: "right", index: 17, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "parts", value: "6" }] },
          ],
        },
        {
          title: "adam: no pair fits",
          body:
            "`a` vs `m` fails, `ad` vs `am` fails. Now `2*k = 6` is larger than the 4 remaining characters, so no equal pair can ever fit - the inner loop stops.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: { 14: "compare", 17: "compare" },
              window: { from: 14, to: 17 },
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "4",
              result: "True",
              verdict: "too-big",
              verdictText: "no room left for a pair",
            },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "The middle counts once → 7",
          body:
            "The leftover middle is one chunk: `parts = 6 + 1 = 7`. Return 7.\n\nFor `merchant` nothing matches either, so it returns 1 - the whole word as one chunk.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "three pairs + the middle",
            },
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "found",
                14: "active",
                15: "active",
                16: "active",
                17: "active",
                18: "found",
                19: "found",
                20: "found",
                21: "found",
                22: "found",
                23: "found",
                24: "found",
                25: "found",
                26: "found",
                27: "found",
                28: "found",
                29: "found",
                30: "found",
                31: "found",
              },
            },
            { kind: "answer", label: "return", value: "7", sub: "merchant returns 1" },
          ],
        },
      ],
    },
    {
      id: "rolling-hash",
      name: "Rolling hash",
      tagline: "Hash both growing chunks in one pass so each comparison is O(1).",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD, D = 10**9 + 7, 26",
        "parts, lh, rh = 0, 0, 0",
        "power, length, start = 1, 0, 0",
        "for i in 0 .. n-1:",
        "    if start > n-1-i: break",
        "    lh = (D*lh + text[i]) % MOD",
        "    rh = (power*text[n-1-i] + rh) % MOD",
        "    power = power * D % MOD",
        "    length += 1",
        "    if i >= n-1-i:                # chunks would overlap",
        "        parts += 1                # middle chunk",
        "        break",
        "    if lh == rh and text[start:start+length] == text[n-1-i:n-1-i+length]:",
        "        parts += 2",
        "        lh = rh = 0",
        "        power, length = 1, 0",
        "        start = i + 1",
        "return parts",
      ],
      code: `def longest_decomposition(text):
    MOD, D = 10**9 + 7, 26
    n = len(text)
    parts, lh, rh = 0, 0, 0
    power, length, start = 1, 0, 0
    for i in range(n):
        if start > n - 1 - i:
            break
        lh = (D * lh + ord(text[i]) - 97) % MOD
        rh = (power * (ord(text[n - 1 - i]) - 97) + rh) % MOD
        power = power * D % MOD
        length += 1
        if i >= n - 1 - i:
            parts += 1
            break
        if lh == rh and text[start:start + length] == text[n - 1 - i:n - 1 - i + length]:
            parts += 2
            lh = rh = 0
            power, length = 1, 0
            start = i + 1
    return parts`,
      steps: [
        {
          title: "Hash both chunks at once",
          body:
            "Comparing the chunks character by character is the slow part of greedy. Instead maintain a hash of the growing left chunk and of the growing right chunk - when one character joins, update in O(1).\n\nLeft: `lh = (D·lh + c) % MOD`. Right is built mirrored: `rh = (power·c + rh) % MOD`, where `power = D^(length-1)`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              caption: "one pass, i from 0 to 31",
            },
            {
              kind: "vars",
              items: [
                { name: "MOD", value: "10^9 + 7" },
                { name: "D", value: "26" },
                { name: "power", value: "1" },
                { name: "length", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: hash g and i",
          body:
            "First character from each end. Left hash: `26·0 + 6 = 6` (`g` is 6). Right hash: `1·8 + 0 = 8` (`i` is 8).\n\n`6 != 8`, so no match; power becomes 26 and length 1.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: { 0: "active", 31: "compare" },
            },
            {
              kind: "calc",
              label: "left hash",
              left: "26 × 0",
              op: "+",
              right: "6",
              result: "6",
            },
            {
              kind: "vars",
              items: [
                { name: "right hash", value: "8" },
                { name: "power", value: "26" },
                { name: "length", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: gh vs hi",
          body:
            "Add `h` to the left hash (`26·6 + 7 = 163`) and `h` to the right hash (`26·7 + 8 = 190`). Still different - `gh` and `hi` are not equal.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: { 0: "active", 1: "active", 30: "compare", 31: "compare" },
              connectors: [{ from: 0, to: 31, label: "gh vs hi", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "left hash",
              left: "26 × 6",
              op: "+",
              right: "7",
              result: "163",
            },
            {
              kind: "vars",
              items: [
                { name: "left hash", value: "163" },
                { name: "right hash", value: "190" },
                { name: "length", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 2: both hashes are 4246",
          body:
            "Third character: `26·163 + 8 = 4246` on the left, and `676·6 + 190 = 4246` on the right - the chunks `ghi` and `ghi` hash identically.\n\nEqual hashes are only a hint: different strings can collide, so the code re-checks the actual characters.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: { 0: "active", 1: "active", 2: "active", 29: "compare", 30: "compare", 31: "compare" },
              connectors: [{ from: 0, to: 31, label: "ghi ? ghi", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "left hash",
              left: "26 × 163",
              op: "+",
              right: "8",
              result: "4246",
            },
            {
              kind: "calc",
              label: "right hash",
              left: "676 × 6",
              op: "+",
              right: "190",
              result: "4246",
              verdict: "match",
              verdictText: "hashes agree",
            },
          ],
        },
        {
          title: "Verify ghi == ghi → take the pair",
          body:
            "The characters really are equal, so `parts += 2`; both hashes reset to 0, power to 1, length to 0. The next left chunk starts at index 3.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: { 0: "found", 1: "found", 2: "found", 29: "found", 30: "found", 31: "found" },
              window: { from: 3, to: 28 },
              connectors: [{ from: 0, to: 31, label: "ghi = ghi", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "parts", value: "2" },
                { name: "length", value: "0 (reset)" },
              ],
            },
          ],
        },
        {
          title: "Next pair: abcdef at i = 8",
          body:
            "The chunks grow again: `a` vs `f`, `ab` vs `ef`, ... none agree until six characters. At i = 8 the left hash is `26·19010 + 5 = 494265` - and the right hash equals it.\n\nCompare the real chunks `abcdef` and `abcdef`: equal, so `parts` becomes 4.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: {
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                23: "found",
                24: "found",
                25: "found",
                26: "found",
                27: "found",
                28: "found",
              },
              window: { from: 9, to: 22 },
              connectors: [{ from: 3, to: 28, label: "abcdef = abcdef", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "left hash",
              left: "26 × 19010",
              op: "+",
              right: "5",
              result: "494265",
            },
            { kind: "vars", items: [{ name: "parts", value: "4" }] },
          ],
        },
        {
          title: "hello at i = 13 → parts 6",
          body:
            "Five more characters bring another agreement: `hello` and `hello` hash equal and compare equal. `parts = 6`, and only `adam` is left.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              states: {
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "found",
                18: "found",
                19: "found",
                20: "found",
                21: "found",
                22: "found",
              },
              window: { from: 14, to: 17 },
            },
            { kind: "vars", items: [{ name: "parts", value: "6" }] },
          ],
        },
        {
          title: "adam: chunks meet → middle chunk",
          body:
            "The last four characters have no matching pair: `a` vs `m`, then `ad` vs `am` both fail. One character later the growing chunks would overlap (`i >= n-1-i`), so the remaining middle counts as one chunk.\n\n`parts = 6 + 1 = 7`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT.split(""),
              window: { from: 14, to: 17 },
              states: { 14: "active", 15: "active", 16: "compare", 17: "compare" },
            },
            {
              kind: "calc",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "middle chunk counted",
            },
            { kind: "vars", items: [{ name: "parts", value: "7" }] },
          ],
        },
        {
          title: "Return 7",
          body:
            "Same answer as the greedy version, but every character was hashed once and every chunk test was O(1): linear time, constant extra space. The direct slice compare stays in the code only as a collision guard.",
          pseudoLine: 18,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
