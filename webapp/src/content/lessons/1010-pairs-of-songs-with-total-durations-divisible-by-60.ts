import type { Lesson } from "../../lib/types";

export const pairsOfSongs: Lesson = {
  question: 1010,
  statement:
    "You are given a list of song durations in seconds, `time`. A pair of songs `(i, j)` with `i < j` is valid when their durations add up to a multiple of 60, i.e. `(time[i] + time[j]) % 60 == 0`. Return the number of valid pairs.",
  example: {
    input: "time = [30, 20, 150, 100, 40]",
    output: "3",
    explanation:
      "The valid pairs are (30, 150), (20, 100) and (20, 40): their sums 180, 120 and 60 are all divisible by 60.",
  },
  tags: ["Array", "Hash Table", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Test every pair with one modulo. Simple, but quadratic.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "pairs = 0",
        "for i from 0 to n-1:",
        "    for j from i+1 to n-1:",
        "        if (time[i] + time[j]) % 60 == 0:",
        "            pairs += 1",
        "return pairs",
      ],
      code: `def num_pairs_divisible_by_60(time):
    pairs = 0
    n = len(time)
    for i in range(n):
        for j in range(i + 1, n):
            if (time[i] + time[j]) % 60 == 0:
                pairs += 1
    return pairs`,
      steps: [
        {
          title: "Pin i, let j walk right",
          body:
            "A pair is two different songs with `i < j`. Fix `i = 0` and let `j` scan every song to its right.\n\nWith `n = 5` songs there are 5·4/2 = **10 pairs** to test. The counter `pairs` starts at 0.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "0" },
                { name: "n", value: "5" },
                { name: "pairs to test", value: "10" },
              ],
            },
          ],
        },
        {
          title: "30 + 20 = 50 - rejected",
          body:
            "Add the two highlighted durations, then reduce modulo 60.\n\n`30 + 20 = 50`, and `50 % 60 = 50 ≠ 0`. This pair is not counted, and `j` moves on.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "30 + 20", tone: "amber" }],
            },
            { kind: "calc", left: "30", op: "+", right: "20", result: "50" },
            { kind: "calc", left: "50", op: "%", right: "60", result: "50" },
          ],
        },
        {
          title: "30 + 150 = 180 - a pair!",
          body:
            "Next pair: `30 + 150 = 180`. This time `180 % 60 = 0` - 60 divides 180 exactly three times.\n\nBoth cells turn green and `pairs` goes from 0 to 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "found", 1: "muted", 2: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "30 + 150", tone: "mint" }],
            },
            { kind: "calc", left: "30", op: "+", right: "150", result: "180" },
            {
              kind: "calc",
              left: "180",
              op: "%",
              right: "60",
              result: "0",
              verdict: "match",
              verdictText: "divisible by 60",
            },
            { kind: "vars", items: [{ name: "pairs", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Row i = 0 ends: 130, 70",
          body:
            "The last two pairs with `i = 0` are `30 + 100 = 130` and `30 + 40 = 70`. Both leave remainder 10, so neither counts.\n\n`j` has run past the end, so `i` advances to 1 and `j` restarts at 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "visited", 2: "found", 3: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [
                { from: 0, to: 3, label: "130", tone: "amber" },
                { from: 0, to: 4, label: "70", tone: "amber" },
              ],
            },
            { kind: "calc", left: "30", op: "+", right: "100", result: "130" },
            { kind: "calc", left: "30", op: "+", right: "40", result: "70" },
          ],
        },
        {
          title: "New row: 20 + 150 = 170",
          body:
            "`i = 1`, so `j` starts at 2: `20 + 150 = 170`, remainder 50 - rejected.\n\nThe outer loop merely restarts the inner scan for each `i`, so every pair is tested exactly once.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "20 + 150", tone: "amber" }],
            },
            { kind: "calc", left: "20", op: "+", right: "150", result: "170" },
            { kind: "calc", left: "170", op: "%", right: "60", result: "50" },
          ],
        },
        {
          title: "20 + 100 = 120 - a pair!",
          body:
            "`20 + 100 = 120` and `120 % 60 = 0`, so `pairs` becomes 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "visited", 1: "found", 2: "muted", 3: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "20 + 100", tone: "mint" }],
            },
            { kind: "calc", left: "20", op: "+", right: "100", result: "120" },
            {
              kind: "calc",
              left: "120",
              op: "%",
              right: "60",
              result: "0",
              verdict: "match",
              verdictText: "divisible by 60",
            },
            { kind: "vars", items: [{ name: "pairs", value: "2", state: "found" }] },
          ],
        },
        {
          title: "20 + 40 = 60 - one more",
          body:
            "`20 + 40 = 60`, also a multiple of 60. `pairs` becomes 3.\n\nThat was the last pair with `i = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "visited", 1: "found", 3: "muted", 4: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 4, label: "20 + 40", tone: "mint" }],
            },
            { kind: "calc", left: "20", op: "+", right: "40", result: "60" },
            {
              kind: "calc",
              left: "60",
              op: "%",
              right: "60",
              result: "0",
              verdict: "match",
              verdictText: "divisible by 60",
            },
            { kind: "vars", items: [{ name: "pairs", value: "3", state: "found" }] },
          ],
        },
        {
          title: "No more pairs - return 3",
          body:
            "The remaining pairs are `150 + 100 = 250`, `150 + 40 = 190` and `100 + 40 = 140` - none is divisible by 60.\n\nAll 10 pairs have been tested and `pairs` stays 3. The function returns it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "calc", left: "150", op: "+", right: "100", result: "250" },
            { kind: "calc", left: "150", op: "+", right: "40", result: "190" },
            { kind: "calc", left: "100", op: "+", right: "40", result: "140" },
            { kind: "answer", label: "return", value: "3", sub: "three pairs: 180, 120 and 60" },
          ],
        },
      ],
    },
    {
      id: "remainder-count",
      name: "Count remainders, then combine",
      tagline: "A sum is divisible by 60 exactly when the two remainders are complementary.",
      time: "O(n)",
      space: "O(60)",
      pseudocode: [
        "count[r] = how many durations leave remainder r",
        "pairs = count[0] choose 2",
        "pairs += count[30] choose 2",
        "for r in 1..29:",
        "    pairs += count[r] * count[60 - r]",
        "return pairs",
      ],
      code: `from collections import Counter

def num_pairs_divisible_by_60(time):
    count = Counter(t % 60 for t in time)
    pairs = count[0] * (count[0] - 1) // 2
    pairs += count[30] * (count[30] - 1) // 2
    for r in range(1, 30):
        pairs += count[r] * count[60 - r]
    return pairs`,
      steps: [
        {
          title: "Reduce every duration mod 60",
          body:
            "A sum is divisible by 60 exactly when the two remainders add to 0 or 60. So replace every duration by `t % 60` and count how often each remainder occurs.\n\nThe small label under each cell is its remainder; `count` shows the tally.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              indexLabels: [30, 20, 30, 40, 40],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "small label = t % 60",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "20", value: "1", state: "active" },
                { key: "30", value: "2", state: "active" },
                { key: "40", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Complementary remainders pair up",
          body:
            "A pair is valid when the two remainders add to 0 or 60: `20 + 40 = 60`, `30 + 30 = 60`, `0 + 0 = 0`. So for each r we only need the count of `(60 - r) % 60`.\n\nThe loop over r runs 1..29 only - each complementary pair is then visited once, not twice.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "20", value: "1" },
                { key: "30", value: "2" },
                { key: "40", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "20",
              op: "+",
              right: "40",
              result: "60",
              verdict: "match",
              verdictText: "multiple of 60",
            },
          ],
        },
        {
          title: "r = 0: only 0 pairs with 0",
          body:
            "Two durations leaving remainder 0 add to a multiple of 60, so they pair with themselves. Here `count[0] = 0`, and `0 choose 2 = 0`.\n\nNothing to add - but the same self-pairing rule matters for 30.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "0", state: "muted" },
                { key: "20", value: "1" },
                { key: "30", value: "2" },
                { key: "40", value: "2" },
              ],
              emptyHint: "no song has remainder 0",
            },
            { kind: "calc", left: "0", op: "choose", right: "2", result: "0" },
          ],
        },
        {
          title: "r = 30: the two 30s pair",
          body:
            "`count[30] = 2` - the durations 30 and 150. Two 30s add to 60, so they form one pair: `2 choose 2 = 1`.\n\n`pairs` becomes 1.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              indexLabels: [30, 20, 30, 40, 40],
              states: { 0: "active", 2: "active" },
              connectors: [{ from: 0, to: 2, label: "30 + 30", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "20", value: "1" },
                { key: "30", value: "2", state: "found" },
                { key: "40", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "choose",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "30 + 30 = 60",
            },
            { kind: "vars", items: [{ name: "pairs", value: "1", state: "found" }] },
          ],
        },
        {
          title: "r = 20: pair with the 40s",
          body:
            "`count[20] = 1` and `count[40] = 2`, so there are `1 × 2 = 2` pairs: 20 with 100, and 20 with 40.\n\n`pairs` becomes 1 + 2 = 3. Every other r has an empty bucket on at least one side, so it adds 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              indexLabels: [30, 20, 30, 40, 40],
              states: { 1: "active", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "20", value: "1", state: "found" },
                { key: "30", value: "2" },
                { key: "40", value: "2", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "×",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "two pairs",
            },
            { kind: "vars", items: [{ name: "pairs", value: "3", state: "found" }] },
          ],
        },
        {
          title: "All buckets combined → 3",
          body:
            "The final tally is `{20: 1, 30: 2, 40: 2}` and every bucket has met its complement. Total: 3.\n\nBuilding the counter is O(n); the 29 loop iterations are constant - O(n) time and O(60) space.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "20", value: "1" },
                { key: "30", value: "2" },
                { key: "40", value: "2" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(60) space" },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass with a remainder map",
      tagline: "Count partners as you go: for each song, look up its complement before storing it.",
      time: "O(n)",
      space: "O(60)",
      pseudocode: [
        "pairs = 0",
        "count = {}                    # remainder -> songs seen",
        "for t in time:",
        "    r = t % 60",
        "    pairs += count[(60 - r) % 60]",
        "    count[r] += 1",
        "return pairs",
      ],
      code: `from collections import Counter

def num_pairs_divisible_by_60(time):
    pairs = 0
    count = Counter()
    for t in time:
        r = t % 60
        pairs += count[(60 - r) % 60]
        count[r] += 1
    return pairs`,
      steps: [
        {
          title: "t = 30: remainder 30",
          body:
            "Scan left to right, keeping a running count of remainders already seen. For the current remainder r the ideal partner is `(60 - r) % 60`.\n\n`30 % 60 = 30`, partner `(60 - 30) % 60 = 30`. Nothing is stored yet, so 0 partners; then 30 is stored.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "active" },
              pointers: [{ name: "t", index: 0 }],
            },
            { kind: "calc", left: "30", op: "%", right: "60", result: "30" },
            { kind: "calc", left: "(60 − 30)", op: "%", right: "60", result: "30" },
            {
              kind: "hash",
              label: "count",
              entries: [{ key: "30", value: "0 → 1", state: "new" }],
              emptyHint: "lookup 30: nothing yet",
            },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "t = 20: partner 40 is missing",
          body:
            "`20 % 60 = 20`, partner `(60 - 20) % 60 = 40`. The map has no 40, so no pair is added.\n\nStore 20 for later songs.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "t", index: 1 }],
            },
            { kind: "calc", left: "20", op: "%", right: "60", result: "20" },
            { kind: "calc", left: "(60 − 20)", op: "%", right: "60", result: "40" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "20", value: "0 → 1", state: "new" },
                { key: "30", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "0" }] },
          ],
        },
        {
          title: "t = 150: partner 30 found!",
          body:
            "`150 % 60 = 30`, partner `(60 - 30) % 60 = 30`. The map holds one 30 - the song from the first step - so `pairs += 1`.\n\nThen store 30 again: `count[30] = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "found", 1: "visited", 2: "active" },
              pointers: [{ name: "t", index: 2 }],
              connectors: [{ from: 0, to: 2, label: "30 + 30", tone: "mint" }],
            },
            { kind: "calc", left: "150", op: "%", right: "60", result: "30" },
            { kind: "calc", left: "(60 − 30)", op: "%", right: "60", result: "30" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "20", value: "1" },
                { key: "30", value: "1 → 2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "1", state: "found" }] },
          ],
        },
        {
          title: "t = 100: partner 20 found",
          body:
            "`100 % 60 = 40`, partner `(60 - 40) % 60 = 20`. One 20 was stored earlier, so `pairs = 2`.\n\nStore 40.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "visited", 1: "found", 2: "visited", 3: "active" },
              pointers: [{ name: "t", index: 3 }],
              connectors: [{ from: 1, to: 3, label: "20 + 100", tone: "mint" }],
            },
            { kind: "calc", left: "100", op: "%", right: "60", result: "40" },
            { kind: "calc", left: "(60 − 40)", op: "%", right: "60", result: "20" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "20", value: "1", state: "found" },
                { key: "30", value: "2" },
                { key: "40", value: "0 → 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "2", state: "found" }] },
          ],
        },
        {
          title: "t = 40: partner 20 found again",
          body:
            "`40 % 60 = 40`, partner 20 again. The 20 bucket still holds one song, so `pairs = 3`.\n\nStore 40: `count[40] = 2`. Every pair is counted exactly when its second song arrives.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "time",
              values: [30, 20, 150, 100, 40],
              states: { 0: "visited", 1: "found", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "t", index: 4 }],
              connectors: [{ from: 1, to: 4, label: "20 + 40", tone: "mint" }],
            },
            { kind: "calc", left: "40", op: "%", right: "60", result: "40" },
            { kind: "calc", left: "(60 − 40)", op: "%", right: "60", result: "20" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "20", value: "1", state: "found" },
                { key: "30", value: "2" },
                { key: "40", value: "1 → 2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "pairs", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return pairs = 3",
          body:
            "All five songs have been processed and `pairs = 3` - the same three pairs: 30+150, 20+100, 20+40.\n\nOne pass over the list, O(n) time, and the map never holds more than 60 keys.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "20", value: "1" },
                { key: "30", value: "2" },
                { key: "40", value: "2" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(60) space" },
          ],
        },
      ],
    },
  ],
};
