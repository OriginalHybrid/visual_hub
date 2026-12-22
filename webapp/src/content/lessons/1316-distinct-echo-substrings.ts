import type { Lesson } from "../../lib/types";

const TEXT = "abcabcabc".split("");

export const distinctEchoSubstrings: Lesson = {
  question: 1316,
  statement:
    "A substring is an echo when it can be written as `half + half` - the same string twice in a row. Given a string `text`, return how many distinct non-empty echo substrings it contains.",
  example: {
    input: 'text = "abcabcabc"',
    output: "3",
    explanation:
      'The distinct echoes are "abcabc" (starts at 0 and 3), "bcabca" (starts at 1 and 4) and "cabcab" (starts at 2 and 5).',
  },
  tags: ["String", "Trie", "Rolling Hash", "Hash Function"],
  approaches: [
    {
      id: "brute-force-slices",
      name: "Brute force slices",
      tagline: "Try every start and every even length, cut both halves and compare them directly.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "seen = set()",
        "for i in range(n):",
        "    for l in range(1, (n - i) // 2 + 1):",
        "        half = text[i:i + l]",
        "        if half == text[i + l:i + 2 * l]:",
        "            seen.add(half)",
        "return len(seen)",
      ],
      code: `def distinct_echo_substrings(text):
    seen = set()
    n = len(text)
    for i in range(n):
        for l in range(1, (n - i) // 2 + 1):
            half = text[i:i + l]
            if half == text[i + l:i + 2 * l]:
                seen.add(half)
    return len(seen)`,
      steps: [
        {
          title: "Every start, every even length",
          body:
            "An echo of half-length `l` is exactly `half + half`, so at start `i` we only need to compare `text[i:i+l]` with `text[i+l:i+2l]`. A set remembers the halves we have already confirmed.\n\nFirst candidate: `i = 0`, `l = 1` - compare `a` with `b`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "a vs b", tone: "amber" }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no echoes yet" },
            { kind: "calc", left: '"a"', op: "==", right: '"b"', result: "False", verdictText: "different → no echo" },
          ],
        },
        {
          title: "i = 0, l = 2: ab vs ca",
          body:
            "Grow the half: now the two halves are `ab` and `ca`. They are compared character by character - the first pair `a` vs `c` already differs.\n\nNothing is added to the set.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 0, to: 3 },
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              connectors: [
                { from: 0, to: 2, tone: "amber" },
                { from: 1, to: 3, tone: "amber" },
              ],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no echoes yet" },
            { kind: "calc", left: '"ab"', op: "==", right: '"ca"', result: "False", verdictText: "different → no echo" },
          ],
        },
        {
          title: "i = 0, l = 3: abc vs abc → add",
          body:
            "The halves are `abc` and `abc` - every paired character matches. This is the first echo, so `abc` goes into the set.\n\nThe set stores the half, not the full window: `abc` stands for the echo `abcabc`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 0, to: 5 },
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare" },
              connectors: [
                { from: 0, to: 3, tone: "mint" },
                { from: 1, to: 4, tone: "mint" },
                { from: 2, to: 5, tone: "mint" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: '"abc"', value: "abcabc", state: "new" }] },
            {
              kind: "calc",
              left: '"abc"',
              op: "==",
              right: '"abc"',
              result: "True",
              verdict: "match",
              verdictText: "echo → add the half",
            },
          ],
        },
        {
          title: "i = 1, l = 3: bca vs bca → add",
          body:
            "Shift the start by one: `bca` vs `bca` also matches, so `bca` (the echo `bcabca`) joins the set.\n\nEvery shift produces a fresh pair of slices, even though the window overlaps the previous one heavily.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 1, to: 6 },
              states: { 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare", 6: "compare" },
              connectors: [
                { from: 1, to: 4, tone: "mint" },
                { from: 2, to: 5, tone: "mint" },
                { from: 3, to: 6, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"abc"', value: "abcabc" },
                { key: '"bca"', value: "bcabca", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: '"bca"',
              op: "==",
              right: '"bca"',
              result: "True",
              verdict: "match",
              verdictText: "echo → add the half",
            },
          ],
        },
        {
          title: "i = 2, l = 3: cab vs cab → add",
          body:
            "One more shift: `cab` vs `cab` matches, so `cab` (the echo `cabcab`) is stored. The set now has three entries.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 2, to: 7 },
              states: { 2: "active", 3: "active", 4: "active", 5: "compare", 6: "compare", 7: "compare" },
              connectors: [
                { from: 2, to: 5, tone: "mint" },
                { from: 3, to: 6, tone: "mint" },
                { from: 4, to: 7, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"abc"', value: "abcabc" },
                { key: '"bca"', value: "bcabca" },
                { key: '"cab"', value: "cabcab", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: '"cab"',
              op: "==",
              right: '"cab"',
              result: "True",
              verdict: "match",
              verdictText: "echo → add the half",
            },
          ],
        },
        {
          title: "i = 3, l = 3: abc again → duplicate",
          body:
            "The window `text[3:9]` is `abcabc` again. The comparison matches, but `abc` is already in the set - a set keeps one copy, so the size does not change.\n\nThis is exactly why the question asks for **distinct** echoes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 3, to: 8 },
              states: { 3: "active", 4: "active", 5: "active", 6: "compare", 7: "compare", 8: "compare" },
              connectors: [
                { from: 3, to: 6, tone: "mint" },
                { from: 4, to: 7, tone: "mint" },
                { from: 5, to: 8, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"abc"', value: "abcabc", state: "found" },
                { key: '"bca"', value: "bcabca" },
                { key: '"cab"', value: "cabcab" },
              ],
            },
            {
              kind: "calc",
              left: '"abc"',
              op: "==",
              right: '"abc"',
              result: "True",
              verdict: "match",
              verdictText: "already stored → nothing changes",
            },
          ],
        },
        {
          title: "No more candidates → return 3",
          body:
            "Starts 4 and beyond have no even-length window left that fits, so the triple loop ends. The set holds three distinct halves, one per echo substring.\n\nEach comparison can cost O(n), and there are O(n²) candidates - hence O(n³).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "abcabc · bcabca · cabcab" },
          ],
        },
      ],
    },
    {
      id: "sliding-match-count",
      name: "Sliding match count",
      tagline: "For each half-length, count matching pairs once and update the count as the window slides.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "seen = set()",
        "for l in 1 .. n // 2:",
        "    count = matches text[i] == text[i+l] in text[0:2l]",
        "    for i in 0 .. n - 2l - 1:",
        "        if count == l: seen.add(text[i:i+l])",
        "        count += [text[i+l] == text[i+2l]] - [text[i] == text[i+l]]",
        "    if count == l: seen.add(text[n-2l:n-l])",
        "return len(seen)",
      ],
      code: `def distinct_echo_substrings(text):
    n = len(text)
    seen = set()
    for l in range(1, n // 2 + 1):
        count = sum(text[i] == text[i + l] for i in range(l))
        for i in range(n - 2 * l):
            if count == l:
                seen.add(text[i:i + l])
            count += (text[i + l] == text[i + 2 * l]) - (text[i] == text[i + l])
        if count == l:
            seen.add(text[n - 2 * l:n - l])
    return len(seen)`,
      steps: [
        {
          title: "l = 1: one pair to compare",
          body:
            "Fix the half-length `l` first. For `l = 1` a window is two characters, and `count` tracks how many of the `l` character pairs match: `text[0] == text[1]` is `a == b`, i.e. 0.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "l", value: "1" }, { name: "count", value: "0" }] },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing matches yet" },
          ],
        },
        {
          title: "l = 2: count = (a==c) + (b==a) = 0",
          body:
            "For `l = 2` the initial window `text[0:4]` holds two pairs: `text[0]` with `text[2]`, and `text[1]` with `text[3]`. Both differ, so `count = 0`.\n\nWhenever `count == l`, all `l` pairs match - that is exactly the echo condition.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 0, to: 3 },
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              connectors: [
                { from: 0, to: 2, tone: "amber" },
                { from: 1, to: 3, tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "l", value: "2" },
                { name: "a == c", value: "False" },
                { name: "b == a", value: "False" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "l = 3: count = 1 + 1 + 1 = 3",
          body:
            "For `l = 3` the pairs are `a==a`, `b==b`, `c==c` - all three match, so `count = 3`. This is the first window where `count` reaches `l`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 0, to: 5 },
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare" },
              connectors: [
                { from: 0, to: 3, tone: "mint" },
                { from: 1, to: 4, tone: "mint" },
                { from: 2, to: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "count", op: "=", right: "1 + 1 + 1", result: "3" },
            { kind: "vars", items: [{ name: "l", value: "3" }] },
          ],
        },
        {
          title: "i = 0: count == l → record abc",
          body:
            "The loop checks the current window before moving: `count = 3` equals `l = 3`, so `text[0:3] = abc` is stored as an echo half.\n\nThen the window slides one position to the right.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 0, to: 5 },
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare" },
              connectors: [
                { from: 0, to: 3, tone: "mint" },
                { from: 1, to: 4, tone: "mint" },
                { from: 2, to: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "record abc" },
            { kind: "hash", label: "seen", entries: [{ key: '"abc"', value: "abcabc", state: "new" }] },
          ],
        },
        {
          title: "Slide: drop (0,3), add (3,6)",
          body:
            "Instead of recounting all three pairs, reuse the old count: subtract the pair that leaves the window, `text[0] == text[3]`, and add the pair that enters, `text[3] == text[6]`.\n\nBoth are `a == a`, so `count = 3 - 1 + 1 = 3` - the window at `i = 1` is still a full match.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 1, to: 6 },
              states: { 0: "muted", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare", 6: "compare" },
              connectors: [
                { from: 0, to: 3, label: "drop", tone: "muted" },
                { from: 3, to: 6, label: "add", tone: "amber" },
              ],
            },
            { kind: "calc", left: "count", op: "=", right: "3 − 1 + 1", result: "3" },
          ],
        },
        {
          title: "i = 1: still 3 → record bca",
          body:
            "The check happens again before the next slide: `count == l`, so `text[1:4] = bca` is added.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 1, to: 6 },
              states: { 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare", 6: "compare" },
              connectors: [
                { from: 1, to: 4, tone: "mint" },
                { from: 2, to: 5, tone: "mint" },
                { from: 3, to: 6, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "record bca" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"abc"', value: "abcabc" },
                { key: '"bca"', value: "bcabca", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Slide again: count stays 3",
          body:
            "Drop `text[1] == text[4]`, add `text[4] == text[7]` - again `b == b` twice, so the count does not move. The window is now `text[2:8]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 2, to: 7 },
              states: { 1: "muted", 2: "active", 3: "active", 4: "active", 5: "compare", 6: "compare", 7: "compare" },
              connectors: [
                { from: 1, to: 4, label: "drop", tone: "muted" },
                { from: 4, to: 7, label: "add", tone: "amber" },
              ],
            },
            { kind: "calc", left: "count", op: "=", right: "3 − 1 + 1", result: "3" },
          ],
        },
        {
          title: "i = 2: still 3 → record cab",
          body: "One last in-loop check adds `text[2:5] = cab`. Then the code slides once more, leaving the window `text[3:9]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 2, to: 7 },
              states: { 2: "active", 3: "active", 4: "active", 5: "compare", 6: "compare", 7: "compare" },
              connectors: [
                { from: 2, to: 5, tone: "mint" },
                { from: 3, to: 6, tone: "mint" },
                { from: 4, to: 7, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"abc"', value: "abcabc" },
                { key: '"bca"', value: "bcabca" },
                { key: '"cab"', value: "cabcab", state: "new" },
              ],
            },
          ],
        },
        {
          title: "After the loop: check the last window",
          body:
            "The loop slides after its check, so the final window is never checked inside it. The line after the loop does that: `count = 3 == l`, so `text[3:6] = abc` is added - already in the set, so nothing changes.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 3, to: 8 },
              states: { 3: "active", 4: "active", 5: "active", 6: "compare", 7: "compare", 8: "compare" },
              connectors: [
                { from: 3, to: 6, tone: "mint" },
                { from: 4, to: 7, tone: "mint" },
                { from: 5, to: 8, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"abc"', value: "abcabc", state: "found" },
                { key: '"bca"', value: "bcabca" },
                { key: '"cab"', value: "cabcab" },
              ],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdictText: "abc is already stored" },
          ],
        },
        {
          title: "l = 4 finds nothing → return 3",
          body:
            "For `l = 4` the initial count is 0 and no slide can lift it to 4, so the last half-length contributes nothing. The set keeps three distinct halves.\n\nEach of the O(n) half-lengths does O(n) slides with O(1) work - O(n²) in total.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 0, to: 7 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare", 6: "compare", 7: "compare" },
            },
            { kind: "answer", label: "return", value: "3", sub: "abcabc · bcabca · cabcab" },
          ],
        },
      ],
    },
    {
      id: "rolling-hash-around-centers",
      name: "Rolling hash from each center",
      tagline: "Treat every gap as a center, grow outward and compare the two polynomial hashes in O(1).",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "seen = set()",
        "for center i in range(n - 1):",
        "    left = right = 0; power = 1",
        "    for l in 1 .. min(i+1, n-i-1):",
        "        left  = (D*left + code(text[i-l+1])) % MOD",
        "        right = (power*code(text[i+l]) + right) % MOD",
        "        if left == right: seen.add(left)",
        "        power = power*D % MOD",
        "return len(seen)",
      ],
      code: `def distinct_echo_substrings(text):
    MOD, D = 10**9 + 7, 27
    seen = set()
    for i in range(len(text) - 1):
        left = right = 0
        power = 1
        for l in range(1, min(i + 2, len(text) - i)):
            left = (D * left + ord(text[i - l + 1]) - 96) % MOD
            right = (power * (ord(text[i + l]) - 96) + right) % MOD
            if left == right:
                seen.add(left)
            power = power * D % MOD
    return len(seen)`,
      steps: [
        {
          title: "Center i = 2: grow outward",
          body:
            "Every echo `text[s:s+2l]` has a center between `text[s+l-1]` and `text[s+l]`. Instead of hashing each window from scratch, keep one hash for each side and extend both by one character per step.\n\n`left` and `right` start at 0, and `power` is the weight of the next character on the right side.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              pointers: [{ name: "i", index: 2 }, { name: "i+1", index: 3, tone: "mint" }],
              states: { 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
                { name: "power", value: "1" },
                { name: "MOD", value: "10⁹ + 7" },
                { name: "D", value: "27" },
              ],
            },
          ],
        },
        {
          title: "l = 1: left = 3, right = 1 → miss",
          body:
            "Extend by one character on each side: `left = 27·0 + code(c) = 3` and `right = 1·code(a) + 0 = 1`.\n\nThe hashes differ, so the length-1 halves differ - nothing is recorded.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 2, to: 3 },
              states: { 2: "active", 3: "compare" },
              connectors: [{ from: 2, to: 3, tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "==", right: "1", result: "False", verdictText: "different → no echo" },
            { kind: "hash", label: "seen (hash → half)", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "l = 2: left = 83, right = 55 → miss",
          body:
            "Reuse the old hashes: `left = 27·3 + code(b) = 83`, `right = 27·code(b) + 1 = 55`, then `power = 27²` for the next round.\n\n83 ≠ 55, so `bc` does not mirror `ab`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 1, to: 4 },
              states: { 1: "active", 2: "active", 3: "compare", 4: "compare" },
            },
            { kind: "calc", left: "83", op: "==", right: "55", result: "False", verdictText: "different → no echo" },
            { kind: "hash", label: "seen (hash → half)", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "l = 3: left = 2242, right = 2242 → hit",
          body:
            "`left = 27·83 + code(a) = 2242` and `right = 729·code(c) + 55 = 2242` - the hashes agree, so `abc` equals `abc` and the hash is stored.\n\nTwo O(1) updates replaced a full string comparison.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 0, to: 5 },
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare" },
            },
            { kind: "calc", left: "2242", op: "==", right: "2242", result: "True", verdict: "match", verdictText: "echo → add hash" },
            { kind: "hash", label: "seen (hash → half)", entries: [{ key: "2242", value: '"abc"', state: "new" }] },
          ],
        },
        {
          title: "Center i = 3: l = 3 gives 812 == 812",
          body:
            "Move the center one step right. Shorter lengths miss, and at `l = 3` the two sides are `bca` and `bca`: both hash to 812.\n\nA second entry joins the set.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 1, to: 6 },
              states: { 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare", 6: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "812", op: "==", right: "812", result: "True", verdict: "match", verdictText: "echo → add hash" },
            {
              kind: "hash",
              label: "seen (hash → half)",
              entries: [
                { key: "2242", value: '"abc"' },
                { key: "812", value: '"bca"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Center i = 4: l = 3 gives 1488 == 1488",
          body:
            "The center between the two `c`s: at `l = 3` the halves `cab` and `cab` hash to 1488 on both sides, so a third entry is stored.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 2, to: 7 },
              states: { 2: "active", 3: "active", 4: "active", 5: "compare", 6: "compare", 7: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "1488", op: "==", right: "1488", result: "True", verdict: "match", verdictText: "echo → add hash" },
            {
              kind: "hash",
              label: "seen (hash → half)",
              entries: [
                { key: "2242", value: '"abc"' },
                { key: "812", value: '"bca"' },
                { key: "1488", value: '"cab"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Center i = 5: 2242 again → duplicate",
          body:
            "The center between index 5 and 6 gives `abc` vs `abc`, hashing to 2242 - the same value as the very first hit. `seen.add` ignores it, so the set stays at size 3.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: TEXT,
              window: { from: 3, to: 8 },
              states: { 3: "active", 4: "active", 5: "active", 6: "compare", 7: "compare", 8: "compare" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "2242", op: "==", right: "2242", result: "True", verdict: "match", verdictText: "already stored" },
            {
              kind: "hash",
              label: "seen (hash → half)",
              entries: [
                { key: "2242", value: '"abc"', state: "found" },
                { key: "812", value: '"bca"' },
                { key: "1488", value: '"cab"' },
              ],
            },
          ],
        },
        {
          title: "All centers done → return 3",
          body:
            "There are `n - 1` centers and each grows at most `n/2` lengths, so O(n²) O(1) hash updates. The set of hashes has three entries.\n\nReal implementations also compare the strings on a hash hit, or use double hashing, to rule out collisions.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "seen (hash → half)",
              entries: [
                { key: "2242", value: '"abc"', state: "found" },
                { key: "812", value: '"bca"', state: "found" },
                { key: "1488", value: '"cab"', state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "abcabc · bcabca · cabcab" },
          ],
        },
      ],
    },
  ],
};
