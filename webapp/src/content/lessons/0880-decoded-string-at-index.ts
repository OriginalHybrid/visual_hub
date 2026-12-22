import type { Lesson } from "../../lib/types";

export const decodedStringAtIndex: Lesson = {
  question: 880,
  statement:
    "You are given an encoded string `S`. A letter is written as itself, while a digit `d` repeats everything written so far `d` times in total. Return the `K`-th letter (1-indexed) of the decoded string.",
  example: {
    input: 'S = "leet2code3", K = 10',
    output: '"o"',
    explanation:
      'The decoded string is "leetleetcode" repeated 3 times, and its 10th character is "o".',
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "build-until-k",
      name: "Build until K",
      tagline: "Decode the string literally and stop the moment it holds K characters.",
      time: "O(K)",
      space: "O(K)",
      pseudocode: [
        'built = ""',
        "for c in S:",
        "    if c.isdigit():",
        "        built *= int(c)",
        "    else:",
        "        built += c",
        "    if len(built) >= K:",
        "        break",
        "return built[K - 1]",
      ],
      code: `def decode_at_index(s, k):
    built = ""
    for c in s:
        if c.isdigit():
            built *= int(c)
        else:
            built += c
        if len(built) >= k:
            break
    return built[k - 1]`,
      steps: [
        {
          title: "Start with an empty tape",
          body:
            "The most literal solution: decode the string for real, and stop the moment the tape is at least `K = 10` characters long.\n\n`built` starts empty and `i` sits on the first character.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "built", items: [] },
            { kind: "vars", items: [{ name: "K", value: "10" }] },
          ],
        },
        {
          title: "Copy 'l', 'e', 'e', 't'",
          body:
            "Four letters in a row - each one is appended to the tape. After index 3, `built = \"leet\"`, length 4.\n\nNo digit yet, so nothing repeats.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "built",
              items: [{ value: "l" }, { value: "e" }, { value: "e" }, { value: "t" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "len(built)", value: "4" }] },
          ],
        },
        {
          title: "Read '2' → 4 × 2",
          body:
            "A digit repeats everything written so far. Compute the new length first: `4 × 2 = 8`.\n\nThe tape becomes `\"leetleet\"` - still shorter than 10, so decoding continues.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "built",
              items: [
                { value: "l" },
                { value: "e" },
                { value: "e" },
                { value: "t" },
                { value: "l" },
                { value: "e" },
                { value: "e" },
                { value: "t" },
              ],
              topLabel: "top",
            },
            {
              kind: "calc",
              label: "new length",
              left: "4",
              op: "×",
              right: "2",
              result: "8",
              verdict: "too-small",
              verdictText: "8 < K = 10 → keep going",
            },
          ],
        },
        {
          title: "Append 'c': 8 + 1",
          body:
            "`'c'` is a letter, so exactly one character is added: `8 + 1 = 9`.\n\nNine is still less than 10 - the tenth character has not been written yet.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "stack",
              label: "built",
              items: [
                { value: "l" },
                { value: "e" },
                { value: "e" },
                { value: "t" },
                { value: "l" },
                { value: "e" },
                { value: "e" },
                { value: "t" },
                { value: "c" },
              ],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "8",
              op: "+",
              right: "1",
              result: "9",
              verdict: "too-small",
              verdictText: "9 < K = 10 → keep going",
            },
          ],
        },
        {
          title: "Append 'o': 9 + 1 = 10",
          body:
            "One more letter: `9 + 1 = 10`. The tape is now exactly `K` characters long, so this last character is the one we were asked for.\n\n`\"leetleetcode\"[9]` is this `'o'`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "stack",
              label: "built",
              items: [
                { value: "l" },
                { value: "e" },
                { value: "e" },
                { value: "t" },
                { value: "l" },
                { value: "e" },
                { value: "e" },
                { value: "t" },
                { value: "c" },
                { value: "o", state: "active" },
              ],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "9",
              op: "+",
              right: "1",
              result: "10",
              verdict: "match",
              verdictText: "10 ≥ K = 10",
            },
          ],
        },
        {
          title: "Length reached K → break",
          body:
            "`len(built) >= K` is true, so the loop breaks early. The rest of the encoding (`d`, `e`, `3`) is never decoded.\n\nEarly exit helps - but `built` already grew to `K` characters, and `K` can be a billion.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "active",
                7: "muted",
                8: "muted",
                9: "muted",
              },
              pointers: [{ name: "i", index: 6 }],
              caption: "the muted characters are never read",
            },
            {
              kind: "stack",
              label: "built",
              items: [
                { value: "l" },
                { value: "e" },
                { value: "e" },
                { value: "t" },
                { value: "l" },
                { value: "e" },
                { value: "e" },
                { value: "t" },
                { value: "c" },
                { value: "o", state: "found" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "len(built)", value: "10" }, { name: "K", value: "10" }] },
          ],
        },
        {
          title: "Return built[9]",
          body:
            "`K` is 1-indexed, so the answer is `built[K - 1] = built[9] = 'o'`.\n\nThe next approach gets the same answer without ever building the string.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: '"o"', sub: "built[9]" }],
        },
      ],
    },
    {
      id: "measure-then-walk-back",
      name: "Measure, then walk back",
      tagline: "Compute the decoded length first, then walk the encoding backwards shrinking K and the length together.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "size = 0",
        "for c in S:                # pass 1: measure",
        "    if c.isdigit():",
        "        size *= int(c)",
        "    else:",
        "        size += 1",
        "for c in reversed(S):      # pass 2: walk back",
        "    K %= size",
        "    if K == 0 and c.isalpha():",
        "        return c",
        "    if c.isdigit():",
        "        size //= int(c)",
        "    else:",
        "        size -= 1",
      ],
      code: `def decode_at_index(s, k):
    size = 0
    for c in s:
        if c.isdigit():
            size *= int(c)
        else:
            size += 1
    for c in reversed(s):
        k %= size
        if k == 0 and c.isalpha():
            return c
        if c.isdigit():
            size //= int(c)
        else:
            size -= 1`,
      steps: [
        {
          title: "Pass 1: measure, don't build",
          body:
            "We only need one character, so building the whole string is wasteful. Pass 1 replays the encoding with arithmetic alone to compute the decoded length `size`.\n\nStart at `size = 0` and read `S` left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "size", value: "0" }, { name: "K", value: "10" }] },
          ],
        },
        {
          title: "'leet' → size = 4",
          body: "Every letter adds one character: `size` goes 1, 2, 3, 4.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "size", value: "4" }] },
          ],
        },
        {
          title: "'2' doubles: 4 × 2 = 8",
          body: "A digit repeats everything before it, so the length is multiplied: `4 × 2 = 8`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "size", left: "4", op: "×", right: "2", result: "8" },
          ],
        },
        {
          title: "'code' → size = 12",
          body: "Four more letters add four characters: `8 + 4 = 12`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "active",
              },
              pointers: [{ name: "i", index: 8 }],
            },
            { kind: "calc", label: "size", left: "8", op: "+", right: "4", result: "12" },
          ],
        },
        {
          title: "'3' triples: 12 × 3 = 36",
          body:
            "The last character is a digit, so the final decoded length is `12 × 3 = 36`. Python integers never overflow, no matter how large this gets.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 9: "active" },
              pointers: [{ name: "i", index: 9 }],
            },
            { kind: "calc", label: "size", left: "12", op: "×", right: "3", result: "36" },
            { kind: "vars", items: [{ name: "size", value: "36", state: "found" }] },
          ],
        },
        {
          title: "Walk back from the last '3'",
          body:
            "Pass 2 reads `S` backwards. Inside a block that repeats every `size` characters, position `K` is the same as position `K % size` in one copy - and `0` means the last character of the block.\n\n`10 % 36 = 10`, so `K` stays 10: not 0, no match. The digit shrinks the block, `size //= 3` → 12.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why the modulo works",
            text: "A repeated block of length size is a cycle. Index K inside the repetition maps to index K % size inside one copy, with 0 standing for the final character.",
          },
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 9: "active" },
              pointers: [{ name: "i", index: 9 }],
            },
            { kind: "calc", left: "10", op: "mod", right: "36", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "K", value: "10" },
                { name: "size", value: "36 → 12", state: "active" },
              ],
            },
          ],
        },
        {
          title: "'e': 10 mod 12 = 10",
          body:
            "`10 % 12 = 10`, still not 0. A letter accounts for exactly one character, so `size -= 1` → 11.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 8: "active", 9: "visited" },
              pointers: [{ name: "i", index: 8 }],
            },
            { kind: "calc", left: "10", op: "mod", right: "12", result: "10" },
            { kind: "vars", items: [{ name: "size", value: "12 → 11", state: "active" }] },
          ],
        },
        {
          title: "'d': 10 mod 11 = 10",
          body:
            "`10 % 11 = 10`. No zero yet, and `'d'` is a letter: `size -= 1` → 10.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 7: "active", 8: "visited", 9: "visited" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", left: "10", op: "mod", right: "11", result: "10" },
            { kind: "vars", items: [{ name: "size", value: "11 → 10", state: "active" }] },
          ],
        },
        {
          title: "'o': 10 mod 10 = 0 → match",
          body:
            "`10 % 10 = 0` and `'o'` is a letter, so `K == 0 and c.isalpha()` is true: the `K`-th character is the last character of the current block - `'o'`.\n\nNo string was ever built: O(n) time, O(1) space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "S",
              chars: true,
              values: ["l", "e", "e", "t", "2", "c", "o", "d", "e", "3"],
              states: { 6: "active", 7: "visited", 8: "visited", 9: "visited" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "calc",
              left: "10",
              op: "mod",
              right: "10",
              result: "0",
              verdict: "match",
              verdictText: "K == 0 and 'o' is a letter",
            },
            { kind: "answer", label: "return", value: '"o"', sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
