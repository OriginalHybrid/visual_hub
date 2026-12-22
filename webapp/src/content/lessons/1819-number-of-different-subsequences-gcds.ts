import type { Lesson } from "../../lib/types";

export const numberOfDifferentSubsequencesGCDs: Lesson = {
  question: 1819,
  statement:
    "A subsequence of `nums` is any non-empty sequence obtained by deleting some elements without changing the order. Given an array `nums` of positive integers, return the number of distinct GCD values over all non-empty subsequences of `nums`.",
  example: {
    input: "nums = [6,10,3]",
    output: "5",
    explanation:
      "The distinct GCDs are {1, 2, 3, 6, 10}: gcd(6,10) = 2, gcd(6,3) = 3, gcd(10,3) = 1, and the single elements give 6, 10, 3.",
  },
  tags: ["Array", "Math", "Number Theory", "Counting"],
  approaches: [
    {
      id: "bitmask-brute-force",
      name: "Bitmask brute force",
      tagline: "Enumerate every non-empty subsequence with a bitmask and collect its GCD in a set.",
      time: "O(2ⁿ · n)",
      space: "O(max(nums))",
      pseudocode: [
        "n = len(nums)",
        "seen = set()",
        "for mask in range(1, 1 << n):",
        "    g = 0",
        "    for i in range(n):",
        "        if mask >> i & 1: g = gcd(g, nums[i])",
        "    seen.add(g)",
        "return len(seen)",
      ],
      code: `from math import gcd

def count_gcds(nums):
    n = len(nums)
    seen = set()
    for mask in range(1, 1 << n):
        g = 0
        for i in range(n):
            if mask >> i & 1:
                g = gcd(g, nums[i])
        seen.add(g)
    return len(seen)`,
      steps: [
        {
          title: "2³ − 1 = 7 subsequences",
          body:
            "A subsequence is just a subset of indices in order - and the GCD does not care about order. So a bitmask over `[6, 10, 3]` visits every subsequence exactly once.\n\nBit `i` set means `nums[i]` is kept. With `n = 3` there are `2³ − 1 = 7` non-empty masks.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [6, 10, 3] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "masks", value: "1 .. 7" },
              ],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no GCDs yet" },
          ],
        },
        {
          title: "mask 001 · keep 6",
          body:
            "Only bit 0 is set, so the subsequence is `[6]`. Starting from `g = 0`, `gcd(0, 6) = 6`.\n\n6 joins the set of distinct GCDs.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 10, 3],
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "mask", value: "001" }, { name: "g", value: "gcd(0, 6) = 6" }] },
            { kind: "hash", label: "seen", entries: [{ key: "6", value: "mask 001", state: "new" }] },
          ],
        },
        {
          title: "mask 010 · keep 10",
          body:
            "Now only bit 1 is set: `[10]`, so `g = gcd(0, 10) = 10`.\n\nA second distinct value is stored.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 10, 3],
              states: { 0: "muted", 1: "active", 2: "muted" },
            },
            { kind: "vars", items: [{ name: "mask", value: "010" }, { name: "g", value: "gcd(0, 10) = 10" }] },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "6", value: "mask 001" },
                { key: "10", value: "mask 010", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 011 · keep 6 and 10",
          body:
            "Both bits 0 and 1 are set. First `g = gcd(0, 6) = 6`, then `g = gcd(6, 10) = 2`.\n\n2 is new, so it is added to the set.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 10, 3],
              states: { 0: "active", 1: "active", 2: "muted" },
            },
            { kind: "calc", label: "gcd of the kept values", left: "6", op: "gcd", right: "10", result: "2" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "6", value: "mask 001" },
                { key: "10", value: "mask 010" },
                { key: "2", value: "mask 011", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 100 · keep 3",
          body:
            "Only bit 2 is set: `[3]`, so `g = 3` enters the set.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 10, 3],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            { kind: "vars", items: [{ name: "mask", value: "100" }, { name: "g", value: "gcd(0, 3) = 3" }] },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "6", value: "mask 001" },
                { key: "10", value: "mask 010" },
                { key: "2", value: "mask 011" },
                { key: "3", value: "mask 100", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 101 · keep 6 and 3",
          body:
            "`g = gcd(0, 6) = 6`, then `g = gcd(6, 3) = 3`.\n\n3 is already in the set - a duplicate changes nothing.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 10, 3],
              states: { 0: "active", 1: "muted", 2: "active" },
            },
            { kind: "calc", label: "gcd of the kept values", left: "6", op: "gcd", right: "3", result: "3" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "6", value: "mask 001" },
                { key: "10", value: "mask 010" },
                { key: "2", value: "mask 011" },
                { key: "3", value: "mask 100", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 110 · keep 10 and 3",
          body:
            "`g = gcd(0, 10) = 10`, then `g = gcd(10, 3) = 1`.\n\n1 is new - coprime numbers always produce it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 10, 3],
              states: { 0: "muted", 1: "active", 2: "active" },
            },
            { kind: "calc", label: "gcd of the kept values", left: "10", op: "gcd", right: "3", result: "1" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "6", value: "mask 001" },
                { key: "10", value: "mask 010" },
                { key: "2", value: "mask 011" },
                { key: "3", value: "mask 100" },
                { key: "1", value: "mask 110", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 111 · all three",
          body:
            "The full array: `gcd(6, 10) = 2`, then `gcd(2, 3) = 1`.\n\n1 was already recorded, so the set does not grow.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 10, 3],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            { kind: "calc", label: "gcd of the kept values", left: "2", op: "gcd", right: "3", result: "1" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "6", value: "mask 001" },
                { key: "10", value: "mask 010" },
                { key: "2", value: "mask 011" },
                { key: "3", value: "mask 100" },
                { key: "1", value: "mask 110", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: 5 distinct GCDs",
          body:
            "All 7 masks are done and the set holds `{1, 2, 3, 6, 10}`.\n\nCounting them gives 5 - correct, but exponential. With n = 20 there would already be over a million masks.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "mask 110", state: "found" },
                { key: "2", value: "mask 011", state: "found" },
                { key: "3", value: "mask 100", state: "found" },
                { key: "6", value: "mask 001", state: "found" },
                { key: "10", value: "mask 010", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "len({1, 2, 3, 6, 10})" },
          ],
        },
      ],
    },
    {
      id: "incremental-set",
      name: "Incremental GCD set",
      tagline: "Grow the set of reachable GCDs one number at a time: each x combines with every GCD already reachable.",
      time: "O(n · m)",
      space: "O(m)",
      pseudocode: [
        "cur = set()",
        "for x in nums:",
        "    new = {x}",
        "    for g in cur:",
        "        new.add(gcd(x, g))",
        "    cur = cur | new",
        "return len(cur)",
      ],
      code: `from math import gcd

def count_gcds(nums):
    cur = set()
    for x in nums:
        new = {x}
        for g in cur:
            new.add(gcd(x, g))
        cur = cur | new
    return len(cur)`,
      steps: [
        {
          title: "Nothing reachable yet",
          body:
            "`cur` holds every GCD reachable using the numbers seen so far. It starts empty - no numbers processed.\n\nWe will process 6, then 10, then 3.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "nums", values: [6, 10, 3] },
            { kind: "hash", label: "cur", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "x = 6 · new = {6}",
          body:
            "Subsequences ending at 6 can be just `[6]` - and there are no earlier GCDs to extend, so `new = {6}`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 10, 3],
              states: { 0: "active" },
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "cur", entries: [], emptyHint: "empty" },
            { kind: "hash", label: "new", entries: [{ key: "6", value: "just x", state: "new" }] },
          ],
        },
        {
          title: "cur = {6}",
          body:
            "Merge `new` into `cur`. After 6, the only reachable GCD is 6.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "hash", label: "cur", entries: [{ key: "6", value: "reachable" }] }],
        },
        {
          title: "x = 10 · gcd(10, 6) = 2",
          body:
            "`new` starts as `{10}`. Then every old GCD `g` is extended: `gcd(10, 6) = 2`.\n\nThat 2 is the GCD of the subsequence `[6, 10]` - reachable without ever enumerating it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 10, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "x", index: 1 }],
            },
            { kind: "calc", label: "extend g = 6 with x = 10", left: "10", op: "gcd", right: "6", result: "2" },
            { kind: "hash", label: "new", entries: [{ key: "10", value: "just x" }, { key: "2", value: "gcd(10, 6)", state: "new" }] },
          ],
        },
        {
          title: "cur = {6, 10, 2}",
          body:
            "Now `cur` describes every GCD reachable from `[6, 10]`: the singles 6 and 10, plus their pair GCD 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "cur",
              entries: [
                { key: "6", value: "reachable" },
                { key: "10", value: "reachable" },
                { key: "2", value: "reachable" },
              ],
            },
          ],
        },
        {
          title: "x = 3 · three new GCDs",
          body:
            "`new` starts as `{3}` and combines with every value in `cur`: `gcd(3, 6) = 3`, `gcd(3, 10) = 1`, `gcd(3, 2) = 1`.\n\nSo `new = {1, 3}` - both are already reachable.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [6, 10, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "x", index: 2 }],
            },
            { kind: "calc", label: "with g = 6", left: "3", op: "gcd", right: "6", result: "3" },
            { kind: "calc", label: "with g = 10 (and g = 2)", left: "3", op: "gcd", right: "10", result: "1" },
          ],
        },
        {
          title: "cur = {1, 2, 3, 6, 10}",
          body:
            "The final merge adds 1 and 3. The set now holds exactly the 5 distinct subsequence GCDs.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "cur",
              entries: [
                { key: "1", value: "reachable", state: "new" },
                { key: "2", value: "reachable" },
                { key: "3", value: "reachable", state: "new" },
                { key: "6", value: "reachable" },
                { key: "10", value: "reachable" },
              ],
            },
          ],
        },
        {
          title: "Answer: 5",
          body:
            "`len(cur) = 5`. The set of reachable GCDs never has more than `max(nums)` members, so this is polynomial - a big improvement over 2ⁿ masks.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "size of {1, 2, 3, 6, 10}" }],
        },
      ],
    },
    {
      id: "gcd-over-multiples",
      name: "GCD over multiples",
      tagline: "d is reachable exactly when the GCD of all present multiples of d equals d.",
      time: "O(m log m + n)",
      space: "O(m)",
      pseudocode: [
        "m = max(nums)",
        "present = set(nums)",
        "count = 0",
        "for d in range(1, m + 1):",
        "    g = 0",
        "    for x in range(d, m + 1, d):",
        "        if x in present:",
        "            g = gcd(g, x)",
        "            if g == d:",
        "                count += 1",
        "                break",
        "return count",
      ],
      code: `from math import gcd

def count_gcds(nums):
    m = max(nums)
    present = set(nums)
    count = 0
    for d in range(1, m + 1):
        g = 0
        for x in range(d, m + 1, d):
            if x in present:
                g = gcd(g, x)
                if g == d:
                    count += 1
                    break
    return count`,
      steps: [
        {
          title: "Only values that exist matter",
          body:
            "Instead of building subsequences, test each possible GCD `d` from 1 to `max(nums)`.\n\nThe key fact: `d` is achievable **if and only if** the GCD of *all* present multiples of `d` equals `d`. Here `present = {3, 6, 10}` and `m = 10`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "3", value: "in nums" },
                { key: "6", value: "in nums" },
                { key: "10", value: "in nums" },
              ],
            },
            { kind: "vars", items: [{ name: "m", value: "10" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "d = 1 · first multiple is 3",
          body:
            "Scan the multiples of 1: 1, 2, 3, ... The first one that exists is 3, so `g = gcd(0, 3) = 3`.\n\n`g` always stays a multiple of `d`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "1" }, { name: "g", value: "3" }] },
            { kind: "calc", label: "g = gcd(g, x)", left: "0", op: "gcd", right: "3", result: "3" },
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "3", value: "in nums", state: "active" },
                { key: "6", value: "in nums" },
                { key: "10", value: "in nums" },
              ],
            },
          ],
        },
        {
          title: "d = 1 · 6 and 10 join",
          body:
            "Next present multiples: `gcd(3, 6) = 3`, then `gcd(3, 10) = 1`.\n\nWe stop as soon as `g` reaches `d` - it can never go below `d`, so reaching it is final.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "1" }, { name: "g", value: "1" }] },
            { kind: "calc", label: "with x = 6", left: "3", op: "gcd", right: "6", result: "3" },
            { kind: "calc", label: "with x = 10", left: "3", op: "gcd", right: "10", result: "1" },
          ],
        },
        {
          title: "d = 1 · g == d → count = 1",
          body:
            "`g = 1` equals `d = 1`, so 1 is a real subsequence GCD (the whole array [6, 10, 3] has it).\n\nCount it and break out of the multiple scan.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "g", value: "1", state: "found" },
                { name: "count", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "d = 2 · multiples 6 and 10",
          body:
            "Multiples of 2 that exist: 6 first, so `g = gcd(0, 6) = 6`.\n\nThen `gcd(6, 10) = 2` - and 2 is exactly `d`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "2" }, { name: "g", value: "6 → 2" }] },
            { kind: "calc", label: "with x = 6", left: "0", op: "gcd", right: "6", result: "6" },
            { kind: "calc", label: "with x = 10", left: "6", op: "gcd", right: "10", result: "2" },
          ],
        },
        {
          title: "d = 2 reached → count = 2",
          body:
            "`g == d`, so the subsequence [6, 10] proves 2 is achievable.\n\nIncrement and break: count is now 2.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "g", value: "2", state: "found" },
                { name: "count", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "d = 3 · 3 itself works",
          body:
            "The first present multiple of 3 is 3, so `g = 3` equals `d` immediately.\n\n[3] is a subsequence - count becomes 3.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "g = gcd(g, x)", left: "0", op: "gcd", right: "3", result: "3", verdict: "match", verdictText: "g = d → count 3" },
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "3", value: "in nums", state: "found" },
                { key: "6", value: "in nums" },
                { key: "10", value: "in nums" },
              ],
            },
          ],
        },
        {
          title: "d = 4 · no multiple exists",
          body:
            "The multiples of 4 are 4 and 8 - neither is in `present`, so the `if` never fires and `g` stays 0.\n\n0 ≠ 4, so 4 is not counted.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "multiples of 4", values: [4, 8], states: { 0: "out", 1: "out" } },
            { kind: "vars", items: [{ name: "d", value: "4" }, { name: "g", value: "0" }, { name: "count", value: "3" }] },
          ],
        },
        {
          title: "d = 5 · only 10 → g = 10 ≠ 5",
          body:
            "5 is not present, but 10 is, so `g = gcd(0, 10) = 10`.\n\n10 is a multiple of 5 but not equal to it - 5 is not achievable, since no subsequence of multiples of 5 has GCD exactly 5.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "multiples of 5", values: [5, 10], states: { 0: "out", 1: "active" } },
            { kind: "calc", label: "g = gcd(g, x)", left: "0", op: "gcd", right: "10", result: "10", verdictText: "10 ≠ d = 5 → skip" },
          ],
        },
        {
          title: "d = 6 · g = 6 → count = 4",
          body:
            "Multiples of 6 that exist: only 6, so `g = 6 = d`.\n\nCount becomes 4.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "g = gcd(g, x)", left: "0", op: "gcd", right: "6", result: "6", verdict: "match", verdictText: "g = d → count 4" },
            { kind: "vars", items: [{ name: "d", value: "6" }, { name: "count", value: "4", state: "new" }] },
          ],
        },
        {
          title: "d = 10 · g = 10 → count = 5",
          body:
            "d = 7, 8, 9 have no present multiple either, so they are skipped the same way as 4.\n\nFor d = 10 the only multiple is 10 itself: `g = 10 = d`, count becomes 5.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "g = gcd(g, x)", left: "0", op: "gcd", right: "10", result: "10", verdict: "match", verdictText: "g = d → count 5" },
            { kind: "vars", items: [{ name: "d", value: "10" }, { name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Answer: 5",
          body:
            "The counted values are 1, 2, 3, 6 and 10 - exactly the distinct subsequence GCDs.\n\nFor each `d` we touch `m/d` multiples, so the total work is `m·(1 + 1/2 + 1/3 + ...) = O(m log m)`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "counted d",
              entries: [
                { key: "1", value: "gcd of all = 1", state: "found" },
                { key: "2", value: "gcd of all = 2", state: "found" },
                { key: "3", value: "gcd of all = 3", state: "found" },
                { key: "6", value: "gcd of all = 6", state: "found" },
                { key: "10", value: "gcd of all = 10", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "O(m log m) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};
