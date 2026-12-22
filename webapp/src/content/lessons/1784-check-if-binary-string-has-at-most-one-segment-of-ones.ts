import type { Lesson } from "../../lib/types";

export const checkIfBinaryStringHasAtMostOneSegmentOfOnes: Lesson = {
  question: 1784,
  statement:
    "Given a binary string `s` without leading zeros, return `true` if `s` contains at most one contiguous segment of ones. Otherwise, return `false`.",
  example: {
    input: 's = "1001"',
    output: "false",
    explanation: "The ones at index 0 and index 3 are separated by zeros, so there are two segments.",
  },
  tags: ["String"],
  approaches: [
    {
      id: "count-runs",
      name: "Count the runs of ones",
      tagline: "Walk the string once, count every time a new run of ones starts, and allow at most one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "in_run = False",
        "for ch in s:",
        '    if ch == "1" and not in_run:',
        "        count += 1",
        "        in_run = True",
        '    elif ch == "0":',
        "        in_run = False",
        "return count <= 1",
      ],
      code: `def check_ones_segment(s):
    count, in_run = 0, False
    for ch in s:
        if ch == "1" and not in_run:
            count += 1
            in_run = True
        elif ch == "0":
            in_run = False
    return count <= 1`,
      steps: [
        {
          title: "Initialize count and in_run",
          body:
            "A **segment** is a maximal run of `1`s. The most literal plan: scan left to right and count how many times a run starts - the answer is `count <= 1`.\n\n`in_run` remembers whether we are inside a run right now. Nothing has been read yet, so `count = 0` and `in_run = False`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "in_run", value: "False" },
              ],
            },
          ],
        },
        {
          title: "s[0] = '1' starts a run",
          body:
            "Read the first character: `s[0] = '1'`, and `in_run` is false. The condition `ch == \"1\" and not in_run` is therefore **true** - this `1` begins a segment instead of continuing one.\n\nSo the body of the `if` will run: bump the counter and mark that we are inside a run.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'1'" },
                { name: "in_run", value: "False" },
                { name: "start of run?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count becomes 1",
          body:
            "The two updates happen: `count` becomes `0 + 1 = 1`, and `in_run` flips to `True`.\n\nFrom now on, more `1`s will not raise the count - only a fresh start after a zero will.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "visited" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "count grows by one" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "new" },
                { name: "in_run", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Zeros end the run",
          body:
            "Both of the next characters are `0`. For each one the `elif` branch matches and sets `in_run = False` - after the first zero we are already outside the run, and the second zero changes nothing.\n\n`count` stays at 1: a zero never starts a segment.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "visited", 1: "compare", 2: "compare" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'0'" },
                { name: "in_run", value: "False" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "s[3] = '1' starts another",
          body:
            "The last character is `1` again, and `in_run` is false thanks to the zeros. The condition is true a second time - this `1` cannot belong to the first segment, the zeros cut it off.\n\nA new run is about to be counted.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'1'" },
                { name: "in_run", value: "False" },
                { name: "start of run?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count becomes 2",
          body:
            "`count` grows `1 + 1 = 2`, and `in_run` becomes `True` once more.\n\nTwo separate starts mean two segments - one too many.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "visited" },
              pointers: [{ name: "ch", index: 3 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdictText: "a second run was counted" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2", state: "new" },
                { name: "in_run", value: "True" },
              ],
            },
          ],
        },
        {
          title: "2 segments: is count ≤ 1?",
          body:
            "The scan is finished and `count = 2`. The final line compares `2 <= 1`, which is **false**.\n\nHad the string been `\"110\"`, the second `1` would not start a run (we would still be inside the first), `count` would stay 1, and the comparison would be true.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "visited" },
            },
            {
              kind: "calc",
              left: "2",
              op: "≤",
              right: "1",
              result: "False",
              verdict: "too-big",
              verdictText: "2 runs is more than the 1 allowed",
            },
          ],
        },
        {
          title: "Return False",
          body:
            "Two segments of ones were found - at index 0 and index 3 - so the string does not have at most one segment. Return `False`.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "found", 1: "out", 2: "out", 3: "found" },
              caption: "two separate runs of ones",
            },
            { kind: "answer", label: "return", value: "False", sub: "count = 2 > 1" },
          ],
        },
      ],
    },
    {
      id: "trim-and-scan",
      name: "Trim the edges, scan the span",
      tagline: "Only the stretch between the first and last 1 can hide a gap - find it and look for a zero.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        'first = s.find("1")',
        'last = s.rfind("1")',
        "for i in range(first, last + 1):",
        '    if s[i] == "0":',
        "        return False",
        "return True",
      ],
      code: `def check_ones_segment(s):
    first = s.find("1")
    last = s.rfind("1")
    for i in range(first, last + 1):
        if s[i] == "0":
            return False
    return True`,
      steps: [
        {
          title: "Find the first 1",
          body:
            "Everything before the first `1` is zero and irrelevant; everything from it onward may matter. `s.find(\"1\")` scans from the left and stops at the first hit.\n\nFor `\"1001\"` that is index 0 (the constraints guarantee no leading zeros, but `find` would handle them anyway).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "active" },
              pointers: [{ name: "first", index: 0 }],
            },
            { kind: "vars", items: [{ name: "first", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Find the last 1",
          body:
            "`s.rfind(\"1\")` scans from the right and stops at the last hit - index 3 here.\n\nNow the key observation: outside `s[first..last]` everything is `0`. A second segment can only exist **inside** this span, as a zero between ones.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "found", 3: "active" },
              pointers: [
                { name: "first", index: 0, tone: "mint" },
                { name: "last", index: 3 },
              ],
              window: { from: 0, to: 3 },
              caption: "the span that must be gap-free",
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "0" },
                { name: "last", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Scan the span from 0",
          body:
            "The loop visits every index from `first` to `last` inclusive. Start at `i = 0`.\n\nWe are looking for one thing only: a `0` inside the span.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "range", value: "0..3" },
              ],
            },
          ],
        },
        {
          title: "s[0] = '1': keep going",
          body:
            "The character at `i = 0` is `1`, so the check `s[i] == \"0\"` fails and the loop simply moves on.\n\nNo decision yet - just a `1` that belongs to the first segment.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'1'" },
                { name: "is zero?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "s[1] = '0': a hole",
          body:
            "At `i = 1` the character is `0`. Since it sits **between** the first and last `1`, the ones on either side are disconnected - there are at least two segments.\n\nReturn `False` immediately; indices 2 and 3 are never checked.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'0'" },
                { name: "is zero?", value: "yes", state: "found" },
                { name: "action", value: "return False", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return False",
          body:
            "The span `\"1001\"` contains a zero, so the ones are not contiguous. For contrast, `\"110\"` has first = 0, last = 1 and span `\"11\"` - no zero - so it returns `True`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "found", 1: "out", 2: "muted", 3: "muted" },
              window: { from: 0, to: 3 },
            },
            { kind: "answer", label: "return", value: "False", sub: "a zero sits between the first and last 1" },
          ],
        },
      ],
    },
    {
      id: "zero-then-one",
      name: "Spot a 0 followed by a 1",
      tagline: "Once a zero appears, any later 1 must start a second segment - one pass, stop at once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "seen_zero = False",
        "for ch in s:",
        '    if ch == "0":',
        "        seen_zero = True",
        "    elif seen_zero:",
        "        return False",
        "return True",
      ],
      code: `def check_ones_segment(s):
    seen_zero = False
    for ch in s:
        if ch == "0":
            seen_zero = True
        elif seen_zero:
            return False
    return True`,
      steps: [
        {
          title: "One flag: seen_zero",
          body:
            "The optimal plan needs a single fact: has a `0` already appeared? If a `1` shows up **after** a zero, it must be a new segment, because the zero ended the previous one.\n\nStart with `seen_zero = False`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
            },
            { kind: "vars", items: [{ name: "seen_zero", value: "False" }] },
          ],
        },
        {
          title: "s[0] = '1': nothing yet",
          body:
            "First character is `1`. The `if` fails, and the `elif seen_zero` is also false because no zero has been seen.\n\nNothing happens - the leading run is still open.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'1'" },
                { name: "seen_zero", value: "False" },
                { name: "elif taken?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "s[1] = '0': first zero",
          body:
            "At index 1 the character is `0`, so the first branch is taken this time.\n\nThis is the moment the string could break: from here on, any `1` is suspicious.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "vars", items: [{ name: "ch", value: "'0'" }] },
          ],
        },
        {
          title: "seen_zero becomes True",
          body:
            "Remember the zero: `seen_zero` flips to `True`.\n\nThe next `0` at index 2 simply keeps it `True` - the flag only ever goes one way.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "ch", index: 2 }],
            },
            { kind: "vars", items: [{ name: "seen_zero", value: "True", state: "new" }] },
          ],
        },
        {
          title: "s[3] = '1' after a zero",
          body:
            "The last character is `1`, the `if` does not match, but `elif seen_zero` is now **true**. That `1` comes after zeros, so it starts a second segment.\n\nReturn `False` on the spot - no need to look further.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "muted", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "'1'" },
                { name: "seen_zero", value: "True" },
                { name: "action", value: "return False", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return False",
          body:
            "Exactly one `0 → 1` transition was found, which is the same as saying `\"01\" in s`. In Python the whole loop is the reference one-liner `return \"01\" not in s`.\n\nFor `\"110\"` there is no `01`, so the answer would be `True`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "1"],
              states: { 0: "muted", 1: "out", 2: "out", 3: "found" },
            },
            { kind: "answer", label: "return", value: "False", sub: "a 1 appears after a 0 → second segment" },
          ],
        },
      ],
    },
  ],
};
