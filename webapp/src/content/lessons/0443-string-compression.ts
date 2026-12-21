import type { Lesson } from "../../lib/types";

export const stringCompression: Lesson = {
  question: 443,
  statement:
    "Given an array of characters `chars`, compress it in place with run-length encoding: each run of equal characters becomes the character followed by the run length, with the length omitted when it is 1 and multi-digit lengths written digit by digit. Return the new length - the first `newLength` cells of `chars` must hold the compressed result, and anything after them is ignored.",
  example: {
    input: 'chars = ["a","a","b","b","c","c","c"]',
    output: '6, with chars = ["a","2","b","2","c","3"]',
    explanation: 'The runs are "aa", "bb", "ccc" → a2 b2 c3, six characters.',
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "build-new-list",
      name: "Build a new list",
      tagline: "Compress into a fresh list, then copy it back into chars.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "out = []",
        "i = 0",
        "while i < len(chars):",
        "    j = i",
        "    while j < len(chars) and chars[j] == chars[i]:",
        "        j += 1",
        "    out.append(chars[i])",
        "    if j - i > 1:",
        "        out.extend(str(j - i))",
        "    i = j",
        "for k, ch in enumerate(out):",
        "    chars[k] = ch",
        "return len(out)",
      ],
      code: `def compress(chars):
    out = []
    i = 0
    while i < len(chars):
        j = i
        while j < len(chars) and chars[j] == chars[i]:
            j += 1
        out.append(chars[i])
        if j - i > 1:
            out.extend(str(j - i))
        i = j
    for k, ch in enumerate(out):
        chars[k] = ch
    return len(out)`,
      steps: [
        {
          title: "Scan the first run",
          body:
            "`i = 0`, and `j` starts on the same cell. The inner loop pushes `j` right while `chars[j] == chars[i]`: it goes 0 → 1 → 2 and stops on `'b'`.\n\nThe run is `chars[0..1]`. Before writing anything, compute its length: `j - i = 2 - 0 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c", "c"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "j", value: "2" }] },
            { kind: "calc", label: "run length = j − i", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Write the run character",
          body:
            "Every run contributes its character at least once: `out.append(chars[i])` → `out = [\"a\"]`.\n\n`i` has not moved yet - the run is only finished after its count is handled.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "out", chars: true, values: ["a"], states: { 0: "found" } },
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c", "c"],
              states: { 0: "active", 1: "compare" },
            },
          ],
        },
        {
          title: "Length 2 → write the digit",
          body:
            "The length is 2, which is greater than 1, so the count is written too: `out.extend(\"2\")` → `out = [\"a\", \"2\"]`.\n\nA run of length 1 would skip this branch and stay a single character.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "out", chars: true, values: ["a", "2"], states: { 0: "found", 1: "active" } },
            {
              kind: "calc",
              label: "decide: run length > 1?",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "multi-character run → write the count",
            },
          ],
        },
        {
          title: "Scan the second run",
          body:
            "`i = j = 2` starts the next run. `j` walks 2 → 3 → 4 and stops on `'c'`, so this run is `chars[2..3]` with length `4 - 2 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c", "c"],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            { kind: "vars", items: [{ name: "i", value: "2" }, { name: "j", value: "4" }] },
            { kind: "calc", label: "run length = j − i", left: "4", op: "−", right: "2", result: "2" },
          ],
        },
        {
          title: "Write b and 2",
          body:
            "Length 2 again: append `'b'`, then append `'2'` because `2 > 1`. `out = [\"a\",\"2\",\"b\",\"2\"]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["a", "2", "b", "2"],
              states: { 2: "found", 3: "active" },
            },
            { kind: "calc", label: "decide: run length > 1?", left: "2", op: ">", right: "1", result: "True" },
          ],
        },
        {
          title: "Scan the last run",
          body:
            "`i = 4`: `j` walks 4 → 5 → 6 → 7 and hits the end of the array. The run is `chars[4..6]` with length `7 - 4 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c", "c"],
              states: { 4: "active", 5: "compare", 6: "compare" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 6 },
              caption: "j stopped at 7, just past the end",
            },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "j", value: "7" }] },
            { kind: "calc", label: "run length = j − i", left: "7", op: "−", right: "4", result: "3" },
          ],
        },
        {
          title: "Write c and 3",
          body:
            "Append `'c'`, then `'3'`: `out = [\"a\",\"2\",\"b\",\"2\",\"c\",\"3\"]` - six cells in total.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["a", "2", "b", "2", "c", "3"],
              states: { 4: "found", 5: "active" },
            },
            { kind: "calc", label: "decide: run length > 1?", left: "3", op: ">", right: "1", result: "True" },
          ],
        },
        {
          title: "Copy back, return 6",
          body:
            "The copy loop writes `out` into the first six cells of `chars`. The seventh cell keeps its old value `'c'`, but the problem only reads the first `newLength` cells.\n\nReturn `len(out) = 6`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "chars (after copy)",
              chars: true,
              values: ["a", "2", "b", "2", "c", "3", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "muted" },
            },
            { kind: "answer", label: "return", value: "6", sub: "a2b2c3 - the leftover 'c' is ignored" },
          ],
        },
      ],
    },
    {
      id: "two-pointers-str",
      name: "Two pointers + str(count)",
      tagline: "Read the end of each run, write from the front, and let str() format the count.",
      time: "O(n)",
      space: "O(log n)",
      pseudocode: [
        "anchor, write = 0, 0",
        "for read in range(len(chars)):",
        "    if read + 1 == len(chars) or chars[read + 1] != chars[read]:",
        "        chars[write] = chars[anchor]",
        "        write += 1",
        "        count = read - anchor + 1",
        "        if count > 1:",
        "            for digit in str(count):",
        "                chars[write] = digit",
        "                write += 1",
        "        anchor = read + 1",
        "return write",
      ],
      code: `def compress(chars):
    anchor, write = 0, 0
    for read in range(len(chars)):
        if read + 1 == len(chars) or chars[read + 1] != chars[read]:
            chars[write] = chars[anchor]
            write += 1
            count = read - anchor + 1
            if count > 1:
                for digit in str(count):
                    chars[write] = digit
                    write += 1
            anchor = read + 1
    return write`,
      steps: [
        {
          title: "read = 0: still inside aa",
          body:
            "Three pointers share the work: `anchor` is the start of the current run, `read` scans it, and `write` is the next free cell. All start at 0.\n\nA run only ends when the next character differs (or the array does). Here `chars[1] == chars[0]`, so nothing happens yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c", "c"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "anchor", index: 0 },
                { name: "read", index: 0, tone: "mint" },
                { name: "write", index: 0 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "chars[read]", value: "a" },
                { name: "chars[read+1]", value: "a" },
                { name: "different?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "read = 1: aa ends, count 2",
          body:
            "`chars[2] = 'b'` differs from `chars[1] = 'a'`, so the run `aa` ends here. Compute the count **before** writing: `read - anchor + 1 = 1 - 0 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c", "c"],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "anchor", index: 0 },
                { name: "read", index: 1, tone: "mint" },
                { name: "write", index: 0 },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "count = read − anchor + 1", left: "1 − 0", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Write a and 2",
          body:
            "`chars[write] = chars[anchor]` writes `'a'` at index 0 and `write` becomes 1. Then `count = 2 > 1`, so the digit `'2'` lands at index 1 and `write` becomes 2.\n\nFinally `anchor` jumps to `read + 1 = 2`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars (being rewritten)",
              chars: true,
              values: ["a", "2", "b", "b", "c", "c", "c"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "write", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "write", value: "2", state: "active" },
                { name: "anchor", value: "0 → 2" },
              ],
            },
          ],
        },
        {
          title: "read = 3: bb ends, count 2",
          body:
            "`read` skips index 2 (same character), then at `read = 3` the next char is `'c'` - run `bb` ends. Compute `3 - 2 + 1 = 2` before writing anything.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "2", "b", "b", "c", "c", "c"],
              states: { 2: "active", 3: "active" },
              pointers: [
                { name: "anchor", index: 2 },
                { name: "read", index: 3, tone: "mint" },
                { name: "write", index: 2 },
              ],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", label: "count = read − anchor + 1", left: "3 − 2", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Write b and 2",
          body:
            "`'b'` goes to index 2 (`write` 2 → 3), then `'2'` to index 3 (`write` 3 → 4). `anchor` becomes 4.\n\nNotice `write` never passes `read` - the compressed text is always shorter, so no unread cell is ever overwritten.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars (being rewritten)",
              chars: true,
              values: ["a", "2", "b", "2", "c", "c", "c"],
              states: { 2: "found", 3: "found" },
              pointers: [{ name: "write", index: 4 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }, { name: "write", value: "4", state: "active" }] },
          ],
        },
        {
          title: "read = 6: last run, count 3",
          body:
            "`read + 1 == len(chars)`, so the last run `ccc` ends with or without a different next char. Compute `6 - 4 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "2", "b", "2", "c", "c", "c"],
              states: { 4: "active", 5: "active", 6: "active" },
              pointers: [
                { name: "anchor", index: 4 },
                { name: "read", index: 6, tone: "mint" },
                { name: "write", index: 4 },
              ],
              window: { from: 4, to: 6 },
            },
            { kind: "calc", label: "count = read − anchor + 1", left: "6 − 4", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Write c and 3",
          body:
            "`'c'` goes to index 4 (`write` 4 → 5), then `'3'` to index 5 (`write` 5 → 6). Every run is now encoded.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars (being rewritten)",
              chars: true,
              values: ["a", "2", "b", "2", "c", "3", "c"],
              states: { 4: "found", 5: "found" },
              pointers: [{ name: "write", index: 6 }],
            },
            { kind: "vars", items: [{ name: "count", value: "3" }, { name: "write", value: "6", state: "active" }] },
          ],
        },
        {
          title: "Return write = 6",
          body:
            "The loop is over and `write` points just past the compressed prefix: return 6.\n\nThe first six cells spell `a2b2c3`; cell 6 still holds a stale `'c'` and is ignored.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "chars (final)",
              chars: true,
              values: ["a", "2", "b", "2", "c", "3", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "muted" },
            },
            { kind: "answer", label: "return", value: "6", sub: "a2b2c3" },
          ],
        },
      ],
    },
    {
      id: "in-place-digits",
      name: "In-place digits + reverse",
      tagline: "The expected solution: write digits by hand, least significant first, then flip them.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "anchor, write = 0, 0",
        "for read, c in enumerate(chars):",
        "    if read + 1 == len(chars) or chars[read + 1] != c:",
        "        chars[write] = c",
        "        write += 1",
        "        count = read - anchor + 1",
        "        if count > 1:",
        "            left = write",
        "            while count > 0:",
        "                chars[write] = str(count % 10)",
        "                write += 1",
        "                count //= 10",
        "            right = write - 1",
        "            while left < right:",
        "                swap chars[left], chars[right]",
        "                left += 1",
        "                right -= 1",
        "        anchor = read + 1",
        "return write",
      ],
      code: `def compress(chars):
    anchor, write = 0, 0
    for read, c in enumerate(chars):
        if read + 1 == len(chars) or chars[read + 1] != c:
            chars[write] = c
            write += 1
            count = read - anchor + 1
            if count > 1:
                left = write
                while count > 0:
                    chars[write] = str(count % 10)
                    write += 1
                    count //= 10
                right = write - 1
                while left < right:
                    chars[left], chars[right] = chars[right], chars[left]
                    left += 1
                    right -= 1
            anchor = read + 1
    return write`,
      steps: [
        {
          title: "read = 1: aa ends, count 2",
          body:
            "Same setup as before, but now `c = chars[read]` is captured at the top of each iteration, so it stays correct even while `chars` is being overwritten.\n\nAt `read = 1` the run `aa` ends. Compute `count = 1 - 0 + 1 = 2` before any digit work.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c", "c"],
              states: { 0: "active", 1: "active" },
              pointers: [
                { name: "anchor", index: 0 },
                { name: "read", index: 1, tone: "mint" },
                { name: "write", index: 0 },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "count = read − anchor + 1", left: "1 − 0", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Extract digits of 2",
          body:
            "Write `'a'` at index 0, so `write = 1`, and remember `left = 1`. Then the digit loop peels off the last digit: `2 % 10 = 2` is written at index 1, `write` becomes 2, and `count // 10 = 0` stops the loop.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chars (being rewritten)",
              chars: true,
              values: ["a", "2", "b", "b", "c", "c", "c"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "write", index: 2 }],
            },
            { kind: "calc", label: "2 % 10", left: "2", op: "%", right: "10", result: "2" },
            { kind: "calc", label: "2 // 10", left: "2", op: "//", right: "10", result: "0", verdict: "match", verdictText: "count is exhausted" },
          ],
        },
        {
          title: "Reverse: left 1, right 1",
          body:
            "`right = write - 1 = 1`, so `left = right = 1` and `left < right` is false - one digit is already in order, nothing is swapped.\n\nThe reverse exists for multi-digit counts: 12 writes `'2'` then `'1'`, and the swap loop turns them into `'1','2'`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "array", label: "digits", chars: true, values: ["2"], states: { 0: "found" }, indexLabels: ["left/right"] },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "right", value: "1" }, { name: "swap?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "read = 3: bb ends, count 2",
          body:
            "`anchor` is now 2. At `read = 3` the next char is `'c'`, so run `bb` ends: `count = 3 - 2 + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "2", "b", "b", "c", "c", "c"],
              states: { 2: "active", 3: "active" },
              pointers: [
                { name: "anchor", index: 2 },
                { name: "read", index: 3, tone: "mint" },
                { name: "write", index: 2 },
              ],
              window: { from: 2, to: 3 },
            },
            { kind: "calc", label: "count = read − anchor + 1", left: "3 − 2", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Write b, digit 2",
          body:
            "`chars[2] = 'b'` (`write` 2 → 3), then `2 % 10 = 2` is written at index 3 and `write` becomes 4. `2 // 10 = 0` ends the digit loop; `right = 3` equals `left = 3`, so no swap.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chars (being rewritten)",
              chars: true,
              values: ["a", "2", "b", "2", "c", "c", "c"],
              states: { 2: "found", 3: "active" },
              pointers: [{ name: "write", index: 4 }],
            },
            { kind: "calc", label: "2 % 10", left: "2", op: "%", right: "10", result: "2" },
          ],
        },
        {
          title: "read = 6: last run, count 3",
          body:
            "The final run `ccc` ends at the array boundary: `count = 6 - 4 + 1 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "2", "b", "2", "c", "c", "c"],
              states: { 4: "active", 5: "active", 6: "active" },
              pointers: [
                { name: "anchor", index: 4 },
                { name: "read", index: 6, tone: "mint" },
                { name: "write", index: 4 },
              ],
              window: { from: 4, to: 6 },
            },
            { kind: "calc", label: "count = read − anchor + 1", left: "6 − 4", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Write c, digit 3",
          body:
            "`'c'` goes to index 4 (`write` 4 → 5), then `3 % 10 = 3` to index 5 (`write` 5 → 6) and `3 // 10 = 0` ends the loop.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chars (being rewritten)",
              chars: true,
              values: ["a", "2", "b", "2", "c", "3", "c"],
              states: { 4: "found", 5: "found" },
              pointers: [{ name: "write", index: 6 }],
            },
            { kind: "calc", label: "3 % 10", left: "3", op: "%", right: "10", result: "3" },
          ],
        },
        {
          title: "Return write = 6",
          body:
            "Every run was compressed without allocating anything: the only extra variables are `anchor`, `write`, `count`, `left`, `right`.\n\nReturn 6 - the compressed prefix `a2b2c3`.",
          pseudoLine: 19,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "chars (final)",
              chars: true,
              values: ["a", "2", "b", "2", "c", "3", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "muted" },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
