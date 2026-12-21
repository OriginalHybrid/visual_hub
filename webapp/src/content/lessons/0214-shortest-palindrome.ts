import type { Lesson } from "../../lib/types";

export const shortestPalindrome: Lesson = {
  question: 214,
  statement:
    "Given a string `s`, return the shortest palindrome you can form by adding characters only in front of `s`. The original string stays untouched at the end, so every new character is prepended.",
  example: {
    input: 's = "aacecaaa"',
    output: '"aaacecaaa"',
    explanation:
      'The longest palindromic prefix is "aacecaa" (7 characters); prepend the reverse of the remaining "a" and the result reads the same both ways.',
  },
  tags: ["String", "Rolling Hash", "String Matching"],
  approaches: [
    {
      id: "longest-palindromic-prefix",
      name: "Longest palindromic prefix",
      tagline: "Shrink k from n downwards until s[:k] is a palindrome, then mirror the tail.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "n = len(s)",
        "k = n",
        "while k > 0 and s[:k] != s[:k][::-1]:",
        "    k -= 1",
        "return s[k:][::-1] + s",
      ],
      code: `def shortest_palindrome(s):
    k = len(s)
    while k > 0 and s[:k] != s[:k][::-1]:
        k -= 1
    return s[k:][::-1] + s`,
      steps: [
        {
          title: "Pick the middle, mirror the tail",
          body:
            "Any answer looks like `reverse(tail) + s`. If the first `k` characters of `s` already form a palindrome, they can be the middle: the mirrored tail wraps around them and the whole thing reads the same both ways.\n\nSo the shortest answer comes from the **longest** palindromic prefix. Start with `k = 8` and shrink until `s[:k]` is a palindrome.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              window: { from: 0, to: 7 },
              caption: "k = 8: is the whole string a palindrome?",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "k", value: "8" },
              ],
            },
          ],
        },
        {
          title: "k = 8: ends 'a' and 'a' match",
          body:
            "A string is a palindrome exactly when every mirrored pair matches: `s[0]` with `s[7]`, `s[1]` with `s[6]`, and so on. Compare the outermost pair first.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 0: "compare", 7: "compare" },
              connectors: [{ from: 0, to: 7, label: "a = a", tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "k = 8: next pair 'a' and 'a'",
          body: "The second pair also matches, so the check continues inward.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 0: "visited", 7: "visited", 1: "compare", 6: "compare" },
              connectors: [{ from: 1, to: 6, label: "a = a", tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "k = 8: 'c' vs 'a' → not a palindrome",
          body:
            "The third pair is `s[2] = 'c'` against `s[5] = 'a'` - a mismatch. One bad pair is enough: `\"aacecaaa\"` is not a palindrome, so `k` must shrink.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 2: "compare", 5: "compare", 0: "visited", 1: "visited", 6: "visited", 7: "visited" },
              connectors: [{ from: 2, to: 5, label: "c ≠ a", tone: "muted" }],
            },
            { kind: "calc", left: "'c'", op: "≠", right: "'a'", result: "False", verdictText: "k = 8 fails" },
          ],
        },
        {
          title: "k = 7: drop the last character",
          body:
            "`k -= 1` → 7. The candidate middle is now `s[:7] = \"aacecaa\"`; the excluded `'a'` at index 7 becomes part of the tail that will be mirrored to the front.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active", 7: "out" },
              window: { from: 0, to: 6 },
              caption: "k = 7 → check \"aacecaa\"",
            },
            { kind: "vars", items: [{ name: "k", value: "7", state: "new" }] },
          ],
        },
        {
          title: "k = 7: two outer pairs match",
          body:
            "Check `\"aacecaa\"` from the outside in: `s[0] = s[6] = 'a'` and `s[1] = s[5] = 'a'`. Both pairs agree, so keep going.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 0: "visited", 6: "visited", 1: "visited", 5: "visited", 2: "compare", 4: "compare", 7: "out" },
              window: { from: 0, to: 6 },
              connectors: [
                { from: 0, to: 6, label: "a = a", tone: "mint" },
                { from: 1, to: 5, label: "a = a", tone: "mint" },
              ],
            },
            { kind: "calc", left: "'aa'", op: "==", right: "'aa'", result: "True", verdict: "match" },
          ],
        },
        {
          title: "k = 7: 'c' = 'c' → palindrome!",
          body:
            "The last pair is `s[2] = s[4] = 'c'`, and the center `s[3] = 'e'` matches itself. Every pair matched, so `\"aacecaa\"` **is** a palindrome and the while loop exits with `k = 7`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "out" },
              window: { from: 0, to: 6 },
              connectors: [{ from: 2, to: 4, label: "c = c", tone: "mint" }],
            },
            { kind: "calc", left: "'aacecaa'", op: "==", right: "'aacecaa'", result: "True", verdict: "match", verdictText: "k = 7 is the longest palindromic prefix" },
          ],
        },
        {
          title: "Mirror the tail: 'a' + s",
          body:
            "The tail is `s[7:] = \"a\"`; reversed it is `\"a\"`, prepended it gives `\"a\" + \"aacecaaa\" = \"aaacecaaa\"`.\n\nChecking each prefix against its reverse costs O(k) per k, so the whole scan is O(n²) - the next approach computes the same comparisons incrementally.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 0: "found" },
              caption: "the prepended 'a' plus the original string",
            },
            { kind: "answer", label: "return", value: '"aaacecaaa"', sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-hash",
      name: "Rolling hash",
      tagline: "Hash the prefix and its reverse in O(1) per character - equal hashes (almost) mean a palindrome.",
      time: "O(n) average",
      space: "O(1)",
      pseudocode: [
        "base, mod = 26, 10**9 + 7",
        "left = right = 0",
        "power, best = 1, 0",
        "for i, ch in enumerate(s):",
        "    v = ord(ch) - 96",
        "    left = (left * base + v) % mod",
        "    right = (v * power + right) % mod",
        "    power = power * base % mod",
        "    if left == right: best = i + 1",
        "return s[best:][::-1] + s",
      ],
      code: `def shortest_palindrome(s):
    base, mod = 26, 10**9 + 7
    left = right = 0
    power, best = 1, 0
    for i, ch in enumerate(s):
        v = ord(ch) - 96
        left = (left * base + v) % mod
        right = (v * power + right) % mod
        power = power * base % mod
        if left == right:
            best = i + 1
    return s[best:][::-1] + s`,
      steps: [
        {
          title: "Two hashes grow together",
          body:
            "Treat a string as a base-26 number (`a = 1, …, z = 26`). For each prefix `s[:k]` keep two hashes: `left` appends the new character at the right end, while `right` prepends it - so `right` is the hash of the **reversed** prefix.\n\nIf `left == right`, the prefix reads the same backwards and is (almost surely) a palindrome. `best` remembers the longest such `k`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
                { name: "power", value: "1 = 26^0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: left = 1, right = 1",
          body:
            "`v = ord('a') - 96 = 1`. Append: `left = 0 × 26 + 1 = 1`. Prepend: `right = 1 × 1 + 0 = 1` (`power = 26^0 = 1`).\n\nEqual → `\"a\"` is a palindrome → `best = 1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "left (append)", left: "0 × 26", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "right (prepend)", left: "1 × 1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1: 27 = 27 → best = 2",
          body:
            "`power` is now 26. `left = 1 × 26 + 1 = 27` and `right = 1 × 26 + 1 = 27` - the prefix `\"aa\"` is a palindrome, so `best = 2`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "left", left: "1 × 26", op: "+", right: "1", result: "27" },
            { kind: "calc", label: "right", left: "1 × 26", op: "+", right: "1", result: "27" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2: 705 ≠ 2055",
          body:
            "`power = 26² = 676`. `left = 27 × 26 + 3 = 705`, but `right = 3 × 676 + 27 = 2055`.\n\nDifferent → `\"aac\"` is not a palindrome → `best` stays 2.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 2: "active", 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "left", left: "27 × 26", op: "+", right: "3", result: "705" },
            { kind: "calc", label: "right", left: "3 × 676", op: "+", right: "27", result: "2055" },
            { kind: "vars", items: [{ name: "705 vs 2055", value: "differ", state: "muted" }, { name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 3, 4, 5: still no match",
          body:
            "Each new character updates both hashes in O(1), and none of these prefixes is a palindrome - `best` stays 2.\n\nOnly `\"aacecaa\"` will line up again.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "left vs right",
              entries: [
                { key: "i = 3", value: "18335 ≠ 89935", state: "muted" },
                { key: "i = 4", value: "476713 ≠ 1460863", state: "muted" },
                { key: "i = 5", value: "12394539 ≠ 13342239", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 6: 322258015 = 322258015 → best = 7",
          body:
            "`power = 26⁶ = 308915776`. Append: `left = 12394539 × 26 + 1 = 322258015`. Prepend: `right = 1 × 308915776 + 13342239 = 322258015`.\n\nEqual again - and this time it is the prefix `\"aacecaa\"`, so `best = 7`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              window: { from: 0, to: 6 },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", label: "left", left: "12394539 × 26", op: "+", right: "1", result: "322258015" },
            { kind: "calc", label: "right", left: "1 × 308915776", op: "+", right: "13342239", result: "322258015" },
            { kind: "vars", items: [{ name: "best", value: "7", state: "found" }] },
          ],
        },
        {
          title: "i = 7: the full string fails",
          body:
            "The last character extends the prefix to the whole string, but `\"aacecaaa\"` is not a palindrome (`s[2] = 'c'` against `s[5] = 'a'`), so the hashes differ too and `best` stays 7.\n\nEqual hashes are not a proof anyway - a collision would be possible, so real code re-checks the characters when it matters.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 2: "compare", 5: "compare" },
              connectors: [{ from: 2, to: 5, label: "c ≠ a", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "best", value: "7" }] },
          ],
        },
        {
          title: "Mirror the tail: 'a' + s",
          body:
            "`best = 7`, so the tail is `s[7:] = \"a\"`. Reverse it, prepend it: `\"a\" + \"aacecaaa\" = \"aaacecaaa\"`.\n\nOne pass with O(1) hash updates: O(n) average time, O(1) extra space.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "a", "c", "e", "c", "a", "a", "a"],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: '"aaacecaaa"', sub: "O(n) average time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "kmp-prefix",
      name: "KMP prefix function",
      tagline: "Run KMP on s + '#' + reverse(s): the last prefix value is the longest palindromic prefix.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "rev = s[::-1]",
        "pattern = s + '#' + rev",
        "prefix = [0] * len(pattern)",
        "j = 0",
        "for i in range(1, len(pattern)):",
        "    while j > 0 and pattern[i] != pattern[j]:",
        "        j = prefix[j - 1]",
        "    if pattern[i] == pattern[j]:",
        "        j += 1",
        "    prefix[i] = j",
        "return rev[:len(s) - prefix[-1]] + s",
      ],
      code: `def shortest_palindrome(s):
    rev = s[::-1]
    pattern = s + '#' + rev
    prefix = [0] * len(pattern)
    j = 0
    for i in range(1, len(pattern)):
        while j > 0 and pattern[i] != pattern[j]:
            j = prefix[j - 1]
        if pattern[i] == pattern[j]:
            j += 1
        prefix[i] = j
    return rev[:len(s) - prefix[-1]] + s`,
      steps: [
        {
          title: 'pattern = "aacecaaa#aaacecaa"',
          body:
            "`prefix[i]` is the length of the longest proper prefix of `pattern[:i+1]` that is also its suffix. At the very end it answers: how much of `s`'s front repeats at the pattern's back?\n\nWith the separator `#`, a matching prefix must end before it and a matching suffix must start after it - the suffix is `reverse(s[:k])`. So `s[:k] == reverse(s[:k])`: exactly a palindromic prefix. The `#` prevents a match from crossing the middle.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a", "#", "a", "a", "a", "c", "e", "c", "a", "a"],
              states: { 8: "active" },
              caption: "s (0..7) · separator (8) · reverse(s) (9..16)",
            },
            { kind: "vars", items: [{ name: "j", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 'a' = 'a' → j = 1",
          body:
            "Compare `pattern[1]` with `pattern[j] = pattern[0]`: a match, so `j` grows to 1 and `prefix[1] = 1`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a", "#", "a", "a", "a", "c", "e", "c", "a", "a"],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "a = a", tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'a'", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "j", value: "1", state: "found" }, { name: "prefix[1]", value: "1" }] },
          ],
        },
        {
          title: "i = 2: 'c' ≠ 'a' → fall back to 0",
          body:
            "`pattern[2] = 'c'` against `pattern[1] = 'a'` - mismatch. Because `j = 1 > 0`, the while loop falls back to `j = prefix[0] = 0` instead of restarting from scratch.\n\nCompare again: 'c' vs 'a' still differs, so `prefix[2] = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a", "#", "a", "a", "a", "c", "e", "c", "a", "a"],
              states: { 0: "visited", 1: "compare", 2: "active" },
            },
            { kind: "calc", left: "'c'", op: "≠", right: "'a'", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "j before", value: "1" },
                { name: "j = prefix[j − 1]", value: "prefix[0] = 0", state: "new" },
                { name: "prefix[2]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 7: fall back 2 → 1, then match",
          body:
            "After `i = 6` we have `j = 2` (prefix `\"aa\"`). `pattern[7] = 'a'` versus `pattern[2] = 'c'`: mismatch, so `j = prefix[1] = 1`.\n\nNow `'a'` vs `pattern[1] = 'a'` matches: `j = 2` again, `prefix[7] = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a", "#", "a", "a", "a", "c", "e", "c", "a", "a"],
              states: { 1: "compare", 2: "visited", 7: "active" },
              connectors: [{ from: 1, to: 7, label: "a = a after fallback", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "j before", value: "2" },
                { name: "prefix[1]", value: "1", state: "new" },
                { name: "prefix[7]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 8: '#' resets everything",
          body:
            "The separator appears nowhere else, so no prefix can span it. `j = 2` falls to `prefix[1] = 1`, then to `prefix[0] = 0`, and `'#'` matches nothing: `prefix[8] = 0`.\n\nFrom here the scan starts fresh - and the remaining characters are `reverse(s)`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a", "#", "a", "a", "a", "c", "e", "c", "a", "a"],
              states: { 0: "visited", 1: "visited", 8: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "2 → 1 → 0", state: "muted" },
                { name: "prefix[8]", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 9..11: j climbs back to 2",
          body:
            "Reading `rev` from the start: `'a'` matches `pattern[0]`, `'a'` matches `pattern[1]` → `j = 2`. At `i = 11` another 'a' meets `pattern[2] = 'c'`, falls back to 1 and matches → `j = 2`.\n\nSo `prefix[9..11] = 1, 2, 2` - the prefix `\"aa\"` is being re-matched from the right side.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a", "#", "a", "a", "a", "c", "e", "c", "a", "a"],
              states: { 0: "found", 1: "found", 9: "visited", 10: "visited", 11: "active" },
              window: { from: 9, to: 11 },
            },
            {
              kind: "vars",
              items: [
                { name: "prefix[9]", value: "1" },
                { name: "prefix[10]", value: "2" },
                { name: "prefix[11]", value: "2" },
                { name: "j", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 12..16: j grows 3 → 7",
          body:
            "The rest of `rev` is `\"cecaa\"`, which mirrors `s[2..6] = \"cecaa\"` exactly: `c` matches `pattern[2]`, then `e`, `c`, `a`, `a` each extend the match by one.\n\nAt the last index `j = 7`: the longest prefix of `s` that is also a suffix of `pattern` has length 7.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pattern",
              chars: true,
              values: ["a", "a", "c", "e", "c", "a", "a", "a", "#", "a", "a", "a", "c", "e", "c", "a", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 12: "visited", 16: "active" },
              window: { from: 0, to: 6 },
              connectors: [{ from: 12, to: 2, label: "c = c", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "j at i = 12..16", value: "3, 4, 5, 6, 7", state: "found" },
                { name: "prefix[16]", value: "7" },
              ],
            },
          ],
        },
        {
          title: "prefix[-1] = 7 → return 'aaacecaaa'",
          body:
            "`rev[:len(s) - prefix[-1]] = rev[:8 - 7] = rev[:1] = \"a\"`, and `\"a\" + s = \"aaacecaaa\"`.\n\nThe prefix function never re-reads a character (each fallback strictly decreases `j`, which only grows by 1 per index), so the whole algorithm is O(n) time and O(n) space.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "bars",
              label: "prefix values",
              values: [0, 1, 0, 0, 0, 1, 2, 2, 0, 1, 2, 2, 3, 4, 5, 6, 7],
              states: { 16: "found" },
              pointers: [{ name: "prefix[-1]", index: 16 }],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix[-1]", value: "7", state: "found" },
                { name: "prepend rev[:8 − 7]", value: "rev[:1] = 'a'" },
                { name: "return", value: "'a' + 'aacecaaa'" },
              ],
            },
            { kind: "answer", label: "return", value: '"aaacecaaa"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
