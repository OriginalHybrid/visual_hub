import type { Lesson } from "../../lib/types";

const S = ["a", "b", "a", "b", "c", "b", "a", "c", "a", "d", "e", "f", "e", "g", "d", "e", "h", "i", "j", "h", "k", "l", "i", "j"];

export const partitionLabels: Lesson = {
  question: 763,
  statement:
    "You are given a string `s`. Split it into as many contiguous parts as possible so that every letter appears in at most one part. Return the sizes of the parts, in order from left to right.",
  example: {
    input: 's = "ababcbacadefegdehijhklij"',
    output: "[9, 7, 8]",
    explanation: 'The parts are "ababcbaca", "defegde" and "hijhklij" - each letter is confined to exactly one part.',
  },
  tags: ["String", "Greedy", "Hash Table"],
  approaches: [
    {
      id: "expand-until-closed",
      name: "Expand until closed",
      tagline: "Grow a part until every letter inside it has appeared for the last time - finding each last index on demand.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "parts = []",
        "start = 0",
        "end = 0",
        "for i in range(len(s)):",
        "    end = max(end, s.rfind(s[i]))",
        "    if i == end:",
        "        parts.append(end - start + 1)",
        "        start = end + 1",
        "return parts",
      ],
      code: `def partition_labels(s):
    parts = []
    start = 0
    end = 0
    for i in range(len(s)):
        end = max(end, s.rfind(s[i]))
        if i == end:
            parts.append(end - start + 1)
            start = end + 1
    return parts`,
      steps: [
        {
          title: "Start a part at index 0",
          body:
            "A part can only end after the **last occurrence** of every letter inside it. So walk the string with a candidate `end`: extend it whenever the current letter appears later, and close the part when `i` catches up with `end`.\n\nThis first version finds each last index on demand with `s.rfind(c)` - no table at all, just a fresh scan from the right.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "end", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'a' last appears at 8",
          body:
            "`s.rfind('a')` scans from the right and stops at index 8 - the arc shows that whole span.\n\nThe part must at least reach 8: `end = max(0, 8) = 8`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
              connectors: [{ from: 0, to: 8, label: "last a = 8", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "end", value: "max(0, 8) = 8", state: "active" }] },
          ],
        },
        {
          title: "i = 1: 'b' ends at 5 - no change",
          body:
            "`s.rfind('b') = 5`. That is inside the current end, so the part already covers it: `end = max(8, 5) = 8`.\n\nA letter whose last occurrence is earlier than `end` adds nothing.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
              connectors: [{ from: 1, to: 5, label: "last b = 5", tone: "muted" }],
            },
            { kind: "vars", items: [{ name: "end", value: "max(8, 5) = 8" }] },
          ],
        },
        {
          title: "i = 8 reaches end → part of 9",
          body:
            "At `i = 8` the letter is 'a' and its last index is 8, so `end` is still 8. Now `i == end`: nothing inside `s[0..8]` appears later, so the part is closed.\n\nLength `8 − 0 + 1 = 9`; the next part starts at 9.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
              pointers: [
                { name: "start", index: 9 },
                { name: "i", index: 8, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
              caption: "the closed part; start has moved to 9",
            },
            { kind: "calc", label: "part length = end − start + 1", left: "8 − 0", op: "+", right: "1", result: "9" },
            { kind: "vars", items: [{ name: "parts", value: "[9]" }] },
          ],
        },
        {
          title: "i = 9: 'd' reaches 14",
          body:
            "A new part begins at 9. `s.rfind('d') = 14`, so `end = max(8, 14) = 14` and the window jumps forward to cover d's last occurrence.\n\nThe old end 8 is harmless - `max` keeps the larger number.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 9: "active" },
              pointers: [
                { name: "start", index: 9 },
                { name: "i", index: 9, tone: "mint" },
              ],
              window: { from: 9, to: 14 },
              connectors: [{ from: 9, to: 14, label: "last d = 14", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "end", value: "max(8, 14) = 14", state: "active" }] },
          ],
        },
        {
          title: "i = 10: 'e' pushes end to 15",
          body:
            "`s.rfind('e') = 15` is past 14, so the part grows by one: `end = max(14, 15) = 15`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 10: "active" },
              pointers: [
                { name: "start", index: 9 },
                { name: "i", index: 10, tone: "mint" },
              ],
              window: { from: 9, to: 15 },
              connectors: [{ from: 10, to: 15, label: "last e = 15", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "end", value: "max(14, 15) = 15", state: "active" }] },
          ],
        },
        {
          title: "i = 15 reaches end → part of 7",
          body:
            "At `i = 15` the letter 'e' has its last occurrence right here, so `i == end = 15`. The second part is `s[9..15]`, length `15 − 9 + 1 = 7`.\n\nThe next part starts at 16.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 9: "found", 10: "found", 11: "found", 12: "found", 13: "found", 14: "found", 15: "found" },
              pointers: [
                { name: "start", index: 16 },
                { name: "i", index: 15, tone: "mint" },
              ],
              window: { from: 9, to: 15 },
              caption: "second part closed",
            },
            { kind: "calc", label: "part length = end − start + 1", left: "15 − 9", op: "+", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "parts", value: "[9, 7]" }] },
          ],
        },
        {
          title: "i = 16, 17, 18: h → 19, i → 22, j → 23",
          body:
            "Three letters in a row each extend the part: `h` ends at 19, `i` at 22, `j` at 23. After every lookup `end = max(end, last)`, so end climbs 19 → 22 → 23.\n\nNotice `j`: it appears at 18 and again at 23, so the part cannot close before 23.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 16: "active", 17: "active", 18: "active" },
              pointers: [
                { name: "start", index: 16 },
                { name: "i", index: 18, tone: "mint" },
              ],
              window: { from: 16, to: 23 },
              connectors: [
                { from: 16, to: 19, label: "h", tone: "amber" },
                { from: 17, to: 22, label: "i", tone: "amber" },
                { from: 18, to: 23, label: "j", tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "23", state: "active" }] },
          ],
        },
        {
          title: "i = 23 reaches end → part of 8",
          body:
            "k (20), l (21) and i (22) all end inside the window, so `end` stays 23 until `i = 23` ('j'). Length `23 − 16 + 1 = 8`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 16: "found", 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "found", 23: "found" },
              window: { from: 16, to: 23 },
              caption: "third part closed",
            },
            { kind: "calc", label: "part length = end − start + 1", left: "23 − 16", op: "+", right: "1", result: "8" },
            { kind: "vars", items: [{ name: "parts", value: "[9, 7, 8]" }] },
          ],
        },
        {
          title: "All parts found",
          body:
            "The loop ends and `parts = [9, 7, 8]`. Each part is as small as possible, so there are as many parts as possible.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "[9, 7, 8]", sub: "O(n²) time · O(1) space" }],
        },
      ],
    },
    {
      id: "merge-intervals",
      name: "Merge letter intervals",
      tagline: "Every letter is an interval [first, last]. Merge overlapping intervals - each merged block is one part.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "last = {c: i for i, c in enumerate(s)}",
        "intervals = [(first i of c, last[c]) for each new c]",
        "parts = []",
        "start, end = intervals[0]",
        "for lo, hi in intervals[1:]:",
        "    if lo <= end:          # overlaps the current part",
        "        end = max(end, hi)",
        "    else:                  # a gap: the part is closed",
        "        parts.append(end - start + 1)",
        "        start, end = lo, hi",
        "parts.append(end - start + 1)",
        "return parts",
      ],
      code: `def partition_labels(s):
    last = {c: i for i, c in enumerate(s)}
    intervals = []
    seen = set()
    for i, c in enumerate(s):
        if c not in seen:
            seen.add(c)
            intervals.append((i, last[c]))
    parts = []
    start, end = intervals[0]
    for lo, hi in intervals[1:]:
        if lo <= end:
            end = max(end, hi)
        else:
            parts.append(end - start + 1)
            start, end = lo, hi
    parts.append(end - start + 1)
    return parts`,
      steps: [
        {
          title: "The first part opens: [0, 8]",
          body:
            "Each letter occupies the interval `[first occurrence, last occurrence]`. Two letters whose intervals overlap can never live in different parts, so merging overlapping intervals gives exactly the partition.\n\nFirst interval: `a = [0, 8]`, so the part starts as `[0, 8]`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 8, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
              connectors: [
                { from: 0, to: 8, label: "a", tone: "amber" },
                { from: 1, to: 5, label: "b", tone: "muted" },
                { from: 4, to: 7, label: "c", tone: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "8", state: "active" },
                { key: "b", value: "5" },
                { key: "c", value: "7" },
              ],
            },
            { kind: "vars", items: [{ name: "part", value: "[0..8]" }] },
          ],
        },
        {
          title: "b = [1, 5] overlaps - end stays 8",
          body:
            "The next interval starts at 1, which is ≤ the current end 8, so it overlaps. Merge it: `end = max(8, 5) = 8`.\n\nNothing changes because b is entirely inside the part.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 8, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
              connectors: [
                { from: 0, to: 8, label: "a", tone: "muted" },
                { from: 1, to: 5, label: "b", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "8" },
                { key: "b", value: "5", state: "active" },
                { key: "c", value: "7" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "max(8, 5) = 8" }] },
          ],
        },
        {
          title: "c = [4, 7] overlaps - end stays 8",
          body:
            "`4 ≤ 8`, so c also overlaps: `end = max(8, 7) = 8`.\n\nAll three letters that appear in `s[0..8]` are now accounted for.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              pointers: [
                { name: "start", index: 0 },
                { name: "end", index: 8, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
              connectors: [
                { from: 0, to: 8, label: "a", tone: "muted" },
                { from: 4, to: 7, label: "c", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "8" },
                { key: "c", value: "7", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "max(8, 7) = 8" }] },
          ],
        },
        {
          title: "d = [9, 14]: 9 > 8 → close part 1",
          body:
            "The next interval starts at `lo = 9`, past the current `end = 8` - there is a gap, so no future interval can overlap this part. It is final.\n\nLength `8 − 0 + 1 = 9`, then start fresh with `start, end = 9, 14`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
              pointers: [
                { name: "start", index: 9 },
                { name: "end", index: 14, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
              connectors: [{ from: 9, to: 14, label: "d", tone: "amber" }],
            },
            { kind: "calc", label: "part length", left: "8 − 0", op: "+", right: "1", result: "9" },
            {
              kind: "hash",
              label: "last",
              entries: [{ key: "d", value: "14", state: "active" }],
            },
            { kind: "vars", items: [{ name: "parts", value: "[9]" }] },
          ],
        },
        {
          title: "e = [10, 15] overlaps → end = 15",
          body:
            "`10 ≤ 14`, so e overlaps d's interval. `end = max(14, 15) = 15` - the part grows by one.\n\nf = [11, 11] and g = [13, 13] come next and are both inside, so end stays 15.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              pointers: [
                { name: "start", index: 9 },
                { name: "end", index: 15, tone: "mint" },
              ],
              window: { from: 9, to: 15 },
              connectors: [
                { from: 9, to: 14, label: "d", tone: "muted" },
                { from: 10, to: 15, label: "e", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "d", value: "14" },
                { key: "e", value: "15", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "max(14, 15) = 15" }] },
          ],
        },
        {
          title: "h = [16, 19]: 16 > 15 → close part 2",
          body:
            "h starts at 16, one past the end 15 - another gap. Close the second part: `15 − 9 + 1 = 7`.\n\nOpen the third part with `start, end = 16, 19`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 9: "found", 10: "found", 11: "found", 12: "found", 13: "found", 14: "found", 15: "found" },
              pointers: [
                { name: "start", index: 16 },
                { name: "end", index: 19, tone: "mint" },
              ],
              window: { from: 9, to: 15 },
              connectors: [{ from: 16, to: 19, label: "h", tone: "amber" }],
            },
            { kind: "calc", label: "part length", left: "15 − 9", op: "+", right: "1", result: "7" },
            {
              kind: "hash",
              label: "last",
              entries: [{ key: "h", value: "19", state: "active" }],
            },
            { kind: "vars", items: [{ name: "parts", value: "[9, 7]" }] },
          ],
        },
        {
          title: "i = [17, 22] and j = [18, 23] merge in",
          body:
            "`17 ≤ 19` → `end = max(19, 22) = 22`. Then `18 ≤ 22` → `end = max(22, 23) = 23`.\n\nj occurs again at 23, so the third part is stretched all the way to the end of the string.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              pointers: [
                { name: "start", index: 16 },
                { name: "end", index: 23, tone: "mint" },
              ],
              window: { from: 16, to: 23 },
              connectors: [
                { from: 17, to: 22, label: "i", tone: "amber" },
                { from: 18, to: 23, label: "j", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "i", value: "22", state: "active" },
                { key: "j", value: "23", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "23" }] },
          ],
        },
        {
          title: "No interval left → close part 3",
          body:
            "k = [20, 20] and l = [21, 21] are inside [16, 23], so the loop ends with `end = 23`. The final part is appended outside the loop: `23 − 16 + 1 = 8`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 16: "found", 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "found", 23: "found" },
              window: { from: 16, to: 23 },
            },
            { kind: "calc", label: "part length", left: "23 − 16", op: "+", right: "1", result: "8" },
            { kind: "vars", items: [{ name: "parts", value: "[9, 7, 8]" }] },
          ],
        },
        {
          title: "Return [9, 7, 8]",
          body: "The merged intervals were exactly the three parts. Every letter was visited once, so the whole job is linear.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "[9, 7, 8]", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "last-index-greedy",
      name: "Last index + greedy",
      tagline: "Precompute where each letter ends once, then sweep: extend end, and cut when i reaches it.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "last = {c: i for i, c in enumerate(s)}",
        "parts = []",
        "start = end = 0",
        "for i, c in enumerate(s):",
        "    end = max(end, last[c])",
        "    if i == end:",
        "        parts.append(end - start + 1)",
        "        start = end + 1",
        "return parts",
      ],
      code: `def partition_labels(s):
    last = {c: i for i, c in enumerate(s)}
    parts = []
    start = end = 0
    for i, c in enumerate(s):
        end = max(end, last[c])
        if i == end:
            parts.append(end - start + 1)
            start = end + 1
    return parts`,
      steps: [
        {
          title: "One pass to record every last index",
          body:
            "The previous versions either rescanned the string or built interval pairs. The greedy view needs only one fact per letter: **where it ends**.\n\n`last` maps each letter to its final position. From now on every lookup is O(1).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "8" },
                { key: "b", value: "5" },
                { key: "c", value: "7" },
                { key: "d", value: "14" },
                { key: "e", value: "15" },
                { key: "f", value: "11" },
                { key: "g", value: "13" },
                { key: "h", value: "19" },
                { key: "i", value: "22" },
                { key: "j", value: "23" },
                { key: "k", value: "20" },
                { key: "l", value: "21" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'a' ends at 8 → end = 8",
          body:
            "Sweep left to right. For each letter, pull its last index out of the map and keep the running maximum.\n\n`last['a'] = 8`, so `end = max(0, 8) = 8`: the part cannot close before index 8.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 0, tone: "mint" },
                { name: "end", index: 8, tone: "accent" },
              ],
              window: { from: 0, to: 8 },
            },
            { kind: "hash", label: "last", entries: [{ key: "a", value: "8", state: "active" }] },
            { kind: "vars", items: [{ name: "end", value: "max(0, 8) = 8", state: "active" }] },
          ],
        },
        {
          title: "i = 1: 'b' ends at 5 → end stays 8",
          body:
            "`last['b'] = 5` and `max(8, 5) = 8`. The end does not move - b is already covered.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 1: "active" },
              pointers: [
                { name: "start", index: 0 },
                { name: "i", index: 1, tone: "mint" },
                { name: "end", index: 8, tone: "accent" },
              ],
              window: { from: 0, to: 8 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "a", value: "8" },
                { key: "b", value: "5", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "max(8, 5) = 8" }] },
          ],
        },
        {
          title: "i = 8 = end → cut, part = 9",
          body:
            "Between 2 and 7 every letter ends at or before 8, so `end` stayed 8. At `i = 8` the condition `i == end` is finally true: every letter in `s[0..8]` is finished.\n\nAppend `8 − 0 + 1 = 9` and move `start` to 9.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
              pointers: [
                { name: "start", index: 9 },
                { name: "i", index: 8, tone: "mint" },
              ],
              window: { from: 0, to: 8 },
            },
            { kind: "calc", label: "part length", left: "8 − 0", op: "+", right: "1", result: "9" },
            { kind: "vars", items: [{ name: "parts", value: "[9]" }] },
          ],
        },
        {
          title: "i = 9: 'd' ends at 14 → end = 14",
          body:
            "The new part starts at 9. `last['d'] = 14` beats the old end, so `end = max(8, 14) = 14`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 9: "active" },
              pointers: [
                { name: "start", index: 9 },
                { name: "i", index: 9, tone: "mint" },
                { name: "end", index: 14, tone: "accent" },
              ],
              window: { from: 9, to: 14 },
            },
            { kind: "hash", label: "last", entries: [{ key: "d", value: "14", state: "active" }] },
            { kind: "vars", items: [{ name: "end", value: "max(8, 14) = 14", state: "active" }] },
          ],
        },
        {
          title: "i = 10: 'e' ends at 15 → end = 15",
          body: "`last['e'] = 15` > 14, so the part stretches one more cell: `end = max(14, 15) = 15`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 10: "active" },
              pointers: [
                { name: "start", index: 9 },
                { name: "i", index: 10, tone: "mint" },
                { name: "end", index: 15, tone: "accent" },
              ],
              window: { from: 9, to: 15 },
            },
            { kind: "hash", label: "last", entries: [{ key: "e", value: "15", state: "active" }] },
            { kind: "vars", items: [{ name: "end", value: "max(14, 15) = 15", state: "active" }] },
          ],
        },
        {
          title: "i = 15 = end → cut, part = 7",
          body:
            "f, g and the second d all end inside the window, so `end` stayed 15 until `i = 15`. Append `15 − 9 + 1 = 7` and set `start = 16`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 9: "found", 10: "found", 11: "found", 12: "found", 13: "found", 14: "found", 15: "found" },
              pointers: [
                { name: "start", index: 16 },
                { name: "i", index: 15, tone: "mint" },
              ],
              window: { from: 9, to: 15 },
            },
            { kind: "calc", label: "part length", left: "15 − 9", op: "+", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "parts", value: "[9, 7]" }] },
          ],
        },
        {
          title: "i = 16..18: end climbs to 23",
          body:
            "`last['h'] = 19` → end = 19. `last['i'] = 22` → end = 22. `last['j'] = 23` → end = 23.\n\nThree lookups, three maxima - the last part now spans the rest of the string.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 16: "active", 17: "active", 18: "active" },
              pointers: [
                { name: "start", index: 16 },
                { name: "i", index: 18, tone: "mint" },
                { name: "end", index: 23, tone: "accent" },
              ],
              window: { from: 16, to: 23 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "h", value: "19" },
                { key: "i", value: "22" },
                { key: "j", value: "23", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "23" }] },
          ],
        },
        {
          title: "i = 23 = end → last part = 8",
          body:
            "k, l and i end inside, so the sweep reaches `i = 23` with `end = 23`. Append `23 − 16 + 1 = 8`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S,
              states: { 16: "found", 17: "found", 18: "found", 19: "found", 20: "found", 21: "found", 22: "found", 23: "found" },
              window: { from: 16, to: 23 },
            },
            { kind: "calc", label: "part length", left: "23 − 16", op: "+", right: "1", result: "8" },
            { kind: "vars", items: [{ name: "parts", value: "[9, 7, 8]" }] },
          ],
        },
        {
          title: "Return [9, 7, 8]",
          body:
            "One pass to build `last`, one pass to cut. Every letter is read and looked up a constant number of times - this is the optimal O(n) solution.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "[9, 7, 8]", sub: "O(n) time · O(k) space" }],
        },
      ],
    },
  ],
};
