import type { Lesson } from "../../lib/types";

export const randomPickWithBlacklist: Lesson = {
  question: 710,
  statement:
    "You are given an integer `n` and an array of **unique** integers `blacklist`. Design a class that picks a uniformly random integer from `[0, n - 1]` that is not blacklisted. `pick()` can be called many times, so it should be fast - the constructor may do heavier work.",
  example: {
    input: "n = 6, blacklist = [0, 2, 3, 5]",
    output: "pick() → 1 or 4, each with probability 1/2",
    explanation: "6 numbers minus 4 blacklisted leaves 2 valid ones - only 1 and 4 can ever be returned.",
  },
  tags: ["Hash Table", "Binary Search", "Randomized"],
  approaches: [
    {
      id: "rejection-sampling",
      name: "Rejection sampling",
      tagline: "Draw any number from 0..n-1 and simply retry whenever the draw is blacklisted.",
      time: "O(1) init · expected O(n/(n−k)) per pick",
      space: "O(k)",
      pseudocode: [
        "blocked = set(blacklist)",
        "def pick():",
        "    while True:",
        "        x = random in [0, n-1]",
        "        if x not in blocked:",
        "            return x",
      ],
      code: `import random

class Solution:
    def __init__(self, n, blacklist):
        self.n = n
        self.blocked = set(blacklist)

    def pick(self):
        while True:
            x = random.randint(0, self.n - 1)
            if x not in self.blocked:
                return x`,
      steps: [
        {
          title: "Draw from 0..5, retry if blocked",
          body:
            "`n = 6` and `blacklist = [0, 2, 3, 5]`, so `blocked = {0, 2, 3, 5}` and only 1 and 4 are valid answers.\n\nThe most literal idea: draw uniformly from 0..5 and retry whenever the draw is blacklisted.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 2: "muted", 3: "muted", 5: "muted" },
            },
            {
              kind: "hash",
              label: "blocked",
              entries: [
                { key: "0", value: "✕" },
                { key: "2", value: "✕" },
                { key: "3", value: "✕" },
                { key: "5", value: "✕" },
              ],
            },
          ],
        },
        {
          title: "Expected cost: 2 of 6 draws succeed",
          body:
            "Each draw is valid with probability `(n - k) / n = 2/6 = 1/3`, so on average it takes `1 / (1/3) = 3` draws to succeed.\n\nWith n = 1000 and 999 blacklisted numbers that would be 1000 draws on average - the weakness of retrying.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "valid numbers", left: "6", op: "−", right: "4", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "chance per draw", value: "2/6 = 1/3" },
                { name: "expected draws", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Draw #1: x = 2 → blocked",
          body:
            "`random.randint(0, 5)` returns 2 first. The set lookup then answers: 2 is in `blocked`, so the `if` fails and the loop retries.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 2: "compare", 3: "muted", 5: "muted" },
            },
            {
              kind: "hash",
              label: "blocked",
              entries: [
                { key: "0", value: "✕" },
                { key: "2", value: "hit", state: "found" },
                { key: "3", value: "✕" },
                { key: "5", value: "✕" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "x in blocked", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Draw #2: x = 0 → blocked again",
          body:
            "Second draw: 0. It is blacklisted too, so once more nothing is returned and the loop keeps going.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "compare", 2: "muted", 3: "muted", 5: "muted" },
            },
            {
              kind: "hash",
              label: "blocked",
              entries: [
                { key: "0", value: "hit", state: "found" },
                { key: "2", value: "✕" },
                { key: "3", value: "✕" },
                { key: "5", value: "✕" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "x in blocked", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Retrying stays unbiased",
          body:
            "Conditioned on a draw being valid, all valid numbers are equally likely. Formally `P(1) = (1/6) / (2/6) = 1/2`, and the same for 4.\n\nSo rejection is correct - it just wastes draws when most numbers are blacklisted.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "P(1)", value: "1/2" },
                { name: "P(4)", value: "1/2" },
                { name: "expected draws", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Draw #3: x = 4 → free → return",
          body:
            "Third draw: 4. The lookup misses - 4 is not blacklisted - so `return 4` ends the function immediately.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 2: "muted", 3: "muted", 4: "found", 5: "muted" },
            },
            {
              kind: "hash",
              label: "blocked",
              entries: [
                { key: "0", value: "✕" },
                { key: "2", value: "✕" },
                { key: "3", value: "✕" },
                { key: "4", value: "miss", state: "muted" },
                { key: "5", value: "✕" },
              ],
            },
            { kind: "answer", label: "pick()", value: "4", sub: "this run · overall 1 and 4 are ½ each" },
          ],
        },
      ],
    },
    {
      id: "whitelist",
      name: "Precompute the whitelist",
      tagline: "Collect every valid number once, then pick is a single random choice.",
      time: "O(n) init · O(1) per pick",
      space: "O(n − k)",
      pseudocode: [
        "blocked = set(blacklist)",
        "white = []",
        "for x in 0..n-1:",
        "    if x not in blocked:",
        "        white.append(x)",
        "def pick(): return random.choice(white)",
      ],
      code: `import random

class Solution:
    def __init__(self, n, blacklist):
        blocked = set(blacklist)
        self.white = []
        for x in range(n):
            if x not in blocked:
                self.white.append(x)

    def pick(self):
        return random.choice(self.white)`,
      steps: [
        {
          title: "Precompute the valid numbers",
          body:
            "Instead of retrying, scan `0..n-1` once and collect the numbers that are not blocked. `pick()` then becomes one `random.choice` on the list.\n\nThe constructor pays O(n); every pick after that is O(1).",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 2: "muted", 3: "muted", 5: "muted" },
            },
            {
              kind: "hash",
              label: "blocked",
              entries: [
                { key: "0", value: "✕" },
                { key: "2", value: "✕" },
                { key: "3", value: "✕" },
                { key: "5", value: "✕" },
              ],
            },
            { kind: "vars", items: [{ name: "white", value: "[]" }] },
          ],
        },
        {
          title: "x = 0 → blocked → skip",
          body:
            "Candidate 0: the lookup says 0 is in `blocked`, so the `if` body is skipped and nothing is appended.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "compare", 2: "muted", 3: "muted", 5: "muted" },
            },
            {
              kind: "hash",
              label: "blocked",
              entries: [
                { key: "0", value: "hit", state: "found" },
                { key: "2", value: "✕" },
                { key: "3", value: "✕" },
                { key: "5", value: "✕" },
              ],
            },
            { kind: "vars", items: [{ name: "white", value: "[]" }] },
          ],
        },
        {
          title: "x = 1 → free → append",
          body:
            "Candidate 1: the lookup misses, so `white.append(1)` runs. First valid number collected.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted", 5: "muted" },
            },
            { kind: "vars", items: [{ name: "white", value: "[1]", state: "new" }] },
          ],
        },
        {
          title: "x = 2, 3 → both blocked",
          body:
            "Two more lookups, two hits: 2 and 3 are blacklisted, so the list stays `[1]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found", 2: "compare", 3: "compare", 5: "muted" },
            },
            {
              kind: "hash",
              label: "blocked",
              entries: [
                { key: "0", value: "✕" },
                { key: "2", value: "hit", state: "found" },
                { key: "3", value: "hit", state: "found" },
                { key: "5", value: "✕" },
              ],
            },
            { kind: "vars", items: [{ name: "white", value: "[1]" }] },
          ],
        },
        {
          title: "x = 4 → free → append",
          body:
            "4 is not blocked - append it. `white = [1, 4]`, exactly `n - k = 2` entries.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted", 4: "found", 5: "muted" },
            },
            { kind: "vars", items: [{ name: "white", value: "[1, 4]", state: "active" }] },
          ],
        },
        {
          title: "x = 5 → blocked; scan done",
          body:
            "Last candidate 5 is blacklisted. The scan ends with `white = [1, 4]`.\n\nNotice the memory cost: with n = 10⁹ and one blacklisted value this would build a billion-entry list.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted", 4: "found", 5: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "white", value: "[1, 4]" },
                { name: "len(white)", value: "2 = n − k" },
              ],
            },
          ],
        },
        {
          title: "pick: choice([1, 4]) → 4",
          body:
            "`random.choice` picks one element uniformly: 1 or 4, each with probability 1/2. Suppose this call returns 4.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "white",
              values: [1, 4],
              states: { 1: "active" },
            },
            { kind: "answer", label: "pick()", value: "4", sub: "uniform over [1, 4]" },
          ],
        },
      ],
    },
    {
      id: "sort-binary-search",
      name: "Sort + binary search",
      tagline: "Draw a rank, then binary search how far the blacklist pushes it to the right.",
      time: "O(k log k) init · O(log k) per pick",
      space: "O(k)",
      pseudocode: [
        "b = sorted(blacklist)",
        "def pick():",
        "    index = random in [0, n-k-1]",
        "    left, right = 0, k-1",
        "    while left <= right:",
        "        mid = (left + right) // 2",
        "        if index+mid < b[mid]: right = mid-1",
        "        else: left = mid+1",
        "    return index+left",
      ],
      code: `import random

class Solution:
    def __init__(self, n, blacklist):
        self.n = n
        self.blacklist = sorted(blacklist)

    def pick(self):
        index = random.randint(0, self.n - len(self.blacklist) - 1)
        left, right = 0, len(self.blacklist) - 1
        while left <= right:
            mid = left + (right - left) // 2
            if index + mid < self.blacklist[mid]:
                right = mid - 1
            else:
                left = mid + 1
        return index + left`,
      steps: [
        {
          title: "Sort, draw a rank, shift by count",
          body:
            "Sort the blacklist. Draw `index` from `0..n-k-1` - the rank of the answer among valid numbers. The answer is `index` shifted right by the number of blacklisted values it passes.\n\nWith n = 6, k = 4: index ∈ {0, 1}. Suppose the draw is `index = 1`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "blacklist (sorted)",
              values: [0, 2, 3, 5],
              indexLabels: ["b[0]", "b[1]", "b[2]", "b[3]"],
            },
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 2: "muted", 3: "muted", 5: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "n − k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Iteration 1: mid = 1, candidate 2",
          body:
            "`mid = (0 + 3) // 2 = 1`, so compare `index + mid = 2` with `b[1] = 2`.\n\n`2 < 2` is false - shift 1 is not enough - so discard the left half: `left = mid + 1 = 2`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "blacklist (sorted)",
              values: [0, 2, 3, 5],
              indexLabels: ["b[0]", "b[1]", "b[2]", "b[3]"],
              states: { 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid = (left + right) // 2", left: "0 + 3", op: "//", right: "2", result: "1" },
            { kind: "calc", label: "candidate = index + mid", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "b[1]", value: "2" },
                { name: "2 < 2", value: "false", state: "muted" },
                { name: "left", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Iteration 2: mid = 2, candidate 3",
          body:
            "Now `left = 2, right = 3` → `mid = (2 + 3) // 2 = 2`. Compare `index + mid = 3` with `b[2] = 3`.\n\n`3 < 3` is false again → `left = 3`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "blacklist (sorted)",
              values: [0, 2, 3, 5],
              indexLabels: ["b[0]", "b[1]", "b[2]", "b[3]"],
              states: { 2: "compare" },
              pointers: [
                { name: "left", index: 2 },
                { name: "mid", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid = (left + right) // 2", left: "2 + 3", op: "//", right: "2", result: "2" },
            { kind: "calc", label: "candidate = index + mid", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "b[2]", value: "3" },
                { name: "3 < 3", value: "false", state: "muted" },
                { name: "left", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Iteration 3: mid = 3, candidate 4",
          body:
            "`mid = (3 + 3) // 2 = 3`. Compare `index + mid = 4` with `b[3] = 5`.\n\n`4 < 5` is true - shift 3 overshoots - so `right = mid - 1 = 2`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "blacklist (sorted)",
              values: [0, 2, 3, 5],
              indexLabels: ["b[0]", "b[1]", "b[2]", "b[3]"],
              states: { 3: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "mid = (left + right) // 2", left: "3 + 3", op: "//", right: "2", result: "3" },
            { kind: "calc", label: "candidate = index + mid", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "b[3]", value: "5" },
                { name: "4 < 5", value: "true", state: "found" },
                { name: "right", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Loop ends → return index + left",
          body:
            "`left = 3` and `right = 2`, so the while loop stops. The answer is `index + left = 1 + 3 = 4`.\n\nSanity check: blacklisted values ≤ 4 are {0, 2, 3} - three of them, exactly the shift.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            { kind: "calc", label: "return", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "hash",
              label: "blacklisted ≤ 4",
              entries: [
                { key: "0", value: "≤ 4" },
                { key: "2", value: "≤ 4" },
                { key: "3", value: "≤ 4" },
              ],
            },
            { kind: "vars", items: [{ name: "shift", value: "3" }] },
          ],
        },
        {
          title: "The other draw lands on 1",
          body:
            "If index = 0: mid = 1 compares `1 < 2` → true → right = 0; then mid = 0 compares `0 < 0` → false → left = 1; return `0 + 1 = 1`.\n\nEach valid number is produced by exactly one index, so the result is uniform over {1, 4} - in O(log k) per pick.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "blacklist (sorted)",
              values: [0, 2, 3, 5],
              indexLabels: ["b[0]", "b[1]", "b[2]", "b[3]"],
              pointers: [{ name: "left", index: 1 }],
            },
            { kind: "answer", label: "pick()", value: "1 or 4", sub: "uniform · O(log k) per pick" },
          ],
        },
      ],
    },
    {
      id: "remap-hash",
      name: "Remap hash",
      tagline: "Map each blacklisted index below n−k onto a whitelisted number above it - then pick in O(1).",
      time: "O(k) init · O(1) per pick",
      space: "O(k)",
      pseudocode: [
        "size = n - len(blacklist)",
        "pool = valid numbers in [size, n)",
        "remap = {}",
        "for b in blacklist:",
        "    if b < size: remap[b] = pool.pop()",
        "def pick():",
        "    index = random in [0, size-1]",
        "    return remap.get(index, index)",
      ],
      code: `import random

class Solution:
    def __init__(self, n, blacklist):
        self.size = n - len(blacklist)
        self.remap = {}
        pool = iter(set(range(self.size, n)) - set(blacklist))
        for b in blacklist:
            if b < self.size:
                self.remap[b] = next(pool)

    def pick(self):
        index = random.randint(0, self.size - 1)
        return self.remap.get(index, index)`,
      steps: [
        {
          title: "Pretend 0..size-1 is all valid",
          body:
            "`size = n - k = 2`, so draw `index` from {0, 1} - as if every number below 2 were valid. But 0 is blacklisted: it is a **fake slot**.\n\nThe fix: remap each fake slot onto a valid number hiding in the upper zone [2, 6).",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "compare", 2: "muted", 3: "muted", 5: "muted" },
              window: { from: 0, to: 1 },
              caption: "draw range [0, size) · remap zone [size, n)",
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "2" },
                { name: "n − k", value: "6 − 4 = 2" },
              ],
            },
          ],
        },
        {
          title: "Collect the upper-zone pool",
          body:
            "Valid numbers in [2, 6): `{2,3,4,5} - {0,2,3,5} = {4}`. Exactly one number, because the only fake slot below is 0.\n\nThis pool feeds the remap table.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "pool", entries: [{ key: "4", value: "available", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "upper zone", value: "2..5" },
                { name: "valid there", value: "{4}" },
              ],
            },
          ],
        },
        {
          title: "b = 0: 0 < 2 → remap[0] = 4",
          body:
            "Walk the blacklist. For b = 0: `0 < 2` is true, so index 0 is a fake slot - take the next pool value, 4, and store `remap[0] = 4`.\n\nNow drawing 0 returns 4 instead.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "compare", 2: "muted", 3: "muted", 5: "muted" },
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "remap", entries: [{ key: "0", value: "4", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "0 < 2", value: "true", state: "found" },
                { name: "pool", value: "{4} → {}" },
              ],
            },
          ],
        },
        {
          title: "b = 2, 3, 5: nothing to remap",
          body:
            "For b = 2: `2 < 2` is false - 2 lies in the upper zone, and we never draw index 2 anyway (draws stop at `size - 1 = 1`). The same holds for 3 and 5.\n\nFinal table: `remap = {0: 4}`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "compare", 2: "muted", 3: "muted", 5: "muted" },
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "remap", entries: [{ key: "0", value: "4" }] },
            { kind: "vars", items: [{ name: "2 < 2", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "Why the pool never runs dry",
          body:
            "Count them: the number of blacklisted values below `size` equals the number of valid values at or above `size`.\n\nHere: 1 fake slot below ↔ 1 valid number above ({4}). In general both counts equal `k - (#blacklisted ≥ size)`, so every fake slot finds a partner.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "blacklisted < 2", value: "1 ({0})" },
                { name: "valid ≥ 2", value: "1 ({4})" },
              ],
            },
          ],
        },
        {
          title: "pick: draw 0 → remap → 4",
          body:
            "`random.randint(0, 1)` returns 0. Look it up first: `remap.get(0)` finds 4, so return 4 instead of 0.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 0: "active", 2: "muted", 3: "muted", 5: "muted" },
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "remap", entries: [{ key: "0", value: "4", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "index", value: "0" },
                { name: "remap.get(0)", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "pick: draw 1 → not remapped → 1",
          body:
            "This time the draw is 1. `remap.get(1)` returns None, so the fallback keeps the index itself: return 1.\n\nUpper-zone valid numbers are never drawn directly - they only appear through the table.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "0..n-1",
              values: [0, 1, 2, 3, 4, 5],
              states: { 1: "active", 2: "muted", 3: "muted", 5: "muted" },
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "remap", entries: [{ key: "0", value: "4" }] },
            {
              kind: "vars",
              items: [
                { name: "index", value: "1" },
                { name: "remap.get(1)", value: "missing", state: "muted" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Uniform over {1, 4}",
          body:
            "Each index has probability 1/2, and the remap is a bijection from fake slots onto upper valid numbers - so every valid number has exactly one index that produces it.\n\nConstructor O(k), pick O(1): the expected optimal solution.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [{ kind: "answer", label: "pick()", value: "1 or 4", sub: "uniform · O(1) per pick after O(k) setup" }],
        },
      ],
    },
  ],
};
