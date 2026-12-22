import type { Lesson } from "../../lib/types";

export const longestDuplicateSubstring: Lesson = {
  question: 1044,
  statement:
    "Given a string `s`, return the longest substring of `s` that occurs at least twice. The occurrences may overlap. If no substring repeats, return the empty string.",
  example: {
    input: 's = "banana"',
    output: '"ana"',
    explanation:
      '"ana" occurs at indices 1 and 3 (overlapping), and no longer substring occurs twice.',
  },
  tags: ["String", "Binary Search", "Rolling Hash", "Suffix Array"],
  approaches: [
    {
      id: "every-window",
      name: "Every window, longest first",
      tagline: "Try each length from long to short and stuff every window into a set until one repeats.",
      time: "O(n³)",
      space: "O(n²)",
      pseudocode: [
        "for L from n-1 down to 1:",
        "    seen = set()",
        "    for i in 0..n-L:",
        "        piece = s[i:i+L]",
        "        if piece in seen:",
        "            return piece",
        "        seen.add(piece)",
        'return ""',
      ],
      code: `def longest_dup_substring(s):
    n = len(s)
    for L in range(n - 1, 0, -1):
        seen = set()
        for i in range(n - L + 1):
            piece = s[i:i + L]
            if piece in seen:
                return piece
            seen.add(piece)
    return ""`,
      steps: [
        {
          title: "Longest length first: L = 5",
          body:
            "The answer is the **longest** repeated substring, so try lengths from `n - 1` down to 1. The first length that repeats is the answer.\n\nFor `L = 5` there are only two windows: `banan` and `anana`. `seen` starts empty.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 4 },
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no windows stored yet" },
            {
              kind: "vars",
              items: [
                { name: "L", value: "5" },
                { name: "windows", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 'anana' in seen? → False",
          body:
            "`i = 0` adds `banan`. At `i = 1` the piece is `anana`: the lookup finds nothing, so it is added too.\n\nBoth length-5 windows are distinct - no repeat at this length.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 5 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "banan", value: "✓" },
                { key: "anana", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "anana", op: "∈", right: "seen", result: "False" },
          ],
        },
        {
          title: "L = 5 failed → try L = 4",
          body:
            "No length-5 substring repeats, so shrink to `L = 4` and reset `seen`.\n\nThe window at `i = 0` is now `bana`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "seen (L = 5, discarded)",
              entries: [
                { key: "banan", value: "✓", state: "muted" },
                { key: "anana", value: "✓", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "L", value: "4" }] },
          ],
        },
        {
          title: "L = 4: bana, anan, nana - all new",
          body:
            "Three windows, three different strings - `seen` ends up holding all of them.\n\nStill no repeat, so the length shrinks again.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 5 },
              states: { 2: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "bana", value: "✓" },
                { key: "anan", value: "✓" },
                { key: "nana", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "L = 3: reset, window is 'ban'",
          body:
            "Now `L = 3` with a fresh `seen`. The first window covers indices 0..2: `ban`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
              states: { 0: "active" },
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "reset for L = 3" },
            { kind: "vars", items: [{ name: "L", value: "3" }] },
          ],
        },
        {
          title: "i = 0: 'ban' → new",
          body: "`ban` is not in the set, so add it. Nothing repeats yet.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "ban", value: "✓", state: "new" }] },
            { kind: "calc", left: "ban", op: "∈", right: "seen", result: "False" },
          ],
        },
        {
          title: "i = 1: 'ana' → new",
          body:
            "Shift the window one step: `ana`. It is not in the set either, so add it.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
              states: { 1: "visited", 3: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "ban", value: "✓" },
                { key: "ana", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "ana", op: "∈", right: "seen", result: "False" },
          ],
        },
        {
          title: "i = 2: 'nan' → new",
          body: "`nan` is new as well. Three windows stored, still no duplicate.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 4 },
              states: { 2: "visited", 4: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "ban", value: "✓" },
                { key: "ana", value: "✓" },
                { key: "nan", value: "✓", state: "new" },
              ],
            },
            { kind: "calc", left: "nan", op: "∈", right: "seen", result: "False" },
          ],
        },
        {
          title: "i = 3: 'ana' → already seen!",
          body:
            "The window is `ana` again - and this time the lookup hits. The same substring started at index 1, so `ana` occurs twice.\n\nBecause lengths were tried from long to short, the first hit is the longest repeat.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 5 },
              states: { 1: "found", 3: "active" },
              connectors: [{ from: 1, to: 3, label: "same window", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "ban", value: "✓" },
                { key: "ana", value: "hit!", state: "found" },
                { key: "nan", value: "✓" },
              ],
            },
            { kind: "calc", left: "ana", op: "∈", right: "seen", result: "True", verdict: "match", verdictText: "duplicate found" },
          ],
        },
        {
          title: "Return 'ana'",
          body:
            "The first repeated window found while counting down is returned: `ana`.\n\nCorrect - but every length rescans the whole string and every slice copies up to `n` characters, which is why this is O(n³).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: '"ana"', sub: "indices 1 and 3 overlap" },
          ],
        },
      ],
    },
    {
      id: "binary-search-rolling-hash",
      name: "Binary search + rolling hash",
      tagline: "Repeats are monotone in length, so binary search the length and hash each window in O(1).",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "def check(L):",
        "    h = hash(s[0:L]); seen = {h}",
        "    for i in L..n-1:",
        "        h = (h * 26 + s[i] - s[i-L] * 26^L) mod M",
        "        if h in seen: return i - L + 1",
        "        seen.add(h)",
        "    return -1",
        "lo, hi = 1, n - 1",
        "while lo <= hi:",
        "    mid = (lo + hi) // 2",
        "    if check(mid) >= 0: lo = mid + 1",
        "    else: hi = mid - 1",
        "start = check(hi) if hi > 0 else -1",
        'return s[start:start + hi] if start >= 0 else ""',
      ],
      code: `def longest_dup_substring(s):
    n, M = len(s), 10**9 + 7

    def check(L):
        power, h = pow(26, L, M), 0
        for ch in s[:L]:
            h = (h * 26 + ord(ch) - 97) % M
        seen = {h}
        for i in range(L, n):
            h = (h * 26 + ord(s[i]) - 97 - (ord(s[i - L]) - 97) * power) % M
            if h in seen:
                return i - L + 1
            seen.add(h)
        return -1

    lo, hi = 1, n - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if check(mid) >= 0:
            lo = mid + 1
        else:
            hi = mid - 1
    start = check(hi) if hi > 0 else -1
    return s[start:start + hi] if start >= 0 else ""`,
      steps: [
        {
          title: "Binary search on the length",
          body:
            "If a substring of length `L` repeats, its first `L - 1` characters repeat too. So the question *does any length-L window repeat?* is True for a prefix of the lengths and False after - a monotone predicate.\n\nThat means we can binary search `L` in `[1, 5]` instead of testing every length.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              window: { from: 0, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "5" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 5) // 2 = 3",
          body:
            "Test length 3 first: does some 3-character window repeat?\n\n`check(3)` slides a window of size 3 over the string and remembers the hashes it has seen.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
            },
            { kind: "calc", left: "(1 + 5)", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "1" },
                { name: "hi", value: "5" },
                { name: "mid", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Hash the first window: ban = 689",
          body:
            "Treat the letters as digits `a = 0, b = 1, ..., z = 25` in base 26. For `ban`: `((1·26) + 0)·26 + 13 = 689`.\n\nThat value is stored in `seen`. From here every new window is hashed by updating the old value instead of re-reading all `L` characters.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "hash", label: "seen", entries: [{ key: "689", value: '"ban" @ 0', state: "new" }] },
            { kind: "vars", items: [{ name: "power = 26³", value: "17576" }] },
          ],
        },
        {
          title: "Slide to i = 3: 689·26 + 0 − 1·17576",
          body:
            "Leave `b`, enter `a` at index 3. Multiply the old hash by 26 to shift everything left, add the new digit 0, and subtract `1·26³` because `b` (value 1) leaves the window.\n\n`17914 - 17576 = 338` - the hash of `ana`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              window: { from: 1, to: 3 },
              states: { 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 0, to: 3, label: "out · in", tone: "muted" }],
            },
            { kind: "calc", left: "689·26 + 0", op: "−", right: "1·17576", result: "338" },
            { kind: "hash", label: "seen", entries: [{ key: "689", value: '"ban" @ 0' }] },
          ],
        },
        {
          title: "338 is new → add it",
          body:
            "Look 338 up in `seen`: not there. So `ana` (starting at index 1) is added as well.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "689", value: '"ban" @ 0' },
                { key: "338", value: '"ana" @ 1', state: "new" },
              ],
            },
            { kind: "calc", left: "338", op: "∈", right: "seen", result: "False" },
          ],
        },
        {
          title: "Slide to i = 4: 338·26 + 13 − 0",
          body:
            "Leave `a` (value 0), enter `n` (value 13): `338·26 + 13 - 0·17576 = 8801`.\n\nThe window covering indices 2..4 is `nan`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              window: { from: 2, to: 4 },
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", left: "338·26 + 13", op: "−", right: "0·17576", result: "8801" },
            { kind: "hash", label: "seen", entries: [{ key: "689", value: '"ban" @ 0' }, { key: "338", value: '"ana" @ 1' }] },
          ],
        },
        {
          title: "8801 is new → add it",
          body: "Not in `seen` either, so `nan` at index 2 is stored.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "689", value: '"ban" @ 0' },
                { key: "338", value: '"ana" @ 1' },
                { key: "8801", value: '"nan" @ 2', state: "new" },
              ],
            },
            { kind: "calc", left: "8801", op: "∈", right: "seen", result: "False" },
          ],
        },
        {
          title: "Slide to i = 5: 8801·26 + 0 − 13·17576",
          body:
            "Leave `n` (13), enter `a` (0): `228826 - 228488 = 338`.\n\nWe have computed this hash before - it belongs to `ana`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              window: { from: 3, to: 5 },
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", left: "8801·26 + 0", op: "−", right: "13·17576", result: "338" },
            { kind: "hash", label: "seen", entries: [{ key: "689", value: '"ban" @ 0' }, { key: "338", value: '"ana" @ 1' }, { key: "8801", value: '"nan" @ 2' }] },
          ],
        },
        {
          title: "338 repeats → check(3) succeeded",
          body:
            "338 is already in `seen`, so `check(3)` returns a start index: length 3 repeats. Move the lower bound up to 4 and keep looking for something longer.\n\nHashes can collide, but a collision only causes a wasted check - the final answer is always a real substring.",
          pseudoLine: 5,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why the hash works",
            text: "Each window's hash is updated from the previous one in O(1): multiply by the base, add the entering digit, subtract the leaving digit times 26^L. So one full check is O(n).",
          },
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "689", value: '"ban" @ 0', state: "muted" },
                { key: "338", value: '"ana" @ 1', state: "found" },
                { key: "8801", value: '"nan" @ 2' },
              ],
            },
            { kind: "calc", left: "338", op: "∈", right: "seen", result: "True", verdict: "match", verdictText: "repeat of length 3" },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "4", state: "active" },
                { name: "hi", value: "5" },
              ],
            },
          ],
        },
        {
          title: "mid = 4: every 4-window is unique",
          body:
            "`mid = (4 + 5) // 2 = 4`. The length-4 hashes are 17914 (`bana`), 8801 (`anan`) and 228826 (`nana`) - all different, so no 4-window repeats.\n\nNote 8801 also appeared for length 3 - each check uses its own `seen` set, so hashes are never compared across lengths. `check(4) = -1`, so `hi` drops to 3.",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              window: { from: 0, to: 3 },
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "hash",
              label: "seen for L = 4",
              entries: [
                { key: "17914", value: '"bana" @ 0', state: "muted" },
                { key: "8801", value: '"anan" @ 1', state: "muted" },
                { key: "228826", value: '"nana" @ 2', state: "muted" },
              ],
            },
            { kind: "calc", left: "(4 + 5)", op: "//", right: "2", result: "4" },
          ],
        },
        {
          title: "hi = 3 is the answer length",
          body:
            "The loop ends with `hi = 3` - the longest length that repeats. Running `check(3)` once more gives start 3, so the answer is `s[3:6] = 'ana'`.\n\nBinary search does `log n` checks, each O(n): O(n log n) expected time.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: '"ana"', sub: "O(n log n) expected · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "suffix-array-lcp",
      name: "Suffix array + LCP",
      tagline: "Sort all suffixes; the longest repeat is the longest common prefix of two neighbours.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sa = sorted suffix start indices",
        "rank[start] = its position in sa",
        "k = 0                          # LCP carried over",
        "for i in 0..n-1:",
        "    if rank[i] == n-1: k = 0; continue",
        "    j = sa[rank[i] + 1]        # next suffix in sorted order",
        "    while s[i+k] == s[j+k]: k += 1",
        "    if k > best: best, start = k, i",
        "    k = max(k - 1, 0)",
        "return s[start:start + best]",
      ],
      code: `def longest_dup_substring(s):
    n = len(s)
    sa = sorted(range(n), key=lambda i: s[i:])
    rank = [0] * n
    for r, i in enumerate(sa):
        rank[i] = r
    k, best, start = 0, 0, 0
    for i in range(n):
        r = rank[i]
        if r == n - 1:
            k = 0
            continue
        j = sa[r + 1]
        while i + k < n and j + k < n and s[i + k] == s[j + k]:
            k += 1
        if k > best:
            best, start = k, i
        if k:
            k -= 1
    return s[start:start + best]`,
      steps: [
        {
          title: "Sort every suffix",
          body:
            "A substring that repeats is a **prefix** shared by two suffixes - so sort all suffixes. Suffixes that start alike end up next to each other, and the shared prefix becomes visible as an LCP (longest common prefix).\n\nFor `banana` the sorted order is `a, ana, anana, banana, na, nana`. The `sa` array stores where each one starts.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "suffix → start · rank",
              entries: [
                { key: "a", value: "start 5 · rank 0" },
                { key: "ana", value: "start 3 · rank 1" },
                { key: "anana", value: "start 1 · rank 2" },
                { key: "banana", value: "start 0 · rank 3" },
                { key: "na", value: "start 4 · rank 4" },
                { key: "nana", value: "start 2 · rank 5" },
              ],
            },
            {
              kind: "array",
              label: "sa (start index per rank)",
              values: [5, 3, 1, 0, 4, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "rank r → suffix s[sa[r]:]",
            },
          ],
        },
        {
          title: "Only neighbours matter",
          body:
            "If two suffixes share a prefix of length `L`, every suffix sorted **between** them shares that prefix too. So the longest repeat is always the LCP of two adjacent suffixes - we only have to inspect neighbours.\n\n`rank[i]` tells which neighbour to compare with: `j = sa[rank[i] + 1]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "adjacent pairs to measure",
              entries: [
                { key: "a ↔ ana", value: "?", state: "muted" },
                { key: "ana ↔ anana", value: "?", state: "muted" },
                { key: "anana ↔ banana", value: "?", state: "muted" },
                { key: "banana ↔ na", value: "?", state: "muted" },
                { key: "na ↔ nana", value: "?", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'banana' vs 'na' → 0",
          body:
            "`rank[0] = 3`, so the neighbour is `sa[4] = 4`: the suffix `na`.\n\nAt `k = 0` compare `b` with `n` - mismatch, so the while loop stops immediately and the LCP is 0.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              states: { 0: "compare", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i+k]", value: "b" },
                { name: "s[j+k]", value: "n" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 'anana' vs 'banana' → 0",
          body:
            "`rank[1] = 2` → `j = sa[3] = 0`. Compare `a` with `b`: mismatch again, `k` stays 0.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i+k]", value: "a" },
                { name: "s[j+k]", value: "b" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: last in sorted order → skip",
          body:
            "`rank[2] = 5 = n - 1`, so this suffix has no neighbour to its right. Set `k = 0` and continue.\n\nIts pair (`na ↔ nana`) is measured from the other side, when `i = 4`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "rank[2]", value: "5" },
                { name: "n - 1", value: "5" },
                { name: "k", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 'ana' vs 'anana' → 3",
          body:
            "`rank[3] = 1` → `j = sa[2] = 1`. Compare from `k = 0`: `a = a`, `n = n`, `a = a` - three matches.\n\nThe next comparison would read `s[6]`, past the end, so the loop stops with `k = 3`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "suffix at 3",
              chars: true,
              values: ["a", "n", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "suffix at 1",
              chars: true,
              values: ["a", "n", "a", "n", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3", state: "new" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "best = 3 → 'ana'",
          body:
            "3 beats the previous best of 0, so record `best = 3` and `start = 3`. The repeated substring is `s[3:6] = 'ana'`.\n\nThis is the pair `ana ↔ anana` from the neighbour table.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "adjacent pairs",
              entries: [
                { key: "a ↔ ana", value: "1" },
                { key: "ana ↔ anana", value: "3", state: "found" },
                { key: "anana ↔ banana", value: "0" },
                { key: "banana ↔ na", value: "0" },
                { key: "na ↔ nana", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3", state: "new" },
                { name: "start", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Slice off one character: k = 2",
          body:
            "The next suffix starts one character later. If `ana` and `anana` matched 3 characters, then `na` and `nana` must match at least 2 - dropping the first character can only remove one match.\n\nSo Kasai decrements `k` instead of restarting at 0. This carry is what makes the whole LCP pass linear.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "k", value: "2", state: "active" },
                { name: "next i", value: "4" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 'na' vs 'nana' → 2 for free",
          body:
            "`rank[4] = 4` → `j = sa[5] = 2`. The loop starts at `k = 2` and checks `s[4+2] = s[6]` - past the end - so it adds nothing.\n\nLCP = 2 without a single new comparison. `best` stays 3.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "suffix at 4",
              chars: true,
              values: ["n", "a"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "suffix at 2",
              chars: true,
              values: ["n", "a", "n", "a"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "k", value: "2" }] },
          ],
        },
        {
          title: "i = 5: 'a' vs 'ana' → 1 for free",
          body:
            "`k` was decremented to 1. `rank[5] = 0` → `j = sa[1] = 3`. Again `s[5+1]` is past the end, so the LCP is the carried 1.\n\nNo pair ever exceeded 3.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "suffix at 5",
              chars: true,
              values: ["a"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "suffix at 3",
              chars: true,
              values: ["a", "n", "a"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "k", value: "1" }] },
          ],
        },
        {
          title: "Return 'ana'",
          body:
            "The largest LCP was 3, so the longest repeated substring is `ana` - at indices 1 and 3, overlapping.\n\nThis route never hashes, so it cannot collide; with Kasai the LCP pass is O(n) after the O(n log n) suffix sort.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "n", "a", "n", "a"],
              states: { 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [
                { name: "first", index: 1 },
                { name: "second", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "same", tone: "mint" }],
            },
            { kind: "answer", label: "return", value: '"ana"', sub: "O(n log n) time · O(n) space · exact" },
          ],
        },
      ],
    },
  ],
};
