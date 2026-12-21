import type { Lesson } from "../../lib/types";

export const magicalString: Lesson = {
  question: 481,
  statement:
    "A magical string `s` contains only `1` and `2`, and it describes itself: the lengths of its runs of equal characters, read left to right, spell out `s` again. It begins `1221121221221121122…`. Given an integer `n`, return how many `1`s appear in the first `n` characters of `s`.",
  example: {
    input: "n = 6",
    output: "3",
    explanation: 'The first six characters are "122112", which contains three 1s.',
  },
  tags: ["Two Pointers", "String", "Simulation"],
  approaches: [
    {
      id: "build-then-count",
      name: "Build, then count",
      tagline: "Grow the string by obeying its own characters, then scan the first n for 1s.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "s = [1, 2, 2]",
        "head = 2",
        "while len(s) < n:",
        "    nxt = 3 - s[-1]        # flips 1 <-> 2",
        "    s.extend([nxt] * s[head])",
        "    head += 1",
        "return s[:n].count(1)",
      ],
      code: `def magical_string(n):
    if n == 0:
        return 0
    s = [1, 2, 2]
    head = 2
    while len(s) < n:
        nxt = 3 - s[-1]
        s.extend([nxt] * s[head])
        head += 1
    return s[:n].count(1)`,
      steps: [
        {
          title: "Seed the string: 122",
          body:
            "The magical string starts `1, 2, 2`. Grouped into runs that is `1 | 22`: lengths 1 and 2 - exactly the first two characters. The string already describes its own beginning, and it keeps doing so forever.\n\nWe grow it left to right, reading run lengths back out of the string itself.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2],
              states: { 0: "found", 1: "found", 2: "active" },
              caption: "runs so far: 1 | 22 - lengths 1, 2",
            },
          ],
        },
        {
          title: "head = 2 reads a run length",
          body:
            "`head` is an index into `s` itself: `s[head]` says how many characters the next run has. At `head = 2`, `s[2] = 2` - the next run is two characters long.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2],
              states: { 2: "active" },
              pointers: [{ name: "head", index: 2 }],
            },
            { kind: "vars", items: [{ name: "head", value: "2" }] },
          ],
        },
        {
          title: "Next value: 3 − 2 = 1",
          body:
            "Runs alternate `1, 2, 1, 2, …` and the last character is 2. `3 - s[-1]` flips it: `3 - 2 = 1`.\n\nCompute the value first - only then append. The next run is made of 1s.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2],
              states: { 2: "compare" },
              caption: "s[-1] = 2",
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "nxt", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Append two 1s → 12211",
          body:
            "`s[head] = 2`, so two copies of `nxt = 1` are appended: `s` becomes `12211`, length 5. Since `5 < 6` the loop is not done yet.\n\nThe two new cells form one run of 1s.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1],
              states: { 3: "found", 4: "found" },
              caption: "len(s) = 5 < n = 6",
            },
          ],
        },
        {
          title: "Advance the reader: head = 3",
          body:
            "That run is finished, so `head` moves one step right. Now `s[3] = 1` describes the next run.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1],
              states: { 3: "active" },
              pointers: [{ name: "head", index: 3 }],
            },
          ],
        },
        {
          title: "Next value: 3 − 1 = 2",
          body: "The last character is now 1, so `3 - 1 = 2`: the next run is made of 2s.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1],
              states: { 4: "compare" },
              caption: "s[-1] = 1",
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "nxt", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Append one 2 → length 6",
          body:
            "`s[3] = 1`, so a single 2 is appended: `122112`. The length is now 6, and `6 < 6` is false - the while loop stops.\n\nA larger `n` would simply keep alternating runs until the string is long enough.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1, 2],
              states: { 5: "found" },
              caption: "len(s) = 6 = n → stop",
            },
          ],
        },
        {
          title: "Slice to n and count the 1s",
          body:
            "`s[:6]` is the whole string here: `122112`. Counting the 1s gives **3**.\n\nThat final scan is a second pass over the data - the next approaches fold it into the build itself.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s[:6]",
              values: [1, 2, 2, 1, 1, 2],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found", 4: "found", 5: "muted" },
            },
            { kind: "answer", label: "return", value: "3", sub: "three 1s at indices 0, 3, 4" },
          ],
        },
      ],
    },
    {
      id: "count-while-building",
      name: "Count while building",
      tagline: "Keep a running total of 1s as runs are appended, then drop the ones that landed past n.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "s = [1, 2, 2]",
        "ones, head = 1, 2",
        "while len(s) < n:",
        "    nxt = 3 - s[-1]",
        "    s.extend([nxt] * s[head])",
        "    if nxt == 1:",
        "        ones += s[head]",
        "    head += 1",
        "return ones - s[n:].count(1)",
      ],
      code: `def magical_string(n):
    if n == 0:
        return 0
    s = [1, 2, 2]
    ones, head = 1, 2
    while len(s) < n:
        nxt = 3 - s[-1]
        s.extend([nxt] * s[head])
        if nxt == 1:
            ones += s[head]
        head += 1
    return ones - s[n:].count(1)`,
      steps: [
        {
          title: "Start the running count",
          body:
            "Instead of counting at the end, track `ones` during the build. The seed `122` already contains one 1, so `ones = 1`; `head = 2` as before.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2],
              states: { 0: "found" },
              pointers: [{ name: "head", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ones", value: "1" },
                { name: "head", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Next value: 3 − 2 = 1",
          body:
            "The last character is 2, so `3 - s[-1] = 3 - 2 = 1`. The next run is made of 1s.\n\nAs always: compute the value before appending.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2],
              states: { 2: "compare" },
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "nxt", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Append two 1s → 12211",
          body:
            "`s[2] = 2` copies of 1 are appended, so the length becomes 5 - still less than 6.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1],
              states: { 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "The run is 1s → ones += 2",
          body:
            "Because `nxt == 1`, the new run contributes its full length: `ones = 1 + 2 = 3`. A run of 2s would skip this branch entirely.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "ones", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "ones", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Advance the reader: head = 3",
          body: "One run done - `head` moves right, and `s[3] = 1` describes the next run.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1],
              states: { 3: "active" },
              pointers: [{ name: "head", index: 3 }],
            },
          ],
        },
        {
          title: "Next value: 3 − 1 = 2",
          body: "The last character flipped to 1, so `3 - 1 = 2`: the next run is made of 2s.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1],
              states: { 4: "compare" },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Append one 2 → length 6",
          body:
            "`s[3] = 1`, so a single 2 is appended and the length reaches 6 = n. Since `nxt` is 2, `ones` is untouched - still 3.\n\nThe loop stops, but the string may have grown past `n` - the last run is always appended whole.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1, 2],
              states: { 5: "found" },
              caption: "len(s) = 6 = n",
            },
            {
              kind: "vars",
              items: [
                { name: "ones", value: "3" },
                { name: "len(s)", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Trim the overshoot",
          body:
            "Anything appended past `n` was counted in `ones` but does not belong to the answer. Here `s[6:]` is empty, so the correction is 0: `3 - 0 = 3`.\n\nFor `n = 4` the run of two 1s would overshoot by one, and this subtraction would remove it.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1, 2],
              states: { 0: "found", 3: "found", 4: "found", 1: "muted", 2: "muted", 5: "muted" },
              caption: "s[6:] is empty - nothing to subtract",
            },
            { kind: "answer", label: "return", value: "3", sub: "ones minus the 1s past n" },
          ],
        },
      ],
    },
    {
      id: "clip-at-n",
      name: "Clip at n",
      tagline: "Count as you build and never append more than n characters - no overshoot, no correction.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "s = [1, 2, 2]",
        "ones, head = 1, 2",
        "while len(s) < n:",
        "    nxt = 3 - s[-1]",
        "    take = min(s[head], n - len(s))",
        "    s.extend([nxt] * take)",
        "    if nxt == 1:",
        "        ones += take",
        "    head += 1",
        "return ones",
      ],
      code: `def magical_string(n):
    if n == 0:
        return 0
    s = [1, 2, 2]
    ones, head = 1, 2
    while len(s) < n:
        nxt = 3 - s[-1]
        take = min(s[head], n - len(s))
        s.extend([nxt] * take)
        if nxt == 1:
            ones += take
        head += 1
    return ones`,
      steps: [
        {
          title: "Never build past n",
          body:
            "Same running count, but each run is clipped to what is still missing: `take = min(s[head], n - len(s))`. The string then stops exactly at `n`, so nothing has to be corrected afterwards.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2],
              states: { 0: "found" },
              pointers: [{ name: "head", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ones", value: "1" },
                { name: "head", value: "2" },
                { name: "n", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Next value: 3 − 2 = 1",
          body: "The last character is 2, so `3 - 2 = 1`: this run is made of 1s.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2],
              states: { 2: "compare" },
            },
            { kind: "calc", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "How many fit? 6 − 3 = 3",
          body:
            "The run wants `s[head] = 2` characters and `n - len(s) = 6 - 3 = 3` slots remain. Both fit, so `take = min(2, 3) = 2`.\n\nThis `min` is the whole trick: it can only shrink a run, never let it run past `n`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2],
              states: { 2: "active" },
              pointers: [{ name: "head", index: 2 }],
            },
            { kind: "calc", label: "slots left", left: "6", op: "−", right: "3", result: "3" },
            { kind: "vars", items: [{ name: "take", value: "min(2, 3) = 2", state: "new" }] },
          ],
        },
        {
          title: "Append two 1s → 12211",
          body: "`[1] * 2` is appended, so the length becomes 5 - one slot is still free.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1],
              states: { 3: "found", 4: "found" },
              caption: "len(s) = 5 < n = 6",
            },
          ],
        },
        {
          title: "ones = 1 + 2 = 3",
          body: "The run was made of 1s, so exactly `take = 2` new 1s join the count.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "ones", left: "1", op: "+", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "ones", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Advance the reader: head = 3",
          body: "`head` moves to 3, where `s[3] = 1` describes the next run.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1],
              states: { 3: "active" },
              pointers: [{ name: "head", index: 3 }],
            },
          ],
        },
        {
          title: "Next value: 3 − 1 = 2",
          body: "The last character is 1, so `3 - 1 = 2`: the next run is made of 2s.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1],
              states: { 4: "compare" },
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "How many fit? 6 − 5 = 1",
          body:
            "Only `6 - 5 = 1` slot is left, and the run wants `s[3] = 1` character: `take = min(1, 1) = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1],
              states: { 3: "active" },
              pointers: [{ name: "head", index: 3 }],
            },
            { kind: "calc", label: "slots left", left: "6", op: "−", right: "5", result: "1" },
            { kind: "vars", items: [{ name: "take", value: "min(1, 1) = 1", state: "new" }] },
          ],
        },
        {
          title: "Append one 2 → length 6, stop",
          body:
            "`nxt` is 2, so `ones` is untouched. The length is now exactly 6 = n and the loop ends - the string never held a character we do not need.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: [1, 2, 2, 1, 1, 2],
              states: { 5: "found" },
              caption: "len(s) = n = 6 → loop ends",
            },
            {
              kind: "vars",
              items: [
                { name: "ones", value: "3" },
                { name: "len(s)", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Return ones = 3",
          body:
            "No correction step is needed - `ones` was only ever incremented by characters that really belong to the first `n`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "first 6 characters",
              values: [1, 2, 2, 1, 1, 2],
              states: { 0: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
