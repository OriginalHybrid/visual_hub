import type { Lesson } from "../../lib/types";

export const minDeletionsToMakeCharFrequenciesUnique: Lesson = {
  question: 1647,
  statement:
    "A string is good if no two characters in it have the same frequency. Given a string `s`, return the minimum number of characters you must delete to make `s` good. A frequency of 0 may be shared by any number of characters.",
  example: {
    input: 's = "aab"',
    output: "0",
    explanation: "The letters have frequencies 2 (a) and 1 (b) - already distinct, so nothing is deleted.",
  },
  tags: ["Hash Table", "String", "Greedy", "Sorting"],
  approaches: [
    {
      id: "delete-until-distinct",
      name: "Delete until distinct",
      tagline: "Do exactly what the problem says: while two letters share a count, delete one character and rescan.",
      time: "O(n²)",
      space: "O(k)",
      pseudocode: [
        "freq = count of each character",
        "deletions = 0",
        "while True:",
        "    seen = set(); dup = None",
        "    for (ch, f) in freq:",
        "        if f > 0 and f in seen: dup = ch; break",
        "        seen.add(f)",
        "    if dup is None: return deletions",
        "    freq[dup] -= 1; deletions += 1",
      ],
      code: `def min_deletions(s):
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    deletions = 0
    while True:
        seen = set()
        dup = None
        for ch, f in freq.items():
            if f > 0 and f in seen:
                dup = ch
                break
            seen.add(f)
        if dup is None:
            return deletions
        freq[dup] -= 1
        deletions += 1`,
      steps: [
        {
          title: "Count each character",
          body:
            "Tally how often each letter appears: `a → 3`, `b → 3`, `c → 2`. Those frequencies are all the loop ever looks at - the characters themselves stop mattering.\n\nTracing `aaabbbcc`: the example `aab` already has distinct frequencies (2 and 1) and returns 0 with no deletions, so a richer string shows the work.",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "notice",
            title: "What k means",
            text: "k is the number of distinct letters (at most 26). Each rescan costs O(k), which is why this repeated approach is bounded by O(n²) in the worst case.",
          },
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "a", value: "3" },
                { key: "b", value: "3" },
                { key: "c", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "deletions", value: "0" }] },
          ],
        },
        {
          title: "a = 3 goes into seen",
          body:
            "A pass begins with `seen = set()`. The first frequency, `a = 3`, is not in it, so 3 is remembered as taken.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "a", value: "3", state: "active" },
                { key: "b", value: "3" },
                { key: "c", value: "2" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "3", value: "from a", state: "new" }] },
          ],
        },
        {
          title: "b = 3 collides → dup = b",
          body:
            "Next is `b = 3`, and 3 is already in `seen` - a duplicate. The scan stops immediately and records the culprit: `dup = b`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "b", value: "3", state: "active" },
                { key: "c", value: "2", state: "muted" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "3", value: "from a", state: "found" }] },
            { kind: "vars", items: [{ name: "dup", value: "b" }] },
          ],
        },
        {
          title: "Delete one b → b = 2",
          body:
            "The only way to break the tie is to delete a character from one of the clashing letters: `b` drops to 2 and `deletions` grows by 1.\n\nFrequencies are now `3, 2, 2` - still not unique, so another pass is needed.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "a", value: "3" },
                { key: "b", value: "2", state: "new" },
                { key: "c", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "deletions", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Next pass: 2 vs 2",
          body:
            "Rescan from the top: `a = 3` and `b = 2` both enter `seen`, then `c = 2` hits the 2 that `b` claimed. `dup = c`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "a", value: "3", state: "muted" },
                { key: "b", value: "2", state: "found" },
                { key: "c", value: "2", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "3", value: "from a" },
                { key: "2", value: "from b" },
              ],
            },
            { kind: "vars", items: [{ name: "dup", value: "c" }] },
          ],
        },
        {
          title: "Delete one c → c = 1",
          body:
            "Lower `c` to 1 and count the deletion. Frequencies are now `3, 2, 1` - all different.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "a", value: "3" },
                { key: "b", value: "2" },
                { key: "c", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "deletions", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Clean pass → return 2",
          body:
            "One more pass finds no duplicate: 3, 2 and 1 are distinct, so `dup` stays `None` and the function returns `deletions = 2`.\n\nEach deletion removed exactly one character, so 2 is both what we did and the minimum.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "b", value: "2", state: "found" },
                { key: "c", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "no duplicate frequencies left" },
          ],
        },
      ],
    },
    {
      id: "sort-used-set",
      name: "Sort + used-frequency set",
      tagline: "Handle the biggest counts first and remember which frequencies are taken; lower a duplicate until it is free.",
      time: "O(n log n)",
      space: "O(k)",
      pseudocode: [
        "freq = count of each character",
        "counts = sorted frequencies, largest first",
        "used = set()",
        "deletions = 0",
        "for f in counts:",
        "    while f > 0 and f in used:",
        "        f -= 1",
        "        deletions += 1",
        "    used.add(f)",
        "return deletions",
      ],
      code: `def min_deletions(s):
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    counts = sorted(freq.values(), reverse=True)
    used = set()
    deletions = 0
    for f in counts:
        while f > 0 and f in used:
            f -= 1
            deletions += 1
        used.add(f)
    return deletions`,
      steps: [
        {
          title: "Count the characters",
          body:
            "For `ceabaacb`: `a → 3`, `b → 2`, `c → 2`, `e → 1`. Only the counts matter from here on.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "a", value: "3" },
                { key: "b", value: "2" },
                { key: "c", value: "2" },
                { key: "e", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Sort the counts, largest first",
          body:
            "Order the counts so the most demanding frequency is handled first: `[3, 2, 2, 1]`.\n\nWhy descending? A large count has room to drop into many free slots; a small count processed early would squat on the low frequencies that bigger ones need later.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [3, 2, 2, 1],
              caption: "sorted descending",
            },
            {
              kind: "vars",
              items: [
                { name: "used", value: "{}" },
                { name: "deletions", value: "0" },
              ],
            },
          ],
        },
        {
          title: "f = 3 → claim it",
          body:
            "`used` is empty, so the check `3 in used` fails and the while loop is skipped. Frequency 3 is now taken by `a`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [3, 2, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "f", index: 0 }],
            },
            { kind: "hash", label: "used", entries: [{ key: "3", value: "taken", state: "new" }] },
          ],
        },
        {
          title: "f = 2 → claim it too",
          body:
            "The next count is 2, and 2 is still free - `b` keeps its frequency of 2. `used` now holds `{3, 2}`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [3, 2, 2, 1],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "f", index: 1 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "3", value: "taken" },
                { key: "2", value: "taken", state: "new" },
              ],
            },
          ],
        },
        {
          title: "f = 2 again → 2 is taken",
          body:
            "The third count is also 2, and this time the check succeeds: 2 is in `used`. One character must go, so try the next lower frequency: `2 - 1 = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [3, 2, 2, 1],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "f", index: 2 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "2 is taken · deletions +1" },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "3", value: "taken" },
                { key: "2", value: "taken", state: "found" },
              ],
            },
          ],
        },
        {
          title: "1 is free → claim it",
          body:
            "`1` is not in `used`, so `c` settles on frequency 1. The while loop stops and 1 is recorded; `deletions` is already 1.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [3, 2, 2, 1],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "f", index: 2 }],
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "3", value: "taken" },
                { key: "2", value: "taken" },
                { key: "1", value: "taken", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "deletions", value: "1" }] },
          ],
        },
        {
          title: "f = 1 → drop to 0",
          body:
            "The last count is 1, but 1 is taken, so it drops to 0: one more deletion. At `f = 0` the condition `f > 0` stops the loop - frequency 0 is allowed to repeat forever, so 0 is the floor.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "counts",
              values: [3, 2, 2, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "f", index: 3 }],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "floor reached · stop" },
            { kind: "vars", items: [{ name: "deletions", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Return 2 deletions",
          body:
            "Final frequencies `3, 2, 1, 0` are pairwise distinct. Total deletions: `0 + 1 + 1 + 0 = 2`.\n\nEach count was lowered only while its target was occupied, so no deletion was wasted.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "final frequencies",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "b", value: "2", state: "found" },
                { key: "c", value: "1", state: "found" },
                { key: "e", value: "0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "one lowering per collision" },
          ],
        },
      ],
    },
    {
      id: "frequency-buckets",
      name: "Frequency buckets",
      tagline: "Group letters by how many share each count, then sweep counts from high to low pushing extras one bucket down.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "freq = count of each character",
        "bucket[f] = how many letters have frequency f",
        "deletions = 0",
        "for f from max frequency down to 1:",
        "    if bucket[f] > 1:",
        "        extra = bucket[f] - 1",
        "        deletions += extra",
        "        bucket[f - 1] += extra",
        "return deletions",
      ],
      code: `def min_deletions(s):
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    bucket = [0] * (max(freq.values()) + 1)
    for f in freq.values():
        bucket[f] += 1
    deletions = 0
    for f in range(len(bucket) - 1, 0, -1):
        if bucket[f] > 1:
            extra = bucket[f] - 1
            deletions += extra
            bucket[f - 1] += extra
    return deletions`,
      steps: [
        {
          title: "Count the characters",
          body:
            "Back to `aaabbbcc`: `a → 3`, `b → 3`, `c → 2`. The maximum frequency is 3, which decides how big the bucket array must be.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "a", value: "3" },
                { key: "b", value: "3" },
                { key: "c", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "max frequency", value: "3" }] },
          ],
        },
        {
          title: "Fill the buckets",
          body:
            "`bucket[f]` counts how many letters currently have frequency `f`. Two letters have 3 (`a`, `b`) and one has 2 (`c`), so `bucket = [0, 0, 1, 2]`.\n\nIndex 0 is ignored - frequency 0 is always allowed to repeat.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 0, 1, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "active", 3: "active" },
              caption: "bucket[f] = letters with frequency f",
            },
            {
              kind: "vars",
              items: [
                { name: "bucket[3]", value: "2 letters (a, b)" },
                { name: "bucket[2]", value: "1 letter (c)" },
              ],
            },
          ],
        },
        {
          title: "f = 3: two letters collide",
          body:
            "Sweep from the highest frequency down. `bucket[3] = 2` means two letters want frequency 3 - only one may keep it.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 0, 1, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 3: "active" },
              pointers: [{ name: "f", index: 3 }],
            },
            { kind: "vars", items: [{ name: "bucket[3]", value: "2" }] },
          ],
        },
        {
          title: "extra = 2 − 1 = 1",
          body:
            "How many letters must move? All but one: `extra = bucket[f] - 1 = 1`. Each of them will cost exactly one deletion.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 0, 1, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 3: "active" },
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "one letter must move down" },
          ],
        },
        {
          title: "Push the extra down a level",
          body:
            "Move that letter from frequency 3 to 2: `bucket[2]` goes from 1 to 2, and `deletions` becomes 1.\n\nBecause we sweep downward, the bucket we just fed will be processed next.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 0, 2, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "compare", 3: "muted" },
              pointers: [{ name: "f", index: 3 }],
            },
            { kind: "vars", items: [{ name: "deletions", value: "1", state: "new" }] },
          ],
        },
        {
          title: "f = 2: two letters again",
          body:
            "Now `bucket[2] = 2` - the pushed letter joined `c`. Again one letter is one too many, so again `extra = 2 - 1 = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 0, 2, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 2: "active", 3: "muted" },
              pointers: [{ name: "f", index: 2 }],
            },
            { kind: "vars", items: [{ name: "extra", value: "1" }] },
          ],
        },
        {
          title: "Push down to 1",
          body:
            "`bucket[1]` goes from 0 to 1 and `deletions` becomes 2. No letter is left sharing frequency 2 with `c`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 1, 2, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "compare", 2: "muted" },
              pointers: [{ name: "f", index: 2 }],
            },
            { kind: "vars", items: [{ name: "deletions", value: "2", state: "new" }] },
          ],
        },
        {
          title: "f = 1: nothing to fix",
          body:
            "`bucket[1] = 1`, so the `if` is skipped - a single letter at frequency 1 is fine. The sweep is over.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 1, 2, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "found", 2: "muted", 3: "muted" },
              pointers: [{ name: "f", index: 1 }],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Every collision was resolved by pushing letters down, one deletion each: `1 + 1 = 2`.\n\nNo sorting is needed - a single sweep over the buckets is enough, which makes this the O(n) approach.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "bucket",
              values: [0, 1, 2, 2],
              indexLabels: [0, 1, 2, 3],
              states: { 1: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "one sweep, no sort" },
          ],
        },
      ],
    },
  ],
};
