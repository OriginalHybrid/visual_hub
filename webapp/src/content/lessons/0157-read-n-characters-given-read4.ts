import type { Lesson } from "../../lib/types";

export const readNCharactersGivenRead4: Lesson = {
  question: 157,
  statement:
    "The API `read4(buf4)` reads up to 4 characters from a file into a buffer and returns how many it actually read - fewer than 4 means the file ended. Given a destination buffer `buf` and an integer `n`, use `read4` to copy the first `n` characters of the file into `buf` and return the number of characters actually copied.",
  example: {
    input: 'file = "abcde", n = 5',
    output: '5 · buf = "abcde"',
    explanation: 'read4 returns "abcd" (4 characters), then "e" (1 character), so all 5 requested characters are copied.',
  },
  tags: ["String", "Simulation", "Interactive"],
  approaches: [
    {
      id: "collect-then-copy",
      name: "Collect chunks, then copy",
      tagline: "Pile up read4 chunks until you have n characters, then copy once.",
      time: "O(n)",
      space: "O(n) extra",
      pseudocode: [
        "data = []",
        "while len(data) < n:",
        "    got = read4(tmp)",
        "    if got == 0: break",
        "    data += tmp[:got]",
        "take = min(len(data), n)",
        "copy data[:take] into buf",
        "return take",
      ],
      code: `def read(buf, n):
    data = []
    while len(data) < n:
        tmp = [''] * 4
        got = read4(tmp)
        if got == 0:
            break
        data.extend(tmp[:got])
    take = min(len(data), n)
    buf[:take] = data[:take]
    return take`,
      steps: [
        {
          title: "Set up: data = [], n = 5",
          body:
            "`read4` only ever gives us 4 characters at a time, so the simplest plan is: collect chunks into a list, then copy the requested prefix.\n\nThe file is `\"abcde\"` and `n = 5`, so `buf` has room for 5 characters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
            },
            {
              kind: "array",
              label: "buf · destination",
              chars: true,
              values: ["", "", "", "", ""],
              caption: "5 slots, all empty for now",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "data", value: "[]" }] },
          ],
        },
        {
          title: 'First read4: "abcd" → got = 4',
          body:
            "Call `read4(tmp)`: it fills `tmp` with the next up-to-4 characters and returns the count. Here it returns 4, and the file pointer moves past `a b c d`.\n\nNothing is copied to `buf` yet - we only look at what read4 produced.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "next", index: 4 }],
            },
            {
              kind: "array",
              label: "tmp · read4 buffer",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "got", value: "4", state: "new" }, { name: "data", value: "[]" }] },
          ],
        },
        {
          title: "Append the chunk: data = abcd",
          body:
            "`data.extend(tmp[:got])` appends exactly the 4 characters that read4 wrote - never the stale slots after them.\n\n`len(data) = 4` is still less than 5, so the while loop asks for another chunk.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "next", index: 4 }],
            },
            {
              kind: "array",
              label: "data · collected",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "len(data)", value: "4 < 5" }, { name: "next call?", value: "yes" }] },
          ],
        },
        {
          title: 'Second read4: "e" → got = 1',
          body:
            "Only `e` is left, so `read4` copies 1 character and returns 1. A return value below 4 is the file's way of saying *that was the end*.\n\nThe chunk is still appended the same way.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "array",
              label: "tmp · read4 buffer",
              chars: true,
              values: ["e", "", "", ""],
              states: { 0: "found" },
              caption: "only index 0 was written",
            },
            { kind: "vars", items: [{ name: "got", value: "1", state: "new" }, { name: "data", value: "abcd" }] },
          ],
        },
        {
          title: "Append: data = abcde → loop ends",
          body:
            "`data` now holds all 5 characters, so `len(data) < n` is false and the while loop stops.\n\nWe may have collected **more** than n on the last chunk (for example n = 3 would still collect 4), which is why the next step trims.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "data · collected",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "len(data)", value: "5" }, { name: "n", value: "5" }, { name: "loop", value: "done" }] },
          ],
        },
        {
          title: "take = min(5, 5) = 5",
          body:
            "The number to copy is `min(len(data), n)`: never more than we collected, never more than requested.\n\nHere both are 5, so `take = 5`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "vars", items: [{ name: "len(data)", value: "5" }, { name: "n", value: "5" }, { name: "take", value: "min(5, 5) = 5", state: "new" }] },
          ],
        },
        {
          title: 'Copy into buf: "abcde"',
          body:
            "`buf[:take] = data[:take]` copies the first `take` characters in one slice assignment.\n\nEvery slot of `buf` is now filled.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buf · destination",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "Return `take`, the number of characters actually copied.\n\nThis approach is easy to reason about, but it stores the whole prefix twice - `data` plus `buf`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "buf · destination",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: 'buf = "abcde" · O(n) extra space' },
          ],
        },
      ],
    },
    {
      id: "fixed-budget",
      name: "Copy as you go, fixed budget",
      tagline: "ceil(n/4) calls, copy each chunk into buf right away.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "total = 0",
        "for each of ceil(n/4) calls:",
        "    got = read4(tmp)",
        "    take = min(got, n - total)",
        "    copy tmp[:take] into buf[total:]",
        "    total += take",
        "return total",
      ],
      code: `def read(buf, n):
    total = 0
    tmp = [''] * 4
    for _ in range((n + 3) // 4):
        got = read4(tmp)
        take = min(got, n - total)
        for i in range(take):
            buf[total + i] = tmp[i]
        total += take
    return total`,
      steps: [
        {
          title: "How many calls do we need?",
          body:
            "Each `read4` yields at most 4 characters, so `n` characters need at most `ceil(n / 4) = (n + 3) // 4` calls. For `n = 5` that is 2 calls.\n\nThis version copies each chunk into `buf` immediately - no `data` list.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
            },
            {
              kind: "array",
              label: "buf · destination",
              chars: true,
              values: ["", "", "", "", ""],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "calls", value: "(5 + 3) // 4 = 2", state: "new" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: 'Call 1: read4 → "abcd", got = 4',
          body:
            "`read4(tmp)` fills the 4-slot buffer and returns 4. The file pointer moves past `a b c d`.\n\nStill nothing written to `buf` - the count comes first.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "next", index: 4 }],
            },
            {
              kind: "array",
              label: "tmp · read4 buffer",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "got", value: "4", state: "new" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "take = min(4, 5 − 0) = 4",
          body:
            "We still need `n - total = 5` characters, and read4 gave us 4, so `take = min(4, 5) = 4`.\n\n`take` is the guard that stops us from copying past `n`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              label: "take = min(got, n − total)",
              items: [
                { name: "got", value: "4" },
                { name: "n − total", value: "5 − 0 = 5" },
                { name: "take", value: "min(4, 5) = 4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Copy 4 characters → buf = abcd",
          body:
            "The inner loop writes `tmp[i]` into `buf[total + i]` for `i = 0..3` - exactly the cells read4 just filled.\n\nPosition matters: the offset is `total`, so the next chunk lands right after this one.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tmp · read4 buffer",
              chars: true,
              values: ["a", "b", "c", "d"],
            },
            {
              kind: "array",
              label: "buf · destination",
              chars: true,
              values: ["a", "b", "c", "d", ""],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
              caption: "copied into buf[0:4]",
            },
          ],
        },
        {
          title: "total = 0 + 4 = 4",
          body:
            "Advance the write position: `total += take` gives `total = 4`.\n\nOne call used, one to go.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "total += take", left: "0", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "total", value: "4", state: "new" }, { name: "calls left", value: "1" }] },
          ],
        },
        {
          title: 'Call 2: read4 → "e", got = 1',
          body:
            "The second call gets the last character: `got = 1`. The file is exhausted now.\n\nThis loop does not check that - it just keeps its promise of 2 calls.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "array",
              label: "tmp · read4 buffer",
              chars: true,
              values: ["e", "", "", ""],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "got", value: "1", state: "new" }, { name: "total", value: "4" }] },
          ],
        },
        {
          title: "take = min(1, 5 − 4) = 1",
          body:
            "Only 1 character is left to request (`n - total = 1`) and only 1 arrived, so `take = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              label: "take = min(got, n − total)",
              items: [
                { name: "got", value: "1" },
                { name: "n − total", value: "5 − 4 = 1" },
                { name: "take", value: "min(1, 1) = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Copy "e" → buf = abcde',
          body:
            "`buf[4 + 0] = tmp[0]` writes `e` into the last slot.\n\nThe destination is complete.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "buf · destination",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 4, to: 4 },
            },
          ],
        },
        {
          title: "total = 4 + 1 = 5",
          body: "`total` reaches 5 - every requested character has been copied.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "total += take", left: "4", op: "+", right: "1", result: "5" },
          ],
        },
        {
          title: "Budget used up → return 5",
          body:
            "Both calls are done, so the for loop ends and we return `total = 5`.\n\nThe weakness: if the file were only `\"ab\"`, the second call would return 0 and this code would still make it - a wasted read4 call.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buf · destination",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: 'buf = "abcde" · O(1) extra space' },
          ],
        },
      ],
    },
    {
      id: "stop-early",
      name: "Copy as you go, stop early",
      tagline: "Same loop, but leave as soon as read4 returns a short chunk.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "total = 0",
        "while total < n:",
        "    got = read4(tmp)",
        "    if got == 0: break",
        "    take = min(got, n - total)",
        "    copy tmp[:take] into buf[total:]",
        "    total += take",
        "    if got < 4: break",
        "return total",
      ],
      code: `def read(buf, n):
    total = 0
    tmp = [''] * 4
    while total < n:
        got = read4(tmp)
        if got == 0:
            break
        take = min(got, n - total)
        for i in range(take):
            buf[total + i] = tmp[i]
        total += take
        if got < 4:
            break
    return total`,
      steps: [
        {
          title: "Loop while total < n",
          body:
            "Same copying logic as before, but the loop is driven by progress instead of a fixed call count: keep reading while `total < n`.\n\nTwo escape hatches will stop it when the file runs out - one for an empty read, one for a short read.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
            },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: 'Call 1: read4 → "abcd", got = 4',
          body: "`total < 5` is true, so read4 is called: it fills 4 characters and returns 4.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "next", index: 4 }],
            },
            {
              kind: "array",
              label: "tmp · read4 buffer",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "got", value: "4", state: "new" }] },
          ],
        },
        {
          title: "take = min(4, 5 − 0) = 4",
          body:
            "`got` is not 0, so we do not break. `take = min(got, n - total) = min(4, 5) = 4`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "take = min(got, n − total)",
              items: [
                { name: "got", value: "4" },
                { name: "n − total", value: "5 − 0 = 5" },
                { name: "take", value: "min(4, 5) = 4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Copy 4 characters → buf = abcd",
          body: "The inner loop writes the 4 characters at `buf[0:4]`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buf · destination",
              chars: true,
              values: ["a", "b", "c", "d", ""],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
          ],
        },
        {
          title: "total = 0 + 4 = 4",
          body:
            "Advance `total` to 4. `got == 4`, so the short-read check does **not** break - there may be more in the file.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "total += take", left: "0", op: "+", right: "4", result: "4" },
            { kind: "vars", items: [{ name: "got", value: "4" }, { name: "got < 4?", value: "no" }] },
          ],
        },
        {
          title: 'Call 2: read4 → "e", got = 1',
          body:
            "`total = 4 < 5`, so read4 runs again and returns 1 - only `e` was left.\n\nThe file is now empty.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            {
              kind: "array",
              label: "tmp · read4 buffer",
              chars: true,
              values: ["e", "", "", ""],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "got", value: "1", state: "new" }, { name: "total", value: "4" }] },
          ],
        },
        {
          title: "take = min(1, 5 − 4) = 1",
          body: "One character was requested and one arrived: `take = 1`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "take = min(got, n − total)",
              items: [
                { name: "got", value: "1" },
                { name: "n − total", value: "5 − 4 = 1" },
                { name: "take", value: "min(1, 1) = 1", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Copy "e" → buf = abcde',
          body: "`buf[4] = tmp[0]` fills the last slot.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buf · destination",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 4, to: 4 },
            },
          ],
        },
        {
          title: "total = 4 + 1 = 5",
          body: "`total` now equals `n`, so the while condition would stop the loop anyway.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [{ kind: "calc", label: "total += take", left: "4", op: "+", right: "1", result: "5" }],
        },
        {
          title: "got = 1 < 4 → EOF, break",
          body:
            "A short chunk means the file ended, so break immediately - no wasted calls. If the file had more characters, `got` would be exactly 4 and the loop would continue.\n\nFor a file shorter than `n`, this is the check that saves the extra read4.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "got", value: "1" },
                { name: "got < 4", value: "true", state: "found" },
                { name: "action", value: "break", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "nothing left to read",
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "Return `total = 5` with `buf = \"abcde\"`.\n\nEvery character was read once and copied once, with only the 4-slot `tmp` as extra memory - optimal.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "buf · destination",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: 'buf = "abcde" · O(n) time · O(1) space' },
          ],
        },
      ],
    },
  ],
};
