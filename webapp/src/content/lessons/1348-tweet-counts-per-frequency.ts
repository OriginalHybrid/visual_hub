import type { Lesson } from "../../lib/types";

export const tweetCountsPerFrequency: Lesson = {
  question: 1348,
  statement:
    "Design a `TweetCounts` class. `recordTweet(tweetName, time)` stores that a tweet with the given name happened at `time` (in seconds). `getTweetCountsPerFrequency(freq, tweetName, startTime, endTime)` returns a list with the number of tweets of that name in each time chunk of `freq` (`minute` = 60 s, `hour` = 3600 s, `day` = 86400 s) covering `[startTime, endTime]`; the last chunk may be shorter.",
  example: {
    input:
      'recordTweet("tweet3", 0) · ("tweet3", 60) · ("tweet3", 10) · get("minute", "tweet3", 0, 59) · get("minute", "tweet3", 0, 60) · recordTweet("tweet3", 120) · get("hour", "tweet3", 0, 210)',
    output: "[2] · [2, 1] · [4]",
    explanation:
      "Minute chunks are 60 s wide: [0, 59] holds tweets 0 and 10; [0, 60] adds a second chunk [60, 60] with tweet 60; the hour query covers [0, 210] in one chunk containing all four tweets.",
  },
  tags: ["Hash Table", "Binary Search", "Design", "Sorting"],
  approaches: [
    {
      id: "append-and-scan",
      name: "Append + scan every query",
      tagline: "Recording is a plain append; each query walks every recorded time and buckets it.",
      time: "record O(1) · query O(n)",
      space: "O(n)",
      pseudocode: [
        "records = {}                     # tweet -> [times]",
        "recordTweet(tweetName, time):",
        "    records[tweetName].append(time)",
        "getTweetCountsPerFrequency(freq, tweetName, startTime, endTime):",
        "    delta = {'minute': 60, 'hour': 3600, 'day': 86400}[freq]",
        "    result = [0] * ((endTime - startTime) // delta + 1)",
        "    for t in records[tweetName]:",
        "        if startTime <= t <= endTime:",
        "            result[(t - startTime) // delta] += 1",
        "    return result",
      ],
      code: `from collections import defaultdict

class TweetCounts:
    def __init__(self):
        self.records = defaultdict(list)
        self.delta = {"minute": 60, "hour": 3600, "day": 86400}

    def record_tweet(self, tweet, time):
        self.records[tweet].append(time)

    def get_counts(self, freq, tweet, start, end):
        d = self.delta[freq]
        result = [0] * ((end - start) // d + 1)
        for t in self.records[tweet]:
            if start <= t <= end:
                result[(t - start) // d] += 1
        return result`,
      steps: [
        {
          title: "recordTweet('tweet3', 0)",
          body:
            "`records` maps each tweet name to the list of times it was recorded at. Recording is a plain append, so the list keeps insertion order - here just `[0]`.\n\nNothing is sorted and nothing is checked: O(1) per record.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "records", entries: [{ key: "tweet3", value: "[0]", state: "new" }] },
            { kind: "vars", items: [{ name: "time", value: "0" }] },
          ],
        },
        {
          title: "recordTweet('tweet3', 60)",
          body:
            "Append again: `records['tweet3'] = [0, 60]`.\n\nThe list simply grows at the end - cheap now, but a query will have to read every entry later.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "records", entries: [{ key: "tweet3", value: "[0, 60]", state: "new" }] },
          ],
        },
        {
          title: "recordTweet('tweet3', 10)",
          body:
            "One more: `[0, 60, 10]`. Note the list is **not** sorted - 10 arrived after 60.\n\nThat does not matter yet, because the query scans everything anyway.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "records", entries: [{ key: "tweet3", value: "[0, 60, 10]" }] },
            {
              kind: "array",
              label: "records['tweet3']",
              values: [0, 60, 10],
              states: { 2: "active" },
              caption: "insertion order, not sorted",
            },
          ],
        },
        {
          title: "Query minute [0, 59]: delta = 60",
          body:
            "Now `get_counts('minute', 'tweet3', 0, 59)` runs. The frequency name maps to a chunk size: minute → 60 seconds, hour → 3600, day → 86400.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "freq", value: "'minute'" },
                { name: "d", value: "60" },
                { name: "range", value: "[0, 59]" },
              ],
            },
          ],
        },
        {
          title: "How many chunks? → 1",
          body:
            "The period is cut into chunks of `d` seconds: `(endTime - startTime) // d + 1` chunks, the last one possibly short.\n\nCompute `(59 - 0) // 60 = 0`, then `0 + 1 = 1` chunk: `[0, 59]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "59 − 0", op: "//", right: "60", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[0]" },
                { name: "chunks", value: "0 + 1 = 1" },
              ],
            },
          ],
        },
        {
          title: "t = 0: inside the period",
          body:
            "Scan the recorded times one by one. For `t = 0` the guard asks `start <= t <= end`: compute `0 <= 59` → true, and `0 >= 0` also holds.\n\nSo this tweet counts.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "records['tweet3']",
              values: [0, 60, 10],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "0",
              op: "≤",
              right: "59",
              result: "true",
              verdict: "match",
              verdictText: "and 0 ≥ startTime 0 → counts",
            },
          ],
        },
        {
          title: "Bucket (0 − 0) // 60 = 0",
          body:
            "The chunk of a time is `(t - startTime) // delta`: `(0 - 0) // 60 = 0`, so `result[0] += 1` → `[1]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "0 − 0", op: "//", right: "60", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "[1]", state: "active" }] },
          ],
        },
        {
          title: "t = 60: outside → skip",
          body:
            "For `t = 60`: compute `60 <= 59` → false. The tweet happened after the period ended, so the `if` fails and nothing is added.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "records['tweet3']",
              values: [0, 60, 10],
              states: { 1: "compare" },
            },
            {
              kind: "calc",
              left: "60",
              op: "≤",
              right: "59",
              result: "false",
              verdict: "too-big",
              verdictText: "after endTime → skip",
            },
          ],
        },
        {
          title: "t = 10: inside → result[0] = 2",
          body:
            "For `t = 10`: `10 <= 59` → true, and the chunk is `(10 - 0) // 60 = 0`. The counter rises to 2.\n\nAll times are scanned - the query is done.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "records['tweet3']",
              values: [0, 60, 10],
              states: { 0: "found", 1: "out", 2: "found" },
            },
            { kind: "calc", left: "10 − 0", op: "//", right: "60", result: "0" },
            { kind: "vars", items: [{ name: "result", value: "[2]", state: "found" }] },
          ],
        },
        {
          title: "Return [2] - and why it is slow",
          body:
            "`return result` gives `[2]`: two tweets in the single minute chunk.\n\nEvery query rescans **all** recorded times, even though only a few fall inside the period - that is the O(n) query cost.",
          pseudoLine: 10,
          codeLine: 17,
          note: {
            kind: "warn",
            title: "Repeated queries add up",
            text: "With up to 10,000 calls, a scan per query can touch every recorded tweet thousands of times. Sorting the times once lets each chunk be counted with two binary searches instead.",
          },
          visual: [
            { kind: "answer", label: "get_counts('minute', 'tweet3', 0, 59)", value: "[2]", sub: "O(n) scan per query" },
          ],
        },
      ],
    },
    {
      id: "sorted-times-bisect",
      name: "Sorted times + bisect",
      tagline: "Keep each tweet's times sorted on insert, then count each chunk with two binary searches.",
      time: "record O(n) · query O(k log n)",
      space: "O(n)",
      pseudocode: [
        "records = {}                     # tweet -> sorted [times]",
        "recordTweet(tweetName, time):",
        "    insort(records[tweetName], time)",
        "getTweetCountsPerFrequency(freq, tweetName, startTime, endTime):",
        "    delta = {'minute': 60, 'hour': 3600, 'day': 86400}[freq]",
        "    times = records[tweetName]",
        "    result = []",
        "    lo = startTime",
        "    while lo <= endTime:",
        "        hi = min(lo + delta, endTime + 1)",
        "        result.append(bisect_left(times, hi) - bisect_left(times, lo))",
        "        lo += delta",
        "    return result",
      ],
      code: `import bisect
from collections import defaultdict

class TweetCounts:
    def __init__(self):
        self.records = defaultdict(list)
        self.delta = {"minute": 60, "hour": 3600, "day": 86400}

    def record_tweet(self, tweet, time):
        bisect.insort(self.records[tweet], time)

    def get_counts(self, freq, tweet, start, end):
        d = self.delta[freq]
        times = self.records[tweet]
        result = []
        lo = start
        while lo <= end:
            hi = min(lo + d, end + 1)
            result.append(bisect.bisect_left(times, hi) - bisect.bisect_left(times, lo))
            lo += d
        return result`,
      steps: [
        {
          title: "Records stay sorted",
          body:
            "`bisect.insort` inserts each time at its sorted position. Recording 0, 60, then 10 leaves `[0, 10, 60]` - the 10 slides in between.\n\nInserting costs O(n) because the list shifts, but now every query can binary search.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "records['tweet3']",
              values: [0, 10, 60],
              states: { 1: "active" },
              caption: "10 inserted in place",
            },
          ],
        },
        {
          title: "Query minute [0, 59]: d = 60",
          body:
            "Same canonical query, but now the times are sorted. The frequency lookup gives `d = 60`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "freq", value: "'minute'" },
                { name: "d", value: "60" },
                { name: "times", value: "[0, 10, 60]" },
              ],
            },
          ],
        },
        {
          title: "First chunk: hi = min(0+60, 59+1) = 60",
          body:
            "Chunks are handled half-open: `[lo, hi)` with `lo = 0` and `hi = min(lo + d, end + 1)`.\n\nCompute `min(0 + 60, 59 + 1) = min(60, 60) = 60`. Half-open bounds make the count a single subtraction of two bisect results.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 10, 60],
              window: { from: 0, to: 1 },
              caption: "chunk [0, 60) covers the cells 0 and 10",
            },
            { kind: "calc", label: "hi = min(lo + d, end + 1)", left: "0 + 60", op: "min", right: "59 + 1", result: "60" },
          ],
        },
        {
          title: "bisect_left(times, 60) = 2",
          body:
            "`bisect_left(times, hi)` returns the first index whose value is `>= hi`: 0 and 10 are smaller, 60 is not.\n\nSo 2 is exactly the number of tweets before time 60.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 10, 60],
              states: { 0: "found", 1: "found", 2: "compare" },
              caption: "first index ≥ 60 is 2",
            },
          ],
        },
        {
          title: "bisect_left(times, 0) = 0 → count 2",
          body:
            "The lower bound: the first index `>= 0` is 0, since nothing is smaller than 0.\n\nTweets in the chunk: `2 - 0 = 2` → `result = [2]`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 10, 60],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "tweets in [0, 60)",
            },
            { kind: "vars", items: [{ name: "result", value: "[2]", state: "found" }] },
          ],
        },
        {
          title: "lo = 60 > 59 → return [2]",
          body:
            "Advance `lo += 60` → 60. The loop condition `60 <= 59` fails, so the first query ends: `[2]`.\n\nTwo binary searches per chunk instead of a full scan of the list.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "lo", value: "60" },
                { name: "lo <= end", value: "false", state: "muted" },
                { name: "result", value: "[2]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Second query [0, 60]: chunk 1 → 2",
          body:
            "The same chunk as before: `bisect_left(60) - bisect_left(0) = 2 - 0 = 2`.\n\nNow `lo` moves to 60 and the loop continues, because `60 <= 60`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
            { kind: "vars", items: [{ name: "result", value: "[2]" }] },
          ],
        },
        {
          title: "Second chunk [60, 61): count 1",
          body:
            "`lo = 60`, so `hi = min(60 + 60, 60 + 1) = 61` - the last chunk is clipped by `endTime + 1`.\n\nCount: `bisect_left(61) = 3` minus `bisect_left(60) = 2` → 1. So `result = [2, 1]`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 10, 60],
              states: { 0: "out", 1: "out", 2: "found" },
              window: { from: 2, to: 2 },
              caption: "only 60 lies in [60, 61)",
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "result", value: "[2, 1]", state: "found" }] },
          ],
        },
        {
          title: "recordTweet('tweet3', 120)",
          body:
            "A new tweet at 120 is inserted at its sorted position: `[0, 10, 60, 120]`. The order is maintained automatically.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "records['tweet3']",
              values: [0, 10, 60, 120],
              states: { 3: "active" },
            },
          ],
        },
        {
          title: "Hour query [0, 210]: one chunk → 4",
          body:
            "`d = 3600`, so the whole period fits in a single chunk: `hi = min(3600, 211) = 211`.\n\n`bisect_left(211) = 4` and `bisect_left(0) = 0` → `4 - 0 = 4`: every tweet counts.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 10, 60, 120],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
              caption: "chunk [0, 211) covers everything",
            },
            { kind: "calc", left: "4", op: "−", right: "0", result: "4" },
          ],
        },
        {
          title: "All query results",
          body:
            "The three canonical queries return `[2]`, `[2, 1]` and `[4]`.\n\nEach chunk costs O(log n) for the two binary searches, and recording costs O(n) for the sorted insert - a balanced BST would make that O(log n) too.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "get_counts results", value: "[2] · [2, 1] · [4]", sub: "k chunks · 2 binary searches each" },
          ],
        },
      ],
    },
  ],
};
