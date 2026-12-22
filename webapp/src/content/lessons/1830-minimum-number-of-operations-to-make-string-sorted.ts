import type { Lesson } from "../../lib/types";

export const minOperationsToMakeStringSorted: Lesson = {
  question: 1830,
  statement:
    "Given a string `s`, repeat this operation until it is sorted: find the largest `i` with `s[i] < s[i-1]`; find the largest `j ≥ i` such that every `s[k]` with `k` in `[i, j]` is `< s[i-1]`; swap `s[i-1]` and `s[j]`; reverse the suffix starting at `i`. Return the number of operations modulo `10⁹ + 7`.",
  example: {
    input: 's = "cba"',
    output: "5",
    explanation: "cba → cab → bca → bac → acb → abc takes five previous-permutation steps.",
  },
  tags: ["Math", "String", "Combinatorics", "Counting"],
  approaches: [
    {
      id: "simulate-operations",
      name: "Simulate the operation",
      tagline: "Follow the four steps literally and count how many times they run.",
      time: "O(ops · n)",
      space: "O(n)",
      pseudocode: [
        "chars = list(s); ops = 0",
        "while True:",
        "    i = largest index with chars[i] < chars[i - 1]",
        "    if no such i: return ops",
        "    j = largest index >= i with chars[i..j] all < chars[i - 1]",
        "    swap chars[i - 1] and chars[j]",
        "    reverse chars[i:]",
        "    ops += 1",
      ],
      code: `def make_string_sorted(s):
    MOD = 10**9 + 7
    chars = list(s)
    ops = 0
    while True:
        i = -1
        for p in range(len(chars) - 1, 0, -1):
            if chars[p] < chars[p - 1]:
                i = p
                break
        if i == -1:
            return ops % MOD
        j = i
        while j + 1 < len(chars) and chars[j + 1] < chars[i - 1]:
            j += 1
        chars[i - 1], chars[j] = chars[j], chars[i - 1]
        chars[i:] = reversed(chars[i:])
        ops += 1`,
      steps: [
        {
          title: "One operation = one prev-permutation step",
          body:
            "Those four steps are exactly the textbook *previous permutation* algorithm: rightmost descent, swap with the largest smaller letter, reverse the suffix. Each run walks the string one step down the lexicographic order.\n\nSo we can simply run it until sorted and count. Start: `cba`, `ops = 0`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", values: ["c", "b", "a"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "ops", value: "0" },
                { name: "MOD", value: "10⁹ + 7" },
              ],
            },
          ],
        },
        {
          title: "Find i: the rightmost descent",
          body:
            "Scan from the right for the first place where `s[i] < s[i-1]`: at `i = 2`, `a < b`. Everything right of `i` is non-decreasing, which is what makes the next steps work.\n\n(`i = 1` is also a descent - `b < c` - but we want the largest.)",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["c", "b", "a"],
              chars: true,
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "i", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Find j: last letter below s[1] = b",
          body:
            "Walk right from `i` while letters stay below `s[i-1] = b`: `s[2] = a < b`, and there is no index 3. So `j = 2`.\n\n`j` is where `b` will land - the largest letter smaller than `b` in that run.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["c", "b", "a"],
              chars: true,
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "a < b", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "j", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Swap s[1] and s[2]",
          body:
            "`b` and `a` trade places: `cba → cab`.\n\nThe prefix `c` is untouched - it is already larger than everything that follows.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["c", "a", "b"],
              chars: true,
              states: { 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Reverse the suffix at 2 → cab, ops = 1",
          body:
            "The suffix from `i = 2` is a single letter, so reversing does nothing. The string is `cab` and one operation is done.\n\nAfter the reverse the suffix is sorted descending - exactly what the next operation needs.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["c", "a", "b"],
              chars: true,
              window: { from: 2, to: 2 },
            },
            { kind: "vars", items: [{ name: "ops", value: "1", state: "found" }] },
          ],
        },
        {
          title: "cab → bca, ops = 2",
          body:
            "Rightmost descent: `i = 1` (`a < c`). Below `c` the run from 1 is `a, b`, so `j = 2`. Swap `c` and `b`: `bac`; then reverse the suffix `ac` → `ca`: `bca`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "c", "a"],
              chars: true,
              states: { 0: "found", 1: "visited", 2: "found" },
            },
            { kind: "vars", items: [{ name: "ops", value: "2", state: "found" }] },
          ],
        },
        {
          title: "bca → bac, ops = 3",
          body:
            "Rightmost descent: `i = 2` (`a < c`), and `j = 2` as well. Swap `c` and `a`: `bac`; the suffix at 2 is a single letter, so it stays `bac`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "a", "c"],
              chars: true,
              states: { 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "ops", value: "3", state: "found" }] },
          ],
        },
        {
          title: "bac → acb, ops = 4",
          body:
            "Rightmost descent: `i = 1` (`a < b`). Only `s[1] = a` is below `b`, so `j = 1`. Swap: `abc`; then reverse the suffix `bc` → `cb`: `acb`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "c", "b"],
              chars: true,
              states: { 0: "found", 1: "visited", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "ops", value: "4", state: "found" }] },
          ],
        },
        {
          title: "acb → abc, ops = 5",
          body:
            "Rightmost descent: `i = 2` (`b < c`), `j = 2`. Swap → `abc`, reverse at 2 → `abc`.\n\nNo descent is left, so the string is sorted.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "ops", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Sorted → return 5",
          body:
            "The scan at the top finds no descent and returns `ops = 5` - the official answer for `cba`.\n\nBut each operation only steps down by one permutation: near the top of the order the count is astronomically large, so simulation is hopeless for long inputs.",
          pseudoLine: 4,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "The answer can be enormous",
            text: "A 3000-letter string has up to 3000! permutations - the operation count has thousands of digits, which is why the result is taken modulo 10⁹ + 7.",
          },
          visual: [{ kind: "answer", label: "return", value: "5", sub: "5 prev-permutation steps" }],
        },
      ],
    },
    {
      id: "rank-by-fixing-positions",
      name: "Rank by fixing positions",
      tagline: "Count permutations smaller than s: at each position, try every smaller letter and arrange the rest.",
      time: "O(n · 26²)",
      space: "O(26)",
      pseudocode: [
        "counts = frequency of every letter",
        "rank = 0",
        "for i in range(n):",
        "    L = n - i                      # slots left including i",
        "    for smaller in range(s[i]):     # a smaller letter here → a smaller string",
        "        if counts[smaller] == 0: continue",
        "        counts[smaller] -= 1",
        "        rank += (L - 1)! / prod(count!)",
        "        counts[smaller] += 1",
        "    counts[s[i]] -= 1              # the real letter leaves the pool",
        "return rank % (10**9 + 7)",
      ],
      code: `from math import factorial
def make_string_sorted(s):
    MOD = 10**9 + 7
    n = len(s)
    counts = [0] * 26
    for ch in s:
        counts[ord(ch) - 97] += 1
    rank = 0
    for i in range(n):
        c = ord(s[i]) - 97
        L = n - i
        for smaller in range(c):
            if counts[smaller] == 0:
                continue
            counts[smaller] -= 1
            ways = factorial(L - 1)
            for cnt in counts:
                ways //= factorial(cnt)
            rank += ways
            counts[smaller] += 1
        counts[c] -= 1
    return rank % MOD`,
      steps: [
        {
          title: "Count smaller permutations instead",
          body:
            "Each operation moves one step down the lexicographic order, so the number of operations is exactly the number of distinct permutations of the letters that are smaller than `s` - its *rank*.\n\nFor `cba`: counts `a:1, b:1, c:1`, and the 5 smaller permutations are `abc, acb, bac, bca, cab`.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "array", label: "s", values: ["c", "b", "a"], chars: true },
          ],
        },
        {
          title: "i = 0, L = 3: which letters beat c?",
          body:
            "At position 0 the letter is `c`. A smaller permutation has `a` or `b` here instead - both are still in the pool.\n\nFor each candidate we will count how many strings it produces in the remaining `L - 1 = 2` slots.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "b", value: "1", state: "active" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "L", value: "3" }] },
          ],
        },
        {
          title: "a or b first: 2 + 2 = 4",
          body:
            "Put `a` first: the rest is `b, c` arranged in `2! / (1!·1!) = 2` ways. Put `b` first: `a, c` also give `2! / (1!·1!) = 2` ways.\n\n`rank = 4`. Both candidates are counted; `c` was never placed.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "active" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", left: "2!", op: "÷", right: "1! · 1!", result: "2", verdictText: "for a first" },
            { kind: "calc", left: "2!", op: "÷", right: "1! · 1!", result: "2", verdictText: "for b first" },
            { kind: "vars", items: [{ name: "rank", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Now place the real letter c",
          body:
            "The candidates were only hypothetical. The actual string has `c` at position 0, so `c` leaves the pool for the next position.\n\n`L` drops to 2.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "next L", value: "2" }] },
          ],
        },
        {
          title: "i = 1: put a second → 1 arrangement",
          body:
            "Prefix `c` is fixed and the pool is `a, b`. At position 1 the real letter is `b`, and only `a` is smaller.\n\nPlacing `a` leaves `c` for the last slot: `1! / 1! = 1` permutation (`cab`). `rank = 4 + 1 = 5`.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "active" },
                { key: "b", value: "1" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
            { kind: "calc", left: "1!", op: "÷", right: "1!", result: "1" },
            { kind: "vars", items: [{ name: "rank", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Drop b, then i = 2: nothing smaller",
          body:
            "After placing `b`, the pool holds only `a`. At the last position the letter is `a` and no letter is below it, so the inner loop does nothing - the rank is complete: `5`.\n\nEqual letters are handled automatically: dividing by each `count!` removes over-counted arrangements of identical letters.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "a", value: "1", state: "muted" }],
              emptyHint: "one letter left",
            },
            { kind: "vars", items: [{ name: "rank", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "`rank % (10⁹ + 7) = 5` - matching the simulation and the official example.\n\nThis is exact and simple, but it rebuilds huge factorials for every candidate letter: O(n·26²) big-integer work.",
          pseudoLine: 11,
          codeLine: 22,
          note: {
            kind: "warn",
            title: "Big integers, repeated work",
            text: "factorial(2999) has thousands of digits, and it is recomputed over and over. The next approach reuses one running value instead.",
          },
          visual: [{ kind: "answer", label: "return", value: "5", sub: "rank of cba · O(n·26²)" }],
        },
      ],
    },
    {
      id: "incremental-rank-inverses",
      name: "Incremental rank + modular inverses",
      tagline: "One right-to-left pass: multiply the suffix permutations in, divide one letter out, add the smaller-letter share.",
      time: "O(n · 26 + n log MOD)",
      space: "O(26)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "counts = [0] * 26",
        "total = 1                       # L! / prod(count!) of the suffix",
        "rank = 0",
        "for i from n-1 down to 0:",
        "    counts[s[i]] += 1",
        "    L = n - i",
        "    total = total * L / counts[s[i]]      # one more slot, one more copy",
        "    smaller = sum(counts[:s[i]])",
        "    rank = (rank + total * smaller / L) % MOD",
        "return rank",
      ],
      code: `def make_string_sorted(s):
    MOD = 10**9 + 7
    counts = [0] * 26
    total = 1
    rank = 0
    for i in range(len(s) - 1, -1, -1):
        c = ord(s[i]) - 97
        counts[c] += 1
        L = len(s) - i
        total = total * L % MOD * pow(counts[c], MOD - 2, MOD) % MOD
        smaller = sum(counts[:c])
        rank = (rank + total * smaller % MOD * pow(L, MOD - 2, MOD)) % MOD
    return rank`,
      steps: [
        {
          title: "Walk right to left with one running total",
          body:
            "For a suffix of length `L` with letter counts `cnt`, the number of distinct arrangements is `total = L! / (cnt_a! · cnt_b! · ...)`.\n\nAt position `i`, choosing a smaller letter leaves `L - 1` slots, so this position contributes `smaller × (L-1)! / prod(cnt!) = total × smaller / L`. The `counts!` denominator is why duplicate letters are never over-counted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "total", value: "1", state: "active" },
                { name: "rank", value: "0" },
              ],
            },
            {
              kind: "calc",
              left: "total × smaller",
              op: "÷",
              right: "L",
              result: "contribution",
              verdictText: "arrangements with a smaller letter here",
            },
          ],
        },
        {
          title: "i = 2 (a): total = 1 × 1 / 1 = 1",
          body:
            "Start at the last letter. Adding `a` makes the suffix `a` with `L = 1`: `total = 1! / 1! = 1`, updated in place as `total × L / counts[a]`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "a", value: "1", state: "new" }],
            },
            { kind: "calc", left: "1 × 1", op: "÷", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "L", value: "1" },
                { name: "total", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "smaller = 0 → rank stays 0",
          body:
            "No letter below `a` is in the suffix, so the contribution is `1 × 0 / 1 = 0`.\n\nThe last letter is already the smallest possible - nothing to count.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "a", value: "1" }],
            },
            { kind: "calc", left: "1 × 0", op: "÷", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "rank", value: "0" }] },
          ],
        },
        {
          title: "i = 1 (b): total = 1 × 2 / 1 = 2",
          body:
            "Add `b`: the suffix is `a, b` with `L = 2`, so `total = 2! / (1!·1!) = 2`.\n\nThe update multiplies by the new length and divides by the new copy count of `b`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "1 × 2", op: "÷", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "L", value: "2" },
                { name: "total", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Contribution: 2 × 1 ÷ 2 = 1",
          body:
            "Only `a` is below `b`, so `smaller = 1`. The share of smaller permutations that fix this position is `total × smaller / L = 2 × 1 / 2 = 1` (`cab`).\n\n`rank = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "calc", left: "2 × 1", op: "÷", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "smaller", value: "1" },
                { name: "rank", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 0 (c): total = 2 × 3 / 1 = 6",
          body:
            "Add `c`: the whole string, `L = 3`. `total = 3! / (1!·1!·1!) = 6`, computed as `2 × 3 / 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "2 × 3", op: "÷", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "L", value: "3" },
                { name: "total", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Contribution: 6 × 2 ÷ 3 = 4 → rank 5",
          body:
            "`a` and `b` are below `c`, so `smaller = 2`: `6 × 2 / 3 = 4` more permutations. `rank = 1 + 4 = 5`.\n\nEvery permutation is counted exactly once - at the first position where it differs from `s`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", left: "6 × 2", op: "÷", right: "3", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "smaller", value: "2" },
                { name: "rank", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "The divisions are exact over the integers, but modulo `10⁹ + 7` we replace them with modular inverses: `a / b ≡ a · b^(MOD-2) (mod MOD)` by Fermat's little theorem - valid because MOD is prime and every divisor is smaller than it.\n\nOne right-to-left pass: O(n·26) for the counts plus O(log MOD) per inverse.",
          pseudoLine: 11,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why pow(x, MOD - 2, MOD) is 1/x",
            text: "Fermat: x^(MOD-1) ≡ 1, so x · x^(MOD-2) ≡ 1. Multiplying by that power is dividing by x - exact in modular arithmetic.",
          },
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n·26 + n log MOD) time, O(26) space" }],
        },
      ],
    },
  ],
};
