import type { Lesson } from "../../lib/types";

export const topKFrequentWords: Lesson = {
  question: 692,
  statement:
    "Given a list `words` and an integer `k`, return the `k` most frequent words, ordered by frequency from high to low. Words with the same frequency are ordered lexicographically (the smaller word first).",
  example: {
    input: 'words = ["i","love","leetcode","i","love","coding"], k = 2',
    output: '["i","love"]',
    explanation: "i and love each appear twice while coding and leetcode appear once; i comes before love on the alphabetical tie-break.",
  },
  tags: ["Hash Table", "String", "Sorting", "Heap (Priority Queue)", "Bucket Sort", "Counting"],
  approaches: [
    {
      id: "count-sort",
      name: "Count + sort",
      tagline: "Count the words, then sort them by (-count, word) - the most literal solution.",
      time: "O(n + m log m)",
      space: "O(m)",
      pseudocode: [
        "counts = {}",
        "for word in words: counts[word] += 1",
        "candidates = list(counts)",
        "candidates.sort(key = (-counts[w], w))",
        "return candidates[:k]",
      ],
      code: `from collections import Counter

def top_k_frequent(words, k):
    counts = Counter(words)
    candidates = list(counts)
    candidates.sort(key=lambda w: (-counts[w], w))
    return candidates[:k]`,
      steps: [
        {
          title: "Count pass: first occurrences",
          body:
            "Start with an empty `Counter` and walk the list. The first three words are all new, so each enters with count 1.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "i", "love", "coding"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "word", index: 3 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "i", value: "1" },
                { key: "love", value: "1" },
                { key: "leetcode", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Repeats bump their counts",
          body:
            "`i` and `love` appear again → 2 each, and `coding` is new → 1. Final counts: `i = 2`, `love = 2`, `leetcode = 1`, `coding = 1`.\n\nThese numbers are the only thing the later ordering will care about.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["i", "love", "leetcode", "i", "love", "coding"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "i", value: "2", state: "found" },
                { key: "love", value: "2", state: "found" },
                { key: "leetcode", value: "1" },
                { key: "coding", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Candidates = distinct words",
          body:
            "`list(counts)` yields every distinct word once - four candidates in first-seen order. Nothing is ordered yet.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidates",
              values: ["i", "love", "leetcode", "coding"],
              caption: "4 distinct words",
            },
          ],
        },
        {
          title: "Compute every sort key first",
          body:
            "The key is `(-count, word)`: negating the count makes the biggest count sort first, and the word itself breaks ties alphabetically.\n\nFor `i`: count 2 → `(-2, 'i')`. For `leetcode`: count 1 → `(-1, 'leetcode')`. The keys are computed before anything is sorted.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "key = (-count, word)",
              entries: [
                { key: "i", value: "(-2, 'i')", state: "new" },
                { key: "love", value: "(-2, 'love')", state: "new" },
                { key: "leetcode", value: "(-1, 'leetcode')", state: "new" },
                { key: "coding", value: "(-1, 'coding')", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort by the key",
          body:
            "Sorted keys: `(-2, 'i')`, `(-2, 'love')`, `(-1, 'coding')`, `(-1, 'leetcode')`.\n\n`-2 < -1` puts the frequent words first; inside a tie the word decides: `i < love` and `coding < leetcode`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidates sorted",
              values: ["i", "love", "coding", "leetcode"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              left: "2",
              op: "=",
              right: "2",
              result: "tie",
              verdictText: "then compare words: i < love",
            },
          ],
        },
        {
          title: "Take the first k = 2",
          body:
            "Slice `[:2]` → `['i', 'love']`. Counting costs O(n), the sort O(m log m) for m distinct words - simple, correct, and the baseline to beat.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["i", "love"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: '["i", "love"]', sub: "top 2 by (-count, word)" },
          ],
        },
      ],
    },
    {
      id: "bucket-sort",
      name: "Bucket sort by count",
      tagline: "Counts are small integers - place each word in bucket[count] and read buckets from the top.",
      time: "O(n + k log k)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "buckets = [[]] * (len(words) + 1)",
        "for word, c in counts: buckets[c].append(word)",
        "pairs = []",
        "for c from len(words) down to 1:",
        "    pairs += [(-c, word) for word in buckets[c]]",
        "    if len(pairs) >= k: break",
        "pairs.sort()",
        "return [word for _, word in pairs[:k]]",
      ],
      code: `from collections import Counter

def top_k_frequent(words, k):
    counts = Counter(words)
    buckets = [[] for _ in range(len(words) + 1)]
    for word, c in counts.items():
        buckets[c].append(word)
    pairs = []
    for c in range(len(words), 0, -1):
        for word in buckets[c]:
            pairs.append((-c, word))
        if len(pairs) >= k:
            break
    pairs.sort()
    return [word for _, word in pairs[:k]]`,
      steps: [
        {
          title: "Count the words",
          body:
            "Same counting as before: `i` and `love` appear twice, `leetcode` and `coding` once. A count can never exceed `len(words) = 6`, which bounds the buckets.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "i", value: "2" },
                { key: "love", value: "2" },
                { key: "leetcode", value: "1" },
                { key: "coding", value: "1" },
              ],
            },
          ],
        },
        {
          title: "One bucket per possible count",
          body:
            "Allocate 7 buckets (counts 0..6). Bucket `c` will hold every word that appears exactly `c` times - no comparisons, just placement by count.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "buckets",
              values: ["[]", "[]", "[]", "[]", "[]", "[]", "[]"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "index = count",
            },
          ],
        },
        {
          title: "Drop each word into bucket[count]",
          body:
            "`i` and `love` → bucket 2; `leetcode` and `coding` → bucket 1. Within a bucket the order is first-seen, not alphabetical - the final sort will fix that.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "buckets (non-empty)",
              entries: [
                { key: "2", value: "i, love", state: "new" },
                { key: "1", value: "leetcode, coding", state: "new" },
              ],
              emptyHint: "buckets 0 and 3-6 stay empty",
            },
          ],
        },
        {
          title: "Walk counts from high to low",
          body:
            "`c = 6, 5, 4, 3` are all empty → nothing to collect. We scan downward because high counts hold the words we want most.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "c", value: "6 → 3" },
                { name: "pairs", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "c = 2 → collect (-2, i), (-2, love)",
          body:
            "In bucket 2, prepend the negated count to each word: `(-2, 'i')` and `(-2, 'love')`. `pairs` now has 2 entries.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["(-2, i)", "(-2, love)"],
              states: { 0: "active", 1: "active" },
            },
          ],
        },
        {
          title: "len(pairs) >= k → break",
          body:
            "`2 >= k = 2`, so the downward walk stops. Bucket 1 (`leetcode`, `coding`) is never even visited - we already have enough words.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(pairs)", value: "2" },
                { name: "k", value: "2" },
                { name: "stop?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sort the collected pairs",
          body:
            "Pairs sort by count first, then word: `(-2, 'i') < (-2, 'love')`. Here they arrive already ordered, but with `k = 3` bucket 1 would append `(-1, 'leetcode'), (-1, 'coding')` and this sort would swap them to `coding` before `leetcode`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "pairs after sort",
              values: ["(-2, i)", "(-2, love)"],
            },
          ],
        },
        {
          title: "Slice k pairs → answer",
          body:
            "`[word for _, word in pairs[:2]]` → `['i', 'love']`. Placement into buckets is O(n) and only k pairs get sorted: O(n + k log k), better than sorting all m words when n is large.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["i", "love"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: '["i", "love"]', sub: "buckets read from the top" },
          ],
        },
      ],
    },
    {
      id: "heap",
      name: "Heap of (-count, word)",
      tagline: "A min-heap on (-count, word) puts the best word at the root - pop k times.",
      time: "O(n + k log m)",
      space: "O(m)",
      pseudocode: [
        "counts = {}",
        "heap = [(-count, word) for each (word, count)]",
        "heapify(heap)",
        "result = []",
        "repeat k times: result.append(pop(heap)[1])",
        "return result",
      ],
      code: `import heapq
from collections import Counter

def top_k_frequent(words, k):
    counts = Counter(words)
    heap = [(-count, word) for word, count in counts.items()]
    heapq.heapify(heap)
    return [heapq.heappop(heap)[1] for _ in range(k)]`,
      steps: [
        {
          title: "Count the words",
          body:
            "Counts again: `i = 2`, `love = 2`, `leetcode = 1`, `coding = 1`. The heap will order these counts with a sign trick.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "i", value: "2" },
                { key: "love", value: "2" },
                { key: "leetcode", value: "1" },
                { key: "coding", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Build (-count, word) pairs",
          body:
            "Negate every count and keep the word beside it. This tuple is the entire comparison rule - computed once, before any heap operation.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pairs",
              values: ["(-2, i)", "(-2, love)", "(-1, leetcode)", "(-1, coding)"],
            },
          ],
        },
        {
          title: "Heapify - the root is the best item",
          body:
            "A Python heap is a **min**-heap. On `(-count, word)` the smallest tuple has the most negative count - the highest frequency - and among equal counts the alphabetically smallest word.\n\nSo the root is exactly the next word we want. Compare `-2 < -1`, then `2 = 2` → tie broken by `i < love`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "-2",
              op: "<",
              right: "-1",
              result: "True",
              verdict: "match",
              verdictText: "higher count comes out first",
            },
            {
              kind: "calc",
              left: "2",
              op: "=",
              right: "2",
              result: "tie",
              verdictText: "equal counts → compare words: i < love",
            },
            {
              kind: "array",
              label: "heap (root at index 0)",
              values: ["(-2, i)", "(-2, love)", "(-1, leetcode)", "(-1, coding)"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Pop 1 → i",
          body:
            "`heappop` returns `(-2, 'i')`, so append `i`. The last leaf sifts down and `(-2, 'love')` becomes the new root.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: ["(-2, love)", "(-1, coding)", "(-1, leetcode)"],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "['i']" }] },
          ],
        },
        {
          title: "Pop 2 → love",
          body:
            "The root `(-2, 'love')` pops next → `['i', 'love']`. Two pops for k = 2; the rest of the heap is never touched.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: ["(-1, coding)", "(-1, leetcode)"],
            },
            { kind: "vars", items: [{ name: "result", value: "['i', 'love']", state: "found" }] },
          ],
        },
        {
          title: "Answer: [i, love]",
          body:
            "Heapify is O(m) and each pop O(log m), so the heap approach is O(n + k log m) - best when k is much smaller than the number of distinct words.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: '["i", "love"]', sub: "min-heap of (-count, word)" }],
        },
      ],
    },
  ],
};
