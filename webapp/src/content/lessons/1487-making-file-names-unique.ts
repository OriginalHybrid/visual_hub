import type { Lesson } from "../../lib/types";

export const makingFileNamesUnique: Lesson = {
  question: 1487,
  statement:
    "You create one folder per minute, in order, requesting `names[i]`. If that exact name is taken, the system appends the smallest suffix `(k)` with `k >= 1` that is free. Return the real name of every folder created.",
  example: {
    input: 'names = ["gta", "gta(1)", "gta", "avalon"]',
    output: '["gta", "gta(1)", "gta(2)", "avalon"]',
    explanation: "The third request gta collides with both gta and gta(1), so it becomes gta(2).",
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "On every collision, retry (1), (2), (3)... against the set of used names.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "used = set(), result = []",
        "for name in names:",
        "    candidate, k = name, 1",
        "    while candidate in used:",
        '        candidate = name + "(" + k + ")"',
        "        k += 1",
        "    used.add(candidate)",
        "    result.append(candidate)",
        "return result",
      ],
      code: `def get_folder_names(names):
    used = set()
    result = []
    for name in names:
        candidate = name
        k = 1
        while candidate in used:
            candidate = f"{name}({k})"
            k += 1
        used.add(candidate)
        result.append(candidate)
    return result`,
      steps: [
        {
          title: "A set of taken names",
          body:
            "`used` remembers every folder name that already exists. For each request we start with `candidate = name` and `k = 1`, and only leave the while loop once the candidate is free.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
            },
            { kind: "hash", label: "used", entries: [], emptyHint: "no folders yet" },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "gta is free → create",
          body:
            "`candidate = gta`, `k = 1`. The while test `gta in used` fails at once - nothing is taken yet - so the loop body never runs.\n\nAdd it: `used = {gta}` and `result = [gta]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "used", entries: [{ key: "gta", value: "taken", state: "new" }] },
            {
              kind: "array",
              label: "result",
              values: ["gta"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "gta(1) is a different name",
          body:
            "The second request is literally `gta(1)` - a distinct string - so it is free even though `gta` exists. No suffix logic runs.\n\n`used = {gta, gta(1)}`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "gta", value: "taken" },
                { key: "gta(1)", value: "taken", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["gta", "gta(1)"],
              states: { 0: "visited", 1: "found" },
            },
          ],
        },
        {
          title: "gta again → build gta(1)",
          body:
            "`gta` is taken, so we try the next candidate: `k = 1` gives `gta(1)`.\n\nBut `gta(1)` was created a minute ago - still taken. `k` becomes 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "gta", value: "taken" },
                { key: "gta(1)", value: "taken", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "gta(1)", state: "active" },
                { name: "k", value: "2" },
              ],
            },
          ],
        },
        {
          title: "gta(1) taken → try gta(2)",
          body:
            "The while test on `gta(1)` fails, so we loop: `k = 2` builds `gta(2)`, and this one is not in `used`.\n\nEach failed attempt is one set lookup - that is the brute-force price.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "gta", value: "taken", state: "muted" },
                { key: "gta(1)", value: "taken", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "gta(2)", state: "new" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Create gta(2)",
          body:
            "`gta(2)` is free, so the loop exits and we record it: `used = {gta, gta(1), gta(2)}`.\n\nThe third folder finally has a name.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "gta", value: "taken" },
                { key: "gta(1)", value: "taken" },
                { key: "gta(2)", value: "taken", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["gta", "gta(1)", "gta(2)"],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
          ],
        },
        {
          title: "avalon is free",
          body:
            "One lookup: `avalon` is not in `used` → create it.\n\nFinal `result = [gta, gta(1), gta(2), avalon]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "gta", value: "taken" },
                { key: "gta(1)", value: "taken" },
                { key: "gta(2)", value: "taken" },
                { key: "avalon", value: "taken", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["gta", "gta(1)", "gta(2)", "avalon"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
          ],
        },
        {
          title: "Return the four names",
          body:
            "The result is built in order, one name per request.\n\nWorst case this rescans suffixes from 1 for every duplicate - with n copies of the same name that is 1 + 2 + ... + n = O(n²) lookups.",
          pseudoLine: 9,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "Where the quadratic blows up",
            text: "names = [a, a, ..., a] (n times): the k-th duplicate tries k suffixes, so the total is n(n+1)/2 set lookups.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[gta, gta(1), gta(2), avalon]",
              sub: "O(n²) worst case · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "counter",
      name: "Counter + set",
      tagline: "Remember the next suffix to try per name, and still check the used set - each retry is paid for once.",
      time: "O(n) amortized",
      space: "O(n)",
      pseudocode: [
        "count = Counter(), used = set(), result = []",
        "for name in names:",
        "    while True:",
        "        k = count[name]",
        '        candidate = name + "(" + k + ")" if k else name',
        "        count[name] = k + 1",
        "        if candidate not in used:",
        "            break",
        "    used.add(candidate)",
        "    result.append(candidate)",
        "return result",
      ],
      code: `from collections import Counter

def get_folder_names(names):
    count, used, result = Counter(), set(), []
    for name in names:
        while True:
            k = count[name]
            candidate = f"{name}({k})" if k else name
            count[name] = k + 1
            if candidate not in used:
                break
        used.add(candidate)
        result.append(candidate)
    return result`,
      steps: [
        {
          title: "A counter per requested name",
          body:
            "`count` remembers the next suffix to try for each name, and `used` still holds every created name.\n\n`Counter()` reads a missing key as 0 - no `if key in count` dance needed.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "missing key → 0" },
            { kind: "hash", label: "used", entries: [], emptyHint: "no folders yet" },
          ],
        },
        {
          title: "gta: k = 0 → bare name",
          body:
            "`k = count[gta] = 0`. Zero means no suffix yet, so `candidate = gta`.\n\nThen `count[gta]` becomes 1, and `gta` is free → created.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "gta", value: "1", state: "new" }] },
            { kind: "hash", label: "used", entries: [{ key: "gta", value: "taken", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "candidate", value: "gta" },
              ],
            },
          ],
        },
        {
          title: "gta(1): its own counter",
          body:
            "The key is the **whole requested name**: `gta(1)` reads 0 even though `gta` is already at 1.\n\n`candidate = gta(1)`, its counter becomes 1, free → created.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "gta", value: "1" },
                { key: "gta(1)", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "gta", value: "taken" },
                { key: "gta(1)", value: "taken", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "candidate", value: "gta(1)" },
              ],
            },
          ],
        },
        {
          title: "gta again: k = 1",
          body:
            "Now the counter pays off: `k = count[gta] = 1`, so the first candidate is `gta(1)` - no restart from 0.\n\n`count[gta]` becomes 2, but `gta(1)` is already used, so the loop continues.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [{ key: "gta", value: "2", state: "active" }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "gta", value: "taken" },
                { key: "gta(1)", value: "taken", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "candidate", value: "gta(1)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "k = 2 → gta(2) is free",
          body:
            "`k = 2` → `candidate = gta(2)` → `count[gta] = 3`. This candidate is not in `used`, so we break and add it.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [{ key: "gta", value: "3", state: "active" }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "gta", value: "taken" },
                { key: "gta(1)", value: "taken" },
                { key: "gta(2)", value: "taken", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "candidate", value: "gta(2)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "avalon: k = 0 → created",
          body:
            "No suffix needed: `avalon` is free, its counter goes 0 → 1.\n\n`result = [gta, gta(1), gta(2), avalon]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "names",
              values: ["gta", "gta(1)", "gta", "avalon"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "gta", value: "3" },
                { key: "gta(1)", value: "1" },
                { key: "avalon", value: "1", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "result",
              values: ["gta", "gta(1)", "gta(2)", "avalon"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
          ],
        },
        {
          title: "Return the names",
          body:
            "Each name's counter only moves forward, and every skipped suffix belongs to a distinct created folder - so the total work over the whole input is O(n), not O(n²).",
          pseudoLine: 11,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why keep the set?",
            text: "A pure counter breaks on [gta, gta(1), gta]: the counter for gta never learned that gta(1) exists. The set check catches it.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[gta, gta(1), gta(2), avalon]",
              sub: "O(n) amortized · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
