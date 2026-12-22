import type { Lesson } from "../../lib/types";

export const sortFeaturesByPopularity: Lesson = {
  question: 1772,
  statement:
    "You are given a list of `features` and a list of customer `responses`. A feature's popularity is the number of responses that mention it - a response counts once even if the word repeats inside it. Return `features` sorted by popularity (highest first), breaking ties with the original order in `features`.",
  example: {
    input:
      'features = ["cooler","lock","touch"], responses = ["i like cooler cooler","lock touch cool","locker like touch"]',
    output: '["touch","cooler","lock"]',
    explanation:
      "touch is mentioned in 2 responses; cooler and lock in 1 each, and cooler appears first in features.",
  },
  tags: ["Array", "Hash Table", "Sorting", "String"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For each feature, rescan every response and count mentions, then sort.",
      time: "O(F · R · W + F log F)",
      space: "O(1)",
      pseudocode: [
        "def count(f):",
        "    total = 0",
        "    for r in responses:",
        "        if f in r.split():",
        "            total += 1",
        "    return total",
        "sort features by (-count(f), position of f in features)",
        "return the sorted list",
      ],
      code: `def sortFeatures(features, responses):
    def count(f):
        total = 0
        for r in responses:
            if f in r.split():
                total += 1
        return total
    return sorted(features, key=lambda f: (-count(f), features.index(f)))`,
      steps: [
        {
          title: "Features and responses",
          body:
            "The input is two lists: `features` (all distinct) and `responses`, each a sentence. The most literal plan: for every feature, walk all responses and count how many mention it, then sort.\n\n`count(f)` does the walking - `f in r.split()` asks whether the exact word `f` appears in that response.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "features", values: ["cooler", "lock", "touch"] },
            { kind: "array", label: "responses[0]", values: ["i", "like", "cooler", "cooler"], caption: "split on spaces" },
            { kind: "array", label: "responses[1]", values: ["lock", "touch", "cool"] },
            { kind: "array", label: "responses[2]", values: ["locker", "like", "touch"] },
          ],
        },
        {
          title: "cooler in response 0 → total 1",
          body:
            "`responses[0].split()` gives `['i','like','cooler','cooler']`. `cooler` appears twice, but `in` only asks yes/no - one response contributes at most 1.\n\nSo `total` becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "responses[0]",
              values: ["i", "like", "cooler", "cooler"],
              states: { 2: "compare", 3: "compare" },
              caption: "both occurrences match, still counted once",
            },
            {
              kind: "calc",
              left: "'cooler'",
              op: "in",
              right: "r.split()",
              result: "True",
              verdict: "match",
              verdictText: "mentioned → total += 1",
            },
            { kind: "vars", items: [{ name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Responses 1 and 2 add nothing",
          body:
            "Neither `'lock touch cool'` nor `'locker like touch'` contains the word `cooler`, so the loop ends with `total = 1`.\n\nThat is the full count for `cooler` - next it will be compared with the other features.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "responses[1]", values: ["lock", "touch", "cool"], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "array", label: "responses[2]", values: ["locker", "like", "touch"], states: { 0: "muted", 1: "muted", 2: "muted" } },
            { kind: "vars", items: [{ name: "count(cooler)", value: "1" }] },
          ],
        },
        {
          title: "lock: 1 · locker is not lock",
          body:
            "Counting `lock`: response 1 contains it, so `total = 1`. Response 2 has `locker` - a different word - and `in` compares whole tokens, so it does not count.\n\nThis exact-word detail is easy to miss.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "responses[1]", values: ["lock", "touch", "cool"], states: { 0: "found" } },
            { kind: "array", label: "responses[2]", values: ["locker", "like", "touch"], states: { 0: "compare" } },
            { kind: "calc", left: "'locker'", op: "≠", right: "'lock'", result: "not a match" },
            { kind: "vars", items: [{ name: "count(lock)", value: "1" }] },
          ],
        },
        {
          title: "touch: 2 responses",
          body:
            "`touch` is in response 1 and in response 2, so its count is 2 - the highest so far.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "responses[1]", values: ["lock", "touch", "cool"], states: { 1: "found" } },
            { kind: "array", label: "responses[2]", values: ["locker", "like", "touch"], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "count(touch)", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Sort by (-count, original index)",
          body:
            "The key `(-count, index)` puts the most popular first; the index breaks ties in the original `features` order.\n\n`touch` (2) wins. `cooler` and `lock` both have 1, so `cooler` (index 0) comes before `lock` (index 1).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "sort keys",
              items: [
                { name: "touch", value: "(-2, 2)", state: "found" },
                { name: "cooler", value: "(-1, 0)" },
                { name: "lock", value: "(-1, 1)" },
              ],
            },
            { kind: "array", label: "features", values: ["cooler", "lock", "touch"], indexLabels: ["idx 0", "idx 1", "idx 2"] },
          ],
        },
        {
          title: "Answer",
          body:
            "The sorted list is `['touch', 'cooler', 'lock']`. Correct - but every feature re-splits every response, so the same words are scanned over and over.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["touch", "cooler", "lock"]',
              sub: "popularity 2, 1, 1",
            },
          ],
        },
      ],
    },
    {
      id: "hash-map-sort",
      name: "Hash map + sort",
      tagline: "Count every mention in one pass, then sort with the stored original order.",
      time: "O(T + F log F)",
      space: "O(F)",
      pseudocode: [
        "feature_set = set(features)",
        "order = {feature: its index in features}",
        "freq = {}",
        "for r in responses:",
        "    for word in set(r.split()):        # duplicates in one response count once",
        "        if word in feature_set:",
        "            freq[word] += 1",
        "features.sort(key=lambda f: (-freq[f], order[f]))",
        "return features",
      ],
      code: `def sortFeatures(features, responses):
    feature_set = set(features)
    order = {f: i for i, f in enumerate(features)}
    freq = {}
    for r in responses:
        for word in set(r.split()):
            if word in feature_set:
                freq[word] = freq.get(word, 0) + 1
    features.sort(key=lambda f: (-freq.get(f, 0), order[f]))
    return features`,
      steps: [
        {
          title: "Features into a set",
          body:
            "Instead of searching a list, put the features in a set: `word in feature_set` is O(1) on average. This is the only structure the matching needs.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "feature_set",
              entries: [
                { key: "cooler", value: "feature" },
                { key: "lock", value: "feature" },
                { key: "touch", value: "feature" },
              ],
            },
          ],
        },
        {
          title: "Remember the original order",
          body:
            "`order` maps each feature to the index it had in the input. It is only needed for ties, but it must be captured before we sort.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "order",
              entries: [
                { key: "cooler", value: "0" },
                { key: "lock", value: "1" },
                { key: "touch", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Response 0: dedupe the words",
          body:
            "`set(r.split())` collapses duplicates: `['i','like','cooler','cooler']` becomes `{'i','like','cooler'}`. Both `cooler` cells are highlighted, yet the set holds it once.\n\nThis is exactly why a repeated word inside one response counts as one mention.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "responses[0]",
              values: ["i", "like", "cooler", "cooler"],
              states: { 2: "compare", 3: "compare" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "set(r.split())",
              entries: [
                { key: "i", value: "-" },
                { key: "like", value: "-" },
                { key: "cooler", value: "once", state: "found" },
              ],
            },
          ],
        },
        {
          title: "cooler is a feature → freq 1",
          body:
            "Check membership: `cooler` is in `feature_set`, so its counter goes up by one. Words that are not features are simply ignored.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "'cooler'",
              op: "in",
              right: "feature_set",
              result: "True",
              verdict: "match",
              verdictText: "freq['cooler'] += 1",
            },
            {
              kind: "hash",
              label: "freq",
              entries: [{ key: "cooler", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "Response 1: lock, touch match; cool doesn't",
          body:
            "`set(['lock','touch','cool'])` is checked word by word: `lock` and `touch` are features and each gets a 1, while `cool` is not in the set and is skipped.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "responses[1]", values: ["lock", "touch", "cool"], states: { 0: "found", 1: "found", 2: "muted" } },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "cooler", value: "1" },
                { key: "lock", value: "1", state: "new" },
                { key: "touch", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Response 2: touch → 2, locker ignored",
          body:
            "From `{'locker','like','touch'}` only `touch` is a feature, so it becomes 2. `locker` is left out even though it starts with `lock`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "responses[2]", values: ["locker", "like", "touch"], states: { 0: "muted", 2: "found" } },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "cooler", value: "1" },
                { key: "lock", value: "1" },
                { key: "touch", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sort with (-freq, order)",
          body:
            "One sort finishes it: `-freq` makes bigger counts come first, `order` resolves ties. All counts were computed once, so each feature is only touched by the sort now.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              label: "keys",
              items: [
                { name: "touch", value: "(-2, 2)", state: "found" },
                { name: "cooler", value: "(-1, 0)" },
                { name: "lock", value: "(-1, 1)" },
              ],
            },
          ],
        },
        {
          title: "Answer",
          body:
            "`['touch', 'cooler', 'lock']`. Every word of every response was processed once, so this is O(total words + F log F) - the expected solution.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: '["touch", "cooler", "lock"]', sub: "O(T + F log F) time · O(F) space" },
          ],
        },
      ],
    },
    {
      id: "bucket-sort",
      name: "Bucket by popularity",
      tagline: "Popularity is at most len(responses), so buckets replace the comparison sort.",
      time: "O(T + F + R)",
      space: "O(F + R)",
      pseudocode: [
        "feature_set = set(features)",
        "freq = {}",
        "for r in responses:",
        "    for word in set(r.split()):",
        "        if word in feature_set: freq[word] += 1",
        "buckets = [empty list for 0 .. len(responses)]",
        "for f in features:                    # original order inside each bucket",
        "    buckets[freq[f]].append(f)",
        "result = []",
        "for k from len(responses) down to 0:",
        "    result.extend(buckets[k])",
        "return result",
      ],
      code: `def sortFeatures(features, responses):
    feature_set = set(features)
    freq = {}
    for r in responses:
        for word in set(r.split()):
            if word in feature_set:
                freq[word] = freq.get(word, 0) + 1
    buckets = [[] for _ in range(len(responses) + 1)]
    for f in features:
        buckets[freq.get(f, 0)].append(f)
    result = []
    for k in range(len(responses), -1, -1):
        result.extend(buckets[k])
    return result`,
      steps: [
        {
          title: "Count mentions first",
          body:
            "Same one-pass counting as before: each distinct feature word in a response adds 1. Afterwards `freq` holds the popularity of every feature.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "cooler", value: "1" },
                { key: "lock", value: "1" },
                { key: "touch", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "One bucket per popularity",
          body:
            "A feature is counted at most once per response, so its popularity lies in `0..len(responses)` - here 0..3.\n\nAllocate four empty lists. Bucket `k` will hold the features with popularity exactly `k`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[]" },
                { key: "1", value: "[]" },
                { key: "2", value: "[]" },
                { key: "3", value: "[]" },
              ],
            },
            { kind: "vars", items: [{ name: "len(responses)", value: "3" }] },
          ],
        },
        {
          title: "cooler and lock share bucket 1",
          body:
            "Walk `features` **in their original order**: `cooler` goes to bucket 1, then `lock` is appended after it in the same bucket.\n\nThat append order is the tie-break - no index comparison needed later.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[]" },
                { key: "1", value: "[cooler, lock]", state: "new" },
                { key: "2", value: "[]" },
                { key: "3", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "touch lands in bucket 2",
          body:
            "`touch` has popularity 2, so it is appended to bucket 2. Buckets 0 and 3 stay empty.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "0", value: "[]", state: "muted" },
                { key: "1", value: "[cooler, lock]" },
                { key: "2", value: "[touch]", state: "new" },
                { key: "3", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Read from the top: bucket 2",
          body:
            "Scan `k` from 3 down to 0. Bucket 3 is empty, bucket 2 yields `touch`, so `result` starts as `['touch']`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "3", value: "[]", state: "muted" },
                { key: "2", value: "[touch]", state: "found" },
                { key: "1", value: "[cooler, lock]" },
                { key: "0", value: "[]" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[touch]" }] },
          ],
        },
        {
          title: "Then bucket 1, and bucket 0 is empty",
          body:
            "`extend` appends the whole bucket: `['touch'] + ['cooler','lock'] = ['touch','cooler','lock']`. Bucket 0 adds nothing.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "3", value: "[]", state: "muted" },
                { key: "2", value: "[touch]", state: "found" },
                { key: "1", value: "[cooler, lock]", state: "found" },
                { key: "0", value: "[]", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "[touch, cooler, lock]", state: "found" }] },
          ],
        },
        {
          title: "Answer",
          body:
            "`['touch', 'cooler', 'lock']`. No comparison sort: placing is O(1) per feature and reading is O(R) buckets, so O(T + F + R) overall.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: '["touch", "cooler", "lock"]', sub: "O(T + F + R) time · O(F + R) space" },
          ],
        },
      ],
    },
  ],
};
