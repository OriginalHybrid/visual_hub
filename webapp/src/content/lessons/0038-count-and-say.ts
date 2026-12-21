import type { Lesson } from "../../lib/types";

export const countAndSay: Lesson = {
  question: 38,
  statement:
    'The count-and-say sequence starts with `"1"`: each later term describes the previous one by reading its runs of equal digits aloud - for every run write its length, then the digit. Given `n`, return the `n`th term.',
  example: {
    input: "n = 4",
    output: '"1211"',
    explanation: '"1" → "11" (one 1) → "21" (two 1s) → "1211" (one 2, one 1).',
  },
  tags: ["String"],
  approaches: [
    {
      id: "recursive-rebuild",
      name: "Recursive rebuild",
      tagline: "Follow the definition literally: term n is the encoded term n-1, counted with a nested loop.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        'if n == 1: return "1"',
        "prev = count_and_say(n - 1)",
        'out, i = "", 0',
        "while i < len(prev):",
        "    count = 1",
        "    while i + 1 < len(prev) and prev[i] == prev[i + 1]:",
        "        count += 1",
        "        i += 1",
        "    out += str(count) + prev[i]",
        "    i += 1",
        "return out",
      ],
      code: `def count_and_say(n):
    if n == 1:
        return "1"
    prev = count_and_say(n - 1)
    out, i = "", 0
    while i < len(prev):
        count = 1
        while i + 1 < len(prev) and prev[i] == prev[i + 1]:
            count += 1
            i += 1
        out += str(count) + prev[i]
        i += 1
    return out`,
      steps: [
        {
          title: "n = 4 is not the base case",
          body:
            "The definition is recursive: term 4 is the encoding of term 3, which is the encoding of term 2, and so on. `count_and_say(4)` calls `count_and_say(3)` and pauses until it comes back.\n\nEvery frame repeats that until the chain finally reaches `n = 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count_and_say", args: "n = 4", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "n == 1?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Base case: n = 1 → "1"',
          body:
            'The stack is four frames deep. The innermost call hits `n == 1` and returns the literal `"1"` without any loop.\n\nNow each waiting frame wakes up holding that string and encodes it.',
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count_and_say", args: "n = 1", state: "returning" },
                { name: "count_and_say", args: "n = 2", state: "waiting" },
                { name: "count_and_say", args: "n = 3", state: "waiting" },
                { name: "count_and_say", args: "n = 4", state: "waiting" },
              ],
            },
            { kind: "array", label: "returned", chars: true, values: ["1"], states: { 0: "found" } },
          ],
        },
        {
          title: 'Encode "1": one 1 → "11"',
          body:
            'The `n = 2` frame receives `prev = "1"`. It starts at `i = 0` with `count = 1`; there is no `prev[1]`, so the inner while never runs.\n\nAppend the count and the digit - `"1" + "1"` - so `out` becomes `"11"`.',
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count_and_say", args: "n = 2", state: "active" },
                { name: "count_and_say", args: "n = 3", state: "waiting" },
                { name: "count_and_say", args: "n = 4", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "prev",
              chars: true,
              values: ["1"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1" },
                { name: "out", value: '"11"', state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Encode "11": the run grows',
          body:
            'Now `prev = "11"`. With `i = 0` and `count = 1`, the inner while compares `prev[0]` with `prev[1]`: both are 1, so `count` becomes 2 and `i` slides to 1.\n\nThe next comparison would be `prev[1]` vs `prev[2]` - index 2 does not exist, so the run ends there.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "count_and_say", args: "n = 3", state: "active" },
                { name: "count_and_say", args: "n = 4", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "prev",
              chars: true,
              values: ["1", "1"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "compare neighbors",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "count 1 → 2, i → 1",
            },
          ],
        },
        {
          title: 'Emit "21"',
          body:
            'The run is over, so append `str(count) + prev[i]` = `"2" + "1"`: `out` is now `"21"` - term 3 of the sequence.\n\nThen `i` moves past the run and the outer while finds no more digits.',
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prev",
              chars: true,
              values: ["1", "1"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "i", value: "2" },
                { name: "out", value: '"21"', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Encode "21" → "1211"',
          body:
            'The last frame walks `prev = "21"`: the run of 2 becomes `"12"`, then the run of 1 becomes `"11"`. Concatenated: `"1211"`.\n\nEvery digit is read once per term, so encoding one term is linear in its length.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "count_and_say", args: "n = 4", state: "active" }],
            },
            {
              kind: "array",
              label: "prev",
              chars: true,
              values: ["2", "1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "runs",
              entries: [
                { key: "2", value: "×1" },
                { key: "1", value: "×1" },
              ],
            },
            { kind: "vars", items: [{ name: "out", value: '"1211"', state: "found" }] },
          ],
        },
        {
          title: 'Return "1211"',
          body: 'The outermost frame returns `out`: `"1211"` is the 4th term.',
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "count-and-say(4)",
              chars: true,
              values: ["1", "2", "1", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"1211"', sub: "1 → 11 → 21 → 1211" },
          ],
        },
      ],
    },
    {
      id: "iterative-groupby",
      name: "Iterative + groupby",
      tagline: "Build up from \"1\" and let itertools.groupby find the runs for you.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        'seq = "1"',
        "repeat n - 1 times:",
        "    parts = []",
        "    for ch, run in groupby(seq):",
        "        parts.append(str(len(run)) + ch)",
        '    seq = "".join(parts)',
        "return seq",
      ],
      code: `from itertools import groupby

def count_and_say(n):
    seq = "1"
    for _ in range(n - 1):
        parts = []
        for ch, run in groupby(seq):
            parts.append(str(len(list(run))) + ch)
        seq = "".join(parts)
    return seq`,
      steps: [
        {
          title: 'Start from term 1: "1"',
          body:
            'No recursion: keep the current term in `seq` and encode it `n - 1` times. For `n = 4` that is 3 rounds.\n\n`itertools.groupby` walks a string and yields one pair per run - the digit and an iterator over that run - exactly what "say what you see" needs.',
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "seq", chars: true, values: ["1"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "rounds left", value: "3" }] },
          ],
        },
        {
          title: "Round 1: a single run of 1",
          body:
            "`groupby(\"1\")` finds one run: digit `'1'`, length 1. `list(run)` consumes the iterator just to measure it.\n\nThe part is `str(1) + '1'` = `\"11\"`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "seq", chars: true, values: ["1"], states: { 0: "active" } },
            { kind: "hash", label: "runs", entries: [{ key: "1", value: "×1", state: "new" }] },
            { kind: "vars", items: [{ name: "parts", value: '["11"]', state: "new" }] },
          ],
        },
        {
          title: 'Join → seq = "11"',
          body: '`"".join(parts)` replaces `seq`. Round 1 is done, 2 rounds are left.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["1", "1"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "seq", value: '"11"', state: "found" },
                { name: "rounds left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Round 2: one run of two 1s",
          body: '`groupby("11")` yields a single run of length 2 → the part `"21"`. One round is left.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["1", "1"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "hash", label: "runs", entries: [{ key: "1", value: "×2" }] },
            { kind: "vars", items: [{ name: "parts", value: '["21"]' }] },
          ],
        },
        {
          title: "Round 3: two different runs",
          body:
            "`groupby(\"21\")` yields `('2', 1)` then `('1', 1)`, so the parts are `\"12\"` and `\"11\"`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["2", "1"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "runs",
              entries: [
                { key: "2", value: "×1" },
                { key: "1", value: "×1" },
              ],
            },
          ],
        },
        {
          title: 'Join → "1211"',
          body: 'The parts `"12"` and `"11"` join into `"1211"` - the output of the third and final round.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["1", "2", "1", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "seq", value: '"1211"', state: "found" }] },
          ],
        },
        {
          title: 'Return "1211"',
          body: "The loop has run `n - 1 = 3` times, so `seq` is the answer.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: '"1211"', sub: "groupby did the run detection" }],
        },
      ],
    },
    {
      id: "two-pointer-scan",
      name: "Two-pointer run scan",
      tagline: "One pass per term: j races to the end of the run, i jumps to j. No imports, no count variable.",
      time: "O(n · 2ⁿ)",
      space: "O(2ⁿ)",
      pseudocode: [
        'seq = "1"',
        "repeat n - 1 times:",
        "    out, i = [], 0",
        "    while i < len(seq):",
        "        j = i",
        "        while j < len(seq) and seq[j] == seq[i]:",
        "            j += 1",
        "        out.append(str(j - i) + seq[i])",
        "        i = j",
        '    seq = "".join(out)',
        "return seq",
      ],
      code: `def count_and_say(n):
    seq = "1"
    for _ in range(n - 1):
        out, i = [], 0
        while i < len(seq):
            j = i
            while j < len(seq) and seq[j] == seq[i]:
                j += 1
            out.append(str(j - i) + seq[i])
            i = j
        seq = "".join(out)
    return seq`,
      steps: [
        {
          title: "i marks the start of a run",
          body:
            'Trace the last round: `seq = "21"`. `i` points at the first unread digit and `j` will slide to the end of its run.\n\nEverything is decided by position - there is no `count` variable at all.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["2", "1"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "out", value: "[]" }] },
          ],
        },
        {
          title: "j starts at i",
          body:
            "Set `j = i = 0`. The inner while will compare `seq[j]` with `seq[i]` and advance `j` while they match.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["2", "1"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Scan the run: j → 1",
          body:
            "`seq[0] = '2'` equals `seq[0]`, so `j` becomes 1. Now `seq[1] = '1'` differs from `seq[0] = '2'` → stop.\n\nThe run is the half-open range `[0, 1)`, so its length is `j - i = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["2", "1"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "run length = j − i", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: 'Emit "12"',
          body: '`out.append(str(j - i) + seq[i])` = `"1" + "2"` → `out = ["12"]`.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["2", "1"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "out", value: '["12"]', state: "new" }] },
          ],
        },
        {
          title: "Jump i to j",
          body:
            "`i = j = 1`. The digit 2 is never examined again - `i` only moves forward, which is why the scan is linear.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["2", "1"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "Second run: j → 2",
          body:
            "`seq[1] = '1'` matches itself, so `j` moves to 2 and stops at the end of the string. Run length `2 - 1 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["2", "1"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "run length = j − i", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "j", value: "2" }] },
          ],
        },
        {
          title: 'Emit "11"',
          body:
            'Append the second run: `out = ["12", "11"]`. Every run of `"21"` has been described.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "seq",
              chars: true,
              values: ["2", "1"],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "out", value: '["12", "11"]', state: "found" }] },
          ],
        },
        {
          title: 'Join → "1211" and return',
          body:
            '`"".join(out)` = `"1211"`. After 3 rounds the loop ends and this final term is returned.\n\nThe O(n · 2ⁿ) bound is loose - terms actually grow by about 30% per round.',
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why this is the interview version",
            text: "i and j only move right, each digit is visited once per term, and there is no groupby iterator to consume or list to build per run.",
          },
          visual: [
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["1", "2", "1", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"1211"', sub: "O(n · 2ⁿ) time · O(2ⁿ) space" },
          ],
        },
      ],
    },
  ],
};
