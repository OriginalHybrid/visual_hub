import type { Lesson } from "../../lib/types";

export const subdomainVisitCount: Lesson = {
  question: 811,
  statement:
    "A count-paired domain is a string like `9001 discuss.leetcode.com`: a visit count, a space, then a domain. Visiting `discuss.leetcode.com` implicitly visits every parent domain too - `leetcode.com` and `com`. Given an array of count-paired domains, return the total count for every subdomain, formatted the same way, in any order.",
  example: {
    input: 'cpdomains = ["9001 discuss.leetcode.com"]',
    output: '["9001 leetcode.com", "9001 discuss.leetcode.com", "9001 com"]',
    explanation:
      "The 9001 visits count for discuss.leetcode.com and for each of its parents. The order of the output does not matter.",
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "list-linear-search",
      name: "List + linear search",
      tagline: "Collect [domain, count] pairs in a list and scan it for every suffix.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "results = []                     # [domain, count] pairs",
        "for entry in cpdomains:",
        "    count, domain = entry.split()",
        "    count = int(count)",
        "    frags = domain.split('.')",
        "    for i in range(len(frags)):",
        "        sub = '.'.join(frags[i:])",
        "        for pair in results:",
        "            if pair[0] == sub:",
        "                pair[1] += count",
        "                break",
        "        else:",
        "            results.append([sub, count])",
        "return [f'{c} {d}' for d, c in results]",
      ],
      code: `def subdomain_visits(cpdomains):
    results = []                       # [domain, count] pairs
    for entry in cpdomains:
        count, domain = entry.split()
        count = int(count)
        frags = domain.split('.')
        for i in range(len(frags)):
            sub = '.'.join(frags[i:])
            for pair in results:
                if pair[0] == sub:
                    pair[1] += count
                    break
            else:
                results.append([sub, count])
    return [f"{c} {d}" for d, c in results]`,
      steps: [
        {
          title: "Split the first entry",
          body:
            "Each entry packs a count and a domain into one string: `entry.split()` gives `count = \"9001\"` and `domain = \"discuss.leetcode.com\"`. The next line converts the count to the integer 9001.\n\nWe trace two entries - the example plus `50 leetcode.com` - so a repeated subdomain actually merges.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cpdomains",
              values: ["9001 discuss.leetcode.com", "50 leetcode.com"],
              states: { 0: "active" },
              indexLabels: [0, 1],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "9001" },
                { name: "domain", value: "discuss.leetcode.com" },
              ],
            },
          ],
        },
        {
          title: "Fragments of the domain",
          body:
            "`domain.split('.')` cuts at every dot: `[\"discuss\", \"leetcode\", \"com\"]`.\n\nEvery subdomain we must count is a suffix of this list, joined back with dots.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "frags",
              values: ["discuss", "leetcode", "com"],
              indexLabels: [0, 1, 2],
            },
            { kind: "vars", items: [{ name: "len(frags)", value: "3" }] },
          ],
        },
        {
          title: "i = 0 → the whole domain",
          body:
            "`frags[0:]` is all three fragments, so the suffix joins to the full domain `discuss.leetcode.com`.\n\nThe list `results` is still empty - the lookup that follows has nothing to compare against.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "frags",
              values: ["discuss", "leetcode", "com"],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "results", entries: [], emptyHint: "empty - the lookup will miss" },
            { kind: "vars", items: [{ name: "sub", value: "discuss.leetcode.com" }] },
          ],
        },
        {
          title: "Lookup misses → append",
          body:
            "The inner scan compares against 0 stored pairs, so no match is possible. The `else` branch appends `[\"discuss.leetcode.com\", 9001]`.\n\nNotice the cost: a list has no index, so finding a domain later means comparing row by row.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "results",
              entries: [{ key: "discuss.leetcode.com", value: "9001", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "comparisons", value: "0" },
                { name: "stored pairs", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 1, 2 → two more misses",
          body:
            "`leetcode.com` scans 1 pair and `com` scans 2 - neither is found, so both are appended. After entry 1 the list holds 3 pairs.\n\nThat is 0 + 1 + 2 = 3 comparisons for 3 suffixes; the quadratic growth starts right here.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "results",
              entries: [
                { key: "discuss.leetcode.com", value: "9001" },
                { key: "leetcode.com", value: "9001", state: "new" },
                { key: "com", value: "9001", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "comparisons", value: "0 + 1 + 2 = 3" }] },
          ],
        },
        {
          title: "Second entry arrives",
          body:
            "Now the second entry is parsed: `count = 50`, and its domain is `leetcode.com`.\n\nBoth of its suffixes already exist in the list, so from here every lookup ends in a hit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cpdomains",
              values: ["9001 discuss.leetcode.com", "50 leetcode.com"],
              states: { 0: "visited", 1: "active" },
              indexLabels: [0, 1],
            },
            { kind: "vars", items: [{ name: "count", value: "50" }] },
          ],
        },
        {
          title: "i = 0 → leetcode.com",
          body:
            "`frags` is now `[\"leetcode\", \"com\"]`, and `frags[0:]` joins to `leetcode.com` - a domain we stored a moment ago.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "frags",
              values: ["leetcode", "com"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "sub", value: "leetcode.com" }] },
          ],
        },
        {
          title: "Scan matches the second pair",
          body:
            "The scan compares `discuss.leetcode.com` (no) and then `leetcode.com` (yes) - 2 comparisons before the hit. The matching row is highlighted and `break` stops the scan.\n\nThe count itself is not touched yet; it is read into `pair[1]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "results",
              entries: [
                { key: "discuss.leetcode.com", value: "9001", state: "muted" },
                { key: "leetcode.com", value: "9001", state: "found" },
                { key: "com", value: "9001" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "comparisons", value: "2" },
                { name: "pair[1]", value: "9001" },
                { name: "count", value: "50" },
              ],
            },
          ],
        },
        {
          title: "9001 + 50 = 9051",
          body:
            "`pair[1] += count` replaces the old count with the sum: 9001 + 50 = 9051.\n\nThe merge itself is cheap - it is finding the row that costs comparisons.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "9001", op: "+", right: "50", result: "9051" },
            {
              kind: "hash",
              label: "results",
              entries: [
                { key: "discuss.leetcode.com", value: "9001", state: "muted" },
                { key: "leetcode.com", value: "9051", state: "found" },
                { key: "com", value: "9001" },
              ],
            },
          ],
        },
        {
          title: "com merges too",
          body:
            "The last suffix is `com`. The scan walks past two rows and matches the third, then stores 9001 + 50 = 9051.\n\nEvery suffix of the second entry was merged - that is exactly what the problem asks for.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "9001", op: "+", right: "50", result: "9051" },
            {
              kind: "hash",
              label: "results",
              entries: [
                { key: "discuss.leetcode.com", value: "9001" },
                { key: "leetcode.com", value: "9051" },
                { key: "com", value: "9051", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Format and return",
          body:
            "The final comprehension turns each pair into a `\"count domain\"` string. Any order is accepted.\n\nWith only the original example entry, all three counts would still be 9001.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["9001 discuss.leetcode.com", "9051 leetcode.com", "9051 com"]',
              sub: "order does not matter",
            },
          ],
        },
      ],
    },
    {
      id: "strip-labels",
      name: "Strip labels one by one",
      tagline: "Keep the domain as one string and cut off the leftmost label until nothing is left.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "for entry in cpdomains:",
        "    count, domain = entry.split()",
        "    count = int(count)",
        "    while domain:",
        "        counts[domain] = counts.get(domain, 0) + count",
        "        domain = domain.partition('.')[2]",
        "return [f'{c} {d}' for d, c in counts.items()]",
      ],
      code: `def subdomain_visits(cpdomains):
    counts = {}
    for entry in cpdomains:
        count, domain = entry.split()
        count = int(count)
        while domain:
            counts[domain] = counts.get(domain, 0) + count
            domain = domain.partition('.')[2]
    return [f"{c} {d}" for d, c in counts.items()]`,
      steps: [
        {
          title: "Store the full domain",
          body:
            "`counts.get(\"discuss.leetcode.com\", 0)` returns 0 because the dict is empty, so the stored count is 0 + 9001 = 9001.\n\nThe domain is still one whole string - nothing was split.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "domain as labels",
              values: ["discuss", "leetcode", "com"],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 2 },
              caption: "visual only - the code keeps one string",
            },
            { kind: "calc", label: "counts.get(...) + count", left: "0", op: "+", right: "9001", result: "9001" },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "discuss.leetcode.com", value: "9001", state: "new" }],
            },
          ],
        },
        {
          title: "Chop the first label",
          body:
            "`domain.partition('.')` returns `(\"discuss\", \".\", \"leetcode.com\")`. We keep only the third part, so `domain` becomes `leetcode.com`.\n\nExactly one dot disappears per iteration - the loop can never get stuck.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "domain as labels",
              values: ["discuss", "leetcode", "com"],
              states: { 0: "out", 1: "active", 2: "active" },
              pointers: [{ name: "start", index: 1 }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "chopped", value: "discuss" },
                { name: "domain", value: "leetcode.com", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Store leetcode.com",
          body: "`counts.get(\"leetcode.com\", 0)` is still 0 → 0 + 9001 = 9001.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "9001", result: "9001" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "discuss.leetcode.com", value: "9001" },
                { key: "leetcode.com", value: "9001", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Chop again → com",
          body:
            "`\"leetcode.com\".partition('.')` gives `(\"leetcode\", \".\", \"com\")`, so `domain` is now `com`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "domain as labels",
              values: ["discuss", "leetcode", "com"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "start", index: 2 }],
              window: { from: 2, to: 2 },
            },
            { kind: "vars", items: [{ name: "domain", value: "com", state: "active" }] },
          ],
        },
        {
          title: "Store com",
          body: "The shortest suffix is stored the same way: 0 + 9001 = 9001.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "9001", result: "9001" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "discuss.leetcode.com", value: "9001" },
                { key: "leetcode.com", value: "9001" },
                { key: "com", value: "9001", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Chop → empty, loop ends",
          body:
            "`\"com\".partition('.')` is `(\"com\", \"\", \"\")`, so `domain` becomes the empty string and `while domain` stops.\n\nA domain with 3 labels produced exactly 3 iterations.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "domain as labels",
              values: ["discuss", "leetcode", "com"],
              states: { 0: "out", 1: "out", 2: "out" },
              caption: "no labels left",
            },
            { kind: "vars", items: [{ name: "domain", value: "\"\"", state: "muted" }] },
          ],
        },
        {
          title: "Second entry: 50 leetcode.com",
          body:
            "`count = 50`, `domain = \"leetcode.com\"`. The first suffix to store is the domain itself - and this time the dict already has it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cpdomains",
              values: ["9001 discuss.leetcode.com", "50 leetcode.com"],
              states: { 0: "visited", 1: "active" },
              indexLabels: [0, 1],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "50" },
                { name: "domain", value: "leetcode.com" },
              ],
            },
          ],
        },
        {
          title: "leetcode.com: 9001 + 50",
          body:
            "`counts.get(\"leetcode.com\", 0)` now returns 9001 → 9001 + 50 = 9051.\n\nThe dict finds the row instantly - no scan.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "9001", op: "+", right: "50", result: "9051" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "discuss.leetcode.com", value: "9001" },
                { key: "leetcode.com", value: "9051", state: "found" },
                { key: "com", value: "9001" },
              ],
            },
          ],
        },
        {
          title: "Chop → com: 9001 + 50",
          body:
            "The next partition leaves `com`, which also holds 9001 → 9001 + 50 = 9051. Then the chop yields `\"\"` and the loop ends.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "9001", op: "+", right: "50", result: "9051" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "discuss.leetcode.com", value: "9001" },
                { key: "leetcode.com", value: "9051" },
                { key: "com", value: "9051", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Format every pair",
          body:
            "One comprehension turns the dict into count-paired strings. Every label of every domain is visited once, and each visit costs O(1) dict work.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["9001 discuss.leetcode.com", "9051 leetcode.com", "9051 com"]',
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "split-and-count",
      name: "Split and count",
      tagline: "Split each domain once, join every suffix, and let a Counter accumulate the totals.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "counter = Counter()",
        "for entry in cpdomains:",
        "    count, domain = entry.split()",
        "    count = int(count)",
        "    frags = domain.split('.')",
        "    for i in range(len(frags)):",
        "        counter['.'.join(frags[i:])] += count",
        "return [f'{c} {d}' for d, c in counter.items()]",
      ],
      code: `from collections import Counter

def subdomain_visits(cpdomains):
    counter = Counter()
    for entry in cpdomains:
        count, domain = entry.split()
        count = int(count)
        frags = domain.split('.')
        for i in range(len(frags)):
            counter['.'.join(frags[i:])] += count
    return [f"{c} {d}" for d, c in counter.items()]`,
      steps: [
        {
          title: "Parse the entry",
          body:
            "`entry.split()` separates the visit count from the domain. Every later suffix is derived from these two pieces.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cpdomains",
              values: ["9001 discuss.leetcode.com", "50 leetcode.com"],
              states: { 0: "active" },
              indexLabels: [0, 1],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "9001" },
                { name: "domain", value: "discuss.leetcode.com" },
              ],
            },
          ],
        },
        {
          title: "Split into fragments",
          body:
            "`domain.split('.')` gives `[\"discuss\", \"leetcode\", \"com\"]`. A `Counter` is a dict that returns 0 for keys it has never seen, so no `if key in counter` check is needed.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "frags",
              values: ["discuss", "leetcode", "com"],
              indexLabels: [0, 1, 2],
            },
            { kind: "hash", label: "counter", entries: [], emptyHint: "starts empty" },
          ],
        },
        {
          title: "i = 0 → discuss.leetcode.com",
          body:
            "`frags[0:]` joins to the full domain. `counter[...]` is 0 for a new key, so the new count is 0 + 9001 = 9001.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "frags",
              values: ["discuss", "leetcode", "com"],
              states: { 0: "active", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "0", op: "+", right: "9001", result: "9001" },
            {
              kind: "hash",
              label: "counter",
              entries: [{ key: "discuss.leetcode.com", value: "9001", state: "new" }],
            },
          ],
        },
        {
          title: "i = 1 → leetcode.com",
          body:
            "`frags[1:]` = `[\"leetcode\", \"com\"]` joins to `leetcode.com` - another fresh key: 0 + 9001 = 9001.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "frags",
              values: ["discuss", "leetcode", "com"],
              states: { 0: "out", 1: "active", 2: "visited" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", left: "0", op: "+", right: "9001", result: "9001" },
            {
              kind: "hash",
              label: "counter",
              entries: [
                { key: "discuss.leetcode.com", value: "9001" },
                { key: "leetcode.com", value: "9001", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2 → com",
          body:
            "The last suffix is just `com`: 0 + 9001 = 9001. Entry 1 is fully counted.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "frags",
              values: ["discuss", "leetcode", "com"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", left: "0", op: "+", right: "9001", result: "9001" },
            {
              kind: "hash",
              label: "counter",
              entries: [
                { key: "discuss.leetcode.com", value: "9001" },
                { key: "leetcode.com", value: "9001" },
                { key: "com", value: "9001", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second entry: 50 leetcode.com",
          body:
            "`count = 50` and `frags = [\"leetcode\", \"com\"]`. The suffixes overlap with entry 1, so the Counter will add to existing keys.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cpdomains",
              values: ["9001 discuss.leetcode.com", "50 leetcode.com"],
              states: { 0: "visited", 1: "active" },
              indexLabels: [0, 1],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "50" },
                { name: "frags", value: "[leetcode, com]" },
              ],
            },
          ],
        },
        {
          title: "i = 0 → 9001 + 50",
          body:
            "`counter[\"leetcode.com\"]` already holds 9001, so the assignment adds 50: 9001 + 50 = 9051.\n\nThat single `+=` line is the whole aggregation.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "frags",
              values: ["leetcode", "com"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", left: "9001", op: "+", right: "50", result: "9051" },
            {
              kind: "hash",
              label: "counter",
              entries: [
                { key: "discuss.leetcode.com", value: "9001" },
                { key: "leetcode.com", value: "9051", state: "found" },
                { key: "com", value: "9001" },
              ],
            },
          ],
        },
        {
          title: "i = 1 → com: 9001 + 50",
          body:
            "The suffix `com` merges the same way: 9001 + 50 = 9051.\n\nEvery entry is split once, and every suffix is joined and counted once - O(n) total work.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "frags",
              values: ["leetcode", "com"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 1 },
            },
            { kind: "calc", left: "9001", op: "+", right: "50", result: "9051" },
            {
              kind: "hash",
              label: "counter",
              entries: [
                { key: "discuss.leetcode.com", value: "9001" },
                { key: "leetcode.com", value: "9051" },
                { key: "com", value: "9051", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Format the Counter",
          body:
            "The final comprehension renders every key back as `\"count domain\"`. Counter order is insertion order, and LeetCode accepts any order.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["9001 discuss.leetcode.com", "9051 leetcode.com", "9051 com"]',
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
