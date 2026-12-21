import type { Lesson } from "../../lib/types";

export const readNCharactersII: Lesson = {
  question: 158,
  statement:
    "The file can only be read through `read4(buf4)`, which copies the next up-to-4 characters into `buf4` and returns how many it copied (0 at end of file). Implement `read(buf, n)` to copy at most `n` characters into `buf` and return the count. `read` is called many times, and across all calls every character of the file must be delivered exactly once.",
  example: {
    input: 'file = "abc", read(buf, 1) called four times',
    output: '["a", "b", "c", ""]  (returns 1, 1, 1, 0)',
    explanation:
      'The first call pulls all of "abc" with one read4 but hands out only "a"; "b" and "c" wait in the internal buffer for calls 2 and 3; call 4 finds the file empty and returns 0.',
  },
  tags: ["String", "Simulation", "Design"],
  approaches: [
    {
      id: "leftover-list",
      name: "Leftover list",
      tagline: "Keep whatever read4 pulled but nobody asked for in a list, and pop from it on every call.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def read(buf, n):",
        "    i = 0",
        "    while i < n:",
        "        if not self.pending:",
        "            got = read4(chunk)      # chunk has 4 slots",
        "            if got == 0: break",
        "            self.pending = chunk[:got]",
        "        buf[i] = self.pending.pop(0)",
        "        i += 1",
        "    return i",
      ],
      code: `class Solution:
    def __init__(self):
        self.pending = []

    def read(self, buf, n):
        i = 0
        while i < n:
            if not self.pending:
                chunk = [''] * 4
                got = read4(chunk)
                if got == 0:
                    break
                self.pending = chunk[:got]
            buf[i] = self.pending.pop(0)
            i += 1
        return i`,
      steps: [
        {
          title: "Call 1: pending is empty",
          body:
            "`read(buf, 1)` starts. `i = 0`, and the leftover buffer `pending` is empty - nothing has been read from the file yet.\n\nSo the loop has nothing to hand out and must refill from the file first. `pending` lives on the Solution object, so it will survive after this call returns.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c"],
              caption: "read4 is the only way to touch it",
            },
            { kind: "array", label: "self.pending", values: [], caption: "empty on the first call" },
            { kind: "vars", items: [{ name: "n", value: "1" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "read4 fills chunk with abc",
          body:
            "`chunk` is a 4-slot list. `read4(chunk)` copies up to 4 characters into it and returns how many it actually copied: the file has 3 characters, so `got = 3` and `chunk = ['a', 'b', 'c', '']`.\n\nWe received more than this call needs - that surplus is exactly why a leftover buffer is required.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "out" },
              caption: "all 3 characters moved into chunk",
            },
            {
              kind: "array",
              label: "chunk",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 3: "muted" },
              caption: "4 slots - read4 filled only 3",
            },
            {
              kind: "vars",
              items: [
                { name: "got", value: "3" },
                { name: "this call needs", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Keep only the 3 valid characters",
          body:
            "The slice `chunk[:got]` drops the untouched slot: `pending = ['a', 'b', 'c']`.\n\nThese characters are already off the file but not yet delivered to any caller - they wait in `pending` until a later `read` asks for them.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "chunk",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 3: "muted" },
            },
            {
              kind: "array",
              label: "self.pending = chunk[:3]",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "3 characters kept for later calls",
            },
            { kind: "vars", items: [{ name: "len(pending)", value: "3" }] },
          ],
        },
        {
          title: "Hand out 'a' → return 1",
          body:
            "`pop(0)` removes the front of `pending`, `'a'`, and it is written to `buf[0]`; then `i` becomes 1. The loop condition `i < n` is now false, so the call returns 1.\n\n`pending` is left holding `['b', 'c']` - those two must survive this call, and they do, because they belong to the Solution object, not to the call.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "self.pending",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "compare" },
              pointers: [{ name: "pop(0)", index: 0 }],
              caption: "the front character is handed out",
            },
            {
              kind: "vars",
              items: [
                { name: "buf", value: "['a']" },
                { name: "i", value: "1" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Call 2: pop 'b'",
          body:
            "The second call also wants 1 character. `pending = ['b', 'c']` is **not** empty, so the refill branch is skipped entirely - no `read4`, no file access.\n\n`pop(0)` hands out `'b'`, `i` reaches 1 and the call returns 1. Only `'c'` is left.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              caption: "untouched - served from pending",
            },
            {
              kind: "array",
              label: "self.pending",
              chars: true,
              values: ["b", "c"],
              states: { 0: "compare" },
              pointers: [{ name: "pop(0)", index: 0 }],
              caption: "non-empty, so read4 is skipped",
            },
            {
              kind: "vars",
              items: [
                { name: "buf", value: "['b']" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Call 3: pop 'c'",
          body:
            "Same story: `pending = ['c']` is not empty, so `pop(0)` returns `'c'` and the call returns 1.\n\nAfter this call `pending` is empty again - every character pulled from the file has now been delivered.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
              caption: "still untouched",
            },
            {
              kind: "array",
              label: "self.pending",
              chars: true,
              values: ["c"],
              states: { 0: "compare" },
              pointers: [{ name: "pop(0)", index: 0 }],
              caption: "one character left",
            },
            {
              kind: "vars",
              items: [
                { name: "buf", value: "['c']" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Call 4: read4 returns 0",
          body:
            "`pending` is empty again, so this call finally goes back to the file. `read4(chunk)` copies nothing - the file is exhausted - and returns `got = 0`.\n\nThat is the signal that no more characters exist anywhere.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "out" },
              caption: "nothing left to read",
            },
            { kind: "array", label: "self.pending", values: [], caption: "empty again" },
            {
              kind: "vars",
              items: [
                { name: "got", value: "0" },
                { name: "chunk", value: "['', '', '', '']" },
              ],
            },
          ],
        },
        {
          title: "No input left → return 0",
          body:
            "`if got == 0` is true: `break` leaves the loop and `return i` hands back 0. The caller receives an empty string.\n\nAcross the four calls the file was read exactly once and every character was delivered exactly once - that is the contract of `read`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "return", value: "0", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "four calls",
              value: '["a", "b", "c", ""]',
              sub: "return values 1, 1, 1, 0",
            },
          ],
        },
      ],
    },
    {
      id: "generator",
      name: "Generator pipeline",
      tagline: "Wrap the file in a generator that yields characters; its suspended frame becomes the leftover buffer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def _chars():",
        "    buf4 = [''] * 4",
        "    while True:",
        "        n4 = read4(buf4)",
        "        yield from buf4[:n4]",
        "        if n4 == 0: return",
        "def read(buf, n):",
        "    if self.chars is None: self.chars = _chars()",
        "    got = list(islice(self.chars, n))",
        "    buf[:len(got)] = got",
        "    return len(got)",
      ],
      code: `from itertools import islice

class Solution:
    def __init__(self):
        self.chars = None

    def _chars(self):
        buf4 = [''] * 4
        while True:
            n4 = read4(buf4)
            yield from buf4[:n4]
            if n4 == 0:
                return

    def read(self, buf, n):
        if self.chars is None:
            self.chars = self._chars()
        got = list(islice(self.chars, n))
        buf[:len(got)] = got
        return len(got)`,
      steps: [
        {
          title: "Call 1: create the generator",
          body:
            "A different mental model: wrap the file in a generator that yields characters one at a time. The generator's **suspended frame** becomes the leftover buffer - it remembers `buf4` and how far it got, for free.\n\n`self.chars` starts as None, so the first call creates it. `islice(chars, n)` will pull exactly `n = 1` characters from it.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c"],
              caption: "the generator will read it through read4",
            },
            {
              kind: "vars",
              items: [
                { name: "self.chars", value: "None → create", state: "active" },
                { name: "n", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Generator runs: read4 fills buf4",
          body:
            "`islice` asks for the first character, which starts the generator. It builds a 4-slot `buf4` and calls `read4` once: `n4 = 3` - 'a', 'b' and 'c' are now inside the generator.\n\nThe file is exhausted, yet the generator is far from finished: it still has characters to yield.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "out" },
              caption: "consumed by read4",
            },
            {
              kind: "array",
              label: "buf4 (inside the generator)",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 3: "muted" },
              caption: "n4 = 3 valid slots",
            },
            {
              kind: "vars",
              items: [
                { name: "n4", value: "3" },
                { name: "islice wants", value: "1" },
              ],
            },
          ],
        },
        {
          title: "yield 'a' → read returns 1",
          body:
            "`yield from buf4[:3]` hands out `'a'`. `islice` already has its 1 character, so it stops pulling - and the generator freezes right after the yield, holding both `buf4` and its position.\n\n`got = ['a']` is copied into `buf` and the call returns 1. The leftover 'b' and 'c' live inside the paused frame.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "buf4",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 0: "found" },
              pointers: [{ name: "next", index: 1 }],
              caption: "generator paused right after yielding 'a'",
            },
            {
              kind: "vars",
              items: [
                { name: "got", value: "['a']" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Call 2: resume → yield 'b'",
          body:
            "The next call creates no new generator - `self.chars` is not None. `islice` resumes the same frame, which continues its `yield from`: the next character is `'b'`, with no `read4` involved.\n\nReturn 1; `'c'` is still waiting inside the frame.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "buf4",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "next", index: 2 }],
              caption: "same frame - no read4 needed",
            },
            { kind: "vars", items: [{ name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Call 3: resume → yield 'c'",
          body:
            "Same frame once more: `'c'` is yielded and the call returns 1. Now `buf4` has been handed out completely - the `yield from` is exhausted.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "buf4",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "next", index: 3 }],
              caption: "all 3 characters handed out",
            },
            { kind: "vars", items: [{ name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Call 4: read4 again → 0",
          body:
            "With the `yield from` finished, the generator continues its `while True` loop and calls `read4(buf4)` one more time. The file is empty, so `n4 = 0`.\n\n`yield from buf4[:0]` yields nothing - and the `if n4 == 0` check is next.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "out" },
              caption: "empty",
            },
            {
              kind: "array",
              label: "buf4",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "read4 returned 0 - nothing overwritten",
            },
            { kind: "vars", items: [{ name: "n4", value: "0" }] },
          ],
        },
        {
          title: "n4 == 0 → generator returns",
          body:
            "`return` ends the generator, which raises `StopIteration`. `islice` turns that into an empty result: `got = []`, so `buf[:0] = []` changes nothing and the call returns 0.\n\nThat is the fourth output: an empty string.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "n4", value: "0" },
                { name: "got", value: "[]" },
                { name: "return", value: "0", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "four calls",
              value: '["a", "b", "c", ""]',
              sub: "return values 1, 1, 1, 0",
            },
          ],
        },
      ],
    },
    {
      id: "two-indices",
      name: "Two indices",
      tagline: "One fixed buf4 plus i4/n4 indices: no list, no shifting, just a cursor into the buffer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def read(buf, n):",
        "    i = 0",
        "    while i < n:",
        "        if i4 == n4:               # buffer drained",
        "            n4 = read4(buf4)",
        "            if n4 == 0: break",
        "            i4 = 0",
        "        buf[i] = buf4[i4]",
        "        i4 += 1",
        "        i += 1",
        "    return i",
      ],
      code: `class Solution:
    def __init__(self):
        self.buf4 = [''] * 4
        self.i4 = 0     # next slot to hand out
        self.n4 = 0     # valid characters in buf4

    def read(self, buf, n):
        i = 0
        while i < n:
            if self.i4 == self.n4:
                self.n4 = read4(self.buf4)
                if self.n4 == 0:
                    break
                self.i4 = 0
            buf[i] = self.buf4[self.i4]
            self.i4 += 1
            i += 1
        return i`,
      steps: [
        {
          title: "Call 1: i4 == n4 → buffer empty",
          body:
            "This version keeps exactly three fields on the object: the 4-slot `buf4`, `i4` (next slot to hand out) and `n4` (how many slots are valid). At the start `i4 = n4 = 0`, so the buffer is drained.\n\nComparing the two decides whether we may copy or must call `read4`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buf4",
              values: ["", "", "", ""],
              caption: "4 slots, nothing read yet",
            },
            { kind: "vars", items: [{ name: "i4", value: "0" }, { name: "n4", value: "0" }] },
            {
              kind: "calc",
              label: "is the buffer drained?",
              left: "0 (i4)",
              op: "==",
              right: "0 (n4)",
              result: "True",
              verdictText: "yes → call read4",
            },
          ],
        },
        {
          title: "read4 fills buf4, n4 = 3",
          body:
            "`read4(buf4)` copies the whole file in: `buf4 = ['a', 'b', 'c', '']` and `n4 = 3`. Then `i4` is reset to 0 - the first slot to hand out.\n\nFrom now on `i4 < n4` means there is something to give.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "file",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            {
              kind: "array",
              label: "buf4",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 3: "muted" },
              pointers: [{ name: "i4", index: 0 }],
              caption: "n4 = 3 valid slots",
            },
            { kind: "vars", items: [{ name: "n4", value: "3" }, { name: "i4", value: "0" }] },
          ],
        },
        {
          title: "Call 1: copy buf4[0] = 'a'",
          body:
            "`i4 = 0` is less than `n4 = 3`, so the copy line runs: `buf[0] = buf4[0] = 'a'`. Then `i4` moves to 1 and `i` to 1 - the call returns 1.\n\nSlot 0 will never be handed out again; slots 1 and 2 are still pending.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "buf4",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 0: "compare" },
              pointers: [{ name: "i4", index: 0 }],
              caption: "copy buf4[0] into buf[0]",
            },
            {
              kind: "vars",
              items: [
                { name: "buf[0]", value: "'a'" },
                { name: "i4 after", value: "1" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Call 2: 1 == 3? No → copy 'b'",
          body:
            "Before touching the buffer, compare: `i4 = 1`, `n4 = 3` - not equal, so no `read4` call. Copy `buf4[1] = 'b'`, then `i4` becomes 2.\n\nThe comparison is the whole guard: only when the cursor catches the valid count do we go back to the file.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buf4",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i4", index: 1 }],
            },
            {
              kind: "calc",
              label: "is the buffer drained?",
              left: "1 (i4)",
              op: "==",
              right: "3 (n4)",
              result: "False",
              verdictText: "no → copy buf4[1] = 'b'",
            },
            {
              kind: "vars",
              items: [
                { name: "i4 after", value: "2" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Call 3: 2 == 3? No → copy 'c'",
          body:
            "`i4 = 2` versus `n4 = 3` - still not equal. Copy `buf4[2] = 'c'` and advance `i4` to 3.\n\nNow the cursor sits exactly at the end of the valid data, so the next call will have to refill.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "buf4",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i4", index: 2 }],
            },
            {
              kind: "calc",
              label: "is the buffer drained?",
              left: "2 (i4)",
              op: "==",
              right: "3 (n4)",
              result: "False",
              verdictText: "no → copy buf4[2] = 'c'",
            },
            {
              kind: "vars",
              items: [
                { name: "i4 after", value: "3" },
                { name: "return", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Call 4: 3 == 3 → read4 returns 0",
          body:
            "This time the comparison is equal - the buffer is drained - so `read4(buf4)` is called once more. The file is empty and it returns `n4 = 0`.\n\nNote that `i4` stays 3: the old characters are still in `buf4`, but none of them are valid any more.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "buf4",
              chars: true,
              values: ["a", "b", "c", ""],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i4", index: 3 }],
            },
            {
              kind: "calc",
              label: "is the buffer drained?",
              left: "3 (i4)",
              op: "==",
              right: "3 (n4)",
              result: "True",
              verdictText: "yes → call read4",
            },
            {
              kind: "vars",
              items: [
                { name: "n4 = read4(buf4)", value: "0" },
                { name: "file", value: "exhausted" },
              ],
            },
          ],
        },
        {
          title: "Break → return 0",
          body:
            "`if self.n4 == 0` fires: `break` leaves the loop and `return i` hands back 0.\n\nNo list was ever created or shifted - the leftover state is just two integers and a fixed 4-slot array. That is the version to quote in an interview.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "return", value: "0", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "four calls",
              value: '["a", "b", "c", ""]',
              sub: "return values 1, 1, 1, 0 · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
