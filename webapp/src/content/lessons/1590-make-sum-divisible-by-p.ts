import type { Lesson } from "../../lib/types";

export const makeSumDivisibleByP: Lesson = {
  question: 1590,
  statement:
    "Given an array of positive integers `nums`, remove the smallest subarray (possibly empty) so that the sum of the remaining elements is divisible by `p`. Return the length of the smallest subarray to remove, or `-1` if it is impossible - removing the entire array is not allowed.",
  example: {
    input: "nums = [3,1,4,2], p = 6",
    output: "1",
    explanation:
      "The total is 10 and 10 % 6 = 4, so we must remove a slice whose sum is ≡ 4 (mod 6). Removing just [4] leaves 3 + 1 + 2 = 6, which is divisible by 6.",
  },
  tags: ["Array", "Hash Table", "Prefix Sum"],
  approaches: [
    {
      id: "every-subarray",
      name: "Try every subarray",
      tagline: "For each start and end, check whether removing that slice leaves a multiple of p.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = sum(nums)",
        "if total % p == 0:",
        "    return 0",
        "best = n + 1",
        "for i in range(n):",
        "    removed = 0",
        "    for j in range(i, n):",
        "        removed += nums[j]",
        "        if (total - removed) % p == 0:",
        "            best = min(best, j - i + 1)",
        "return best if best < n else -1",
      ],
      code: `def min_subarray(nums, p):
    n = len(nums)
    total = sum(nums)
    if total % p == 0:
        return 0
    best = n + 1
    for i in range(n):
        removed = 0
        for j in range(i, n):
            removed += nums[j]
            if (total - removed) % p == 0:
                best = min(best, j - i + 1)
    return best if best < n else -1`,
      steps: [
        {
          title: "Total = 10, remainder 4",
          body:
            "Removing a slice with sum `s` leaves `10 - s`. That is divisible by 6 exactly when `s ≡ 10 ≡ 4 (mod 6)`.\n\nFirst compute the total's remainder - the early `if` returns 0 only when it is already 0, which is not the case here.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "nums", values: [3, 1, 4, 2] },
            { kind: "calc", left: "10", op: "%", right: "6", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "10" },
                { name: "remainder", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "best = 5, start i = 0",
          body:
            "No valid slice yet. `best` starts at `n + 1` on purpose: removing all n elements must not count, and the final check `best < n` enforces it.\n\n`i = 0` and `removed = 0`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              pointers: [{ name: "i", index: 0 }],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "5" },
                { name: "removed", value: "0" },
              ],
            },
          ],
        },
        {
          title: "j = 0: remove [3] → 7 % 6 = 1",
          body:
            "The slice is just index 0: `removed = 3`. Compute what stays: `10 - 3 = 7`. Then `7 % 6 = 1 ≠ 0` - not divisible, so nothing happens.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "what stays", left: "10", op: "-", right: "3", result: "7" },
            { kind: "calc", left: "7", op: "%", right: "6", result: "1" },
          ],
        },
        {
          title: "j = 1: remove [3,1] → 6 % 6 = 0 ✓",
          body:
            "The slice grows to indices 0..1: `removed = 3 + 1 = 4`. What stays is `10 - 4 = 6`, and `6 % 6 = 0` - a valid removal of length 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              window: { from: 0, to: 1 },
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "what stays",
              left: "10",
              op: "-",
              right: "4",
              result: "6",
              verdict: "match",
              verdictText: "6 is divisible by 6",
            },
          ],
        },
        {
          title: "best = min(5, 2) = 2",
          body:
            "The slice length is `j - i + 1 = 1 - 0 + 1 = 2`, so `best` drops from 5 to 2.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              window: { from: 0, to: 1 },
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "best becomes 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "j = 2: remove [3,1,4] → 2 % 6 = 2",
          body:
            "`removed = 8`, so what stays is `10 - 8 = 2` and `2 % 6 = 2` - still not divisible.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "what stays", left: "10", op: "-", right: "8", result: "2" },
            { kind: "calc", left: "2", op: "%", right: "6", result: "2" },
          ],
        },
        {
          title: "j = 3: the whole array → 0",
          body:
            "`removed = 10`, what stays is 0, and `0 % 6 = 0`. It technically matches, but the slice is the entire array - length 4 is not smaller than `n = 4`, so the final check will reject it.\n\n`best` stays 2.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              window: { from: 0, to: 3 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "what stays",
              left: "10",
              op: "-",
              right: "10",
              result: "0",
              verdict: "match",
              verdictText: "but length 4 = n → rejected later",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "i = 1: nothing matches",
          body:
            "Restart `removed = 0` at `i = 1` and scan `j = 1, 2, 3`: removed = 1, 5, 7 → what stays is 9, 5, 3 → remainders 3, 5, 3. No hit, so `best` is still 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              pointers: [{ name: "i", index: 1 }],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              label: "inner loop",
              items: [
                { name: "removed", value: "1, 5, 7" },
                { name: "what stays", value: "9, 5, 3" },
                { name: "remainder", value: "3, 5, 3" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 2, j = 2: remove [4] → 6 % 6 = 0",
          body:
            "Now the slice is the single value 4: `removed = 4`, what stays is `10 - 4 = 6`, and `6 % 6 = 0`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              window: { from: 2, to: 2 },
              states: { 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "what stays",
              left: "10",
              op: "-",
              right: "4",
              result: "6",
              verdict: "match",
              verdictText: "6 is divisible by 6",
            },
          ],
        },
        {
          title: "best = min(2, 1) = 1",
          body:
            "Length `j - i + 1 = 2 - 2 + 1 = 1` beats 2, so `best` becomes 1.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "<",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "best becomes 1",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "`i = 3` gives only `[2]`: what stays is 8 and `8 % 6 = 2`, no improvement. Since `best = 1 < n`, return 1.\n\nIf no slice had worked, `best` would still be ≥ n and the function would return -1.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "array", label: "nums", values: [3, 1, 4, 2], states: { 2: "found" } },
            { kind: "answer", label: "return", value: "1", sub: "remove [4]" },
          ],
        },
      ],
    },
    {
      id: "prefix-residues",
      name: "Prefix residues + hash map",
      tagline: "A removed slice has sum ≡ total (mod p) - track the latest index of every prefix residue and keep the shortest gap.",
      time: "O(n)",
      space: "O(min(n, p))",
      pseudocode: [
        "residue = sum(nums) % p",
        "if residue == 0: return 0",
        "best = len(nums)",
        "curr = 0",
        "last = {0: -1}",
        "for i, num in enumerate(nums):",
        "    curr = (curr + num) % p",
        "    want = (curr - residue) % p",
        "    if want in last:",
        "        best = min(best, i - last[want])",
        "    last[curr] = i",
        "return best if best < len(nums) else -1",
      ],
      code: `def min_subarray(nums, p):
    residue = sum(nums) % p
    if residue == 0:
        return 0
    best = len(nums)
    curr = 0
    last = {0: -1}
    for i, num in enumerate(nums):
        curr = (curr + num) % p
        if (curr - residue) % p in last:
            best = min(best, i - last[(curr - residue) % p])
        last[curr] = i
    return best if best < len(nums) else -1`,
      steps: [
        {
          title: "The total leaves remainder 4",
          body:
            "Removing a slice with sum `s` leaves `10 - s`. We need `(10 - s) % 6 == 0`, which is the same as `s ≡ 10 ≡ 4 (mod 6)`.\n\n`residue = 10 % 6 = 4`: the removed slice must have sum congruent to 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [3, 1, 4, 2] },
            { kind: "calc", left: "10", op: "%", right: "6", result: "4" },
            { kind: "vars", items: [{ name: "residue", value: "4", state: "new" }] },
          ],
        },
        {
          title: "Seed last with the empty prefix",
          body:
            "`last[r]` remembers the most recent prefix index whose prefix sum has remainder r. Index -1 is the empty prefix, with remainder 0.\n\n`curr = 0` and `best = 4` - like the brute force, a full removal is rejected at the end.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "last", entries: [{ key: "0", value: "-1" }] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "4" },
                { name: "curr", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: curr = (0 + 3) % 6 = 3",
          body: "The running prefix remainder after including `nums[0]` is 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "want = (3 - 4) % 6 = 5 → miss",
          body:
            "A slice ending at i has sum `curr - previous prefix`. To make it ≡ 4 we need a previous prefix with remainder `(3 - 4) % 6 = 5`.\n\n`last` only holds 0, so 5 is missing - no slice ends here.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "want", left: "-1", op: "%", right: "6", result: "5" },
            { kind: "hash", label: "last", entries: [{ key: "0", value: "-1" }] },
            { kind: "vars", items: [{ name: "lookup", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "Store 3 at index 0",
          body:
            "Record the current prefix for later iterations: `last[3] = 0`. A future `want = 3` will find it.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "visited" },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "-1" },
                { key: "3", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: curr = (3 + 1) % 6 = 4",
          body: "Add the next value to the running remainder: `3 + 1 = 4`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "want = (4 - 4) % 6 = 0 → found at -1",
          body:
            "We need an earlier prefix with remainder 0 - the empty prefix at index -1 has exactly that.\n\nSo the slice from index 0 to 1 has sum ≡ 4 (mod 6), precisely the remainder we must remove.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "want", left: "0", op: "%", right: "6", result: "0" },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "-1", state: "found" },
                { key: "3", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Length 1 - (-1) = 2 → best = 2",
          body:
            "The removed slice spans `i - last[want] = 1 - (-1) = 2` elements. It beats 4, so `best = 2`.\n\nSanity check: `nums[0:2] = [3, 1]` sums to 4.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "-", right: "(-1)", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Store 4 at index 1",
          body: "`last[4] = 1` - a new remainder joins the map.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "-1" },
                { key: "3", value: "0" },
                { key: "4", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2 wins: best = 1",
          body:
            "At i = 2: `curr = (4 + 4) % 6 = 2`, `want = (2 - 4) % 6 = 4`, found at index 1. Length `2 - 1 = 1`, so `best = 1`.\n\n`[4]` alone is the winner.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 1, 4, 2],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "-", right: "1", result: "1" },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "-1" },
                { key: "3", value: "0" },
                { key: "4", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 3: no improvement",
          body:
            "At i = 3: `curr = (2 + 2) % 6 = 4`, `want = 0`, found at -1 → candidate length 4, so `best` stays 1. Then `last[4]` is overwritten with 3 - only the latest index can produce the shortest slice.\n\nFinal map: `{0: -1, 3: 0, 2: 2, 4: 3}`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "0", value: "-1" },
                { key: "3", value: "0" },
                { key: "4", value: "3", state: "new" },
                { key: "2", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "`best = 1 < len(nums) = 4`, so return 1. One pass with O(1) dictionary work per element: O(n) time, O(min(n, p)) space.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "remove [4]" }],
        },
      ],
    },
  ],
};
