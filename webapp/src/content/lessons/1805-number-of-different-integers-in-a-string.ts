import type { Lesson } from "../../lib/types";

export const numberOfDifferentIntegersInAString: Lesson = {
  question: 1805,
  statement:
    "You are given a string `word` made of lowercase English letters and digits. Split it into maximal runs of digits, read every run as an integer (leading zeros are ignored), and return how many distinct integers appear.",
  example: {
    input: 'word = "a123bc34d8ef34"',
    output: "3",
    explanation:
      "The digit runs are 123, 34, 8 and 34. As a set that is {123, 34, 8}, so the answer is 3.",
  },
  tags: ["Hash Table", "String"],
  approaches: [
    {
      id: "split-and-int",
      name: "Split + int()",
      tagline: "Turn letters into spaces, split the digit runs, and let int() normalize each one.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "cleaned = replace every letter with a space",
        "tokens = cleaned.split()        # the digit runs",
        "nums = set()",
        "for token in tokens:",
        "    nums.add(int(token))        # int() drops leading zeros",
        "return len(nums)",
      ],
      code: `def num_different_integers(word):
    cleaned = "".join(c if c.isdigit() else " " for c in word)
    tokens = cleaned.split()
    nums = set()
    for token in tokens:
        nums.add(int(token))
    return len(nums)`,
      steps: [
        {
          title: "Letters become spaces",
          body:
            "Walk the word once: every digit is copied, every letter is replaced by a space. Digit runs stay glued together, letters become separators.\n\n`'a123bc34d8ef34'` becomes `' 123  34 8  34'`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"],
              chars: true,
              states: { 0: "muted", 4: "muted", 5: "muted", 8: "muted", 10: "muted", 11: "muted" },
              caption: "letters are the separators",
            },
            {
              kind: "array",
              label: "cleaned",
              values: ["␣", "1", "2", "3", "␣", "␣", "3", "4", "␣", "8", "␣", "␣", "3", "4"],
              chars: true,
              caption: "␣ marks a space",
            },
          ],
        },
        {
          title: "Split into digit runs",
          body:
            "`.split()` without arguments cuts on any run of whitespace and drops empty pieces, so we get exactly the numbers as strings: `['123', '34', '8', '34']`.\n\nNote `34` appears twice - the set below will handle that.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["123", "34", "8", "34"],
              states: { 0: "active" },
              caption: "4 runs, one of them repeated",
            },
          ],
        },
        {
          title: "int('123') = 123 → add",
          body:
            "Convert the token to an integer - `int` also removes any leading zeros - and add it to the set.\n\nAfter this token, `nums = {123}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["123", "34", "8", "34"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "token", value: "'123'" }, { name: "int(token)", value: "123", state: "active" }] },
            { kind: "hash", label: "nums", entries: [{ key: "123", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "int('34') = 34 → add",
          body: "The second run converts to 34 and joins the set: `nums = {123, 34}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["123", "34", "8", "34"],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "token", value: "'34'" }, { name: "int(token)", value: "34", state: "active" }] },
            {
              kind: "hash",
              label: "nums",
              entries: [
                { key: "123", value: "✓" },
                { key: "34", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "int('8') = 8 → add",
          body: "A single-digit run is just 8: `nums = {123, 34, 8}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["123", "34", "8", "34"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
            },
            { kind: "vars", items: [{ name: "token", value: "'8'" }, { name: "int(token)", value: "8", state: "active" }] },
            {
              kind: "hash",
              label: "nums",
              entries: [
                { key: "123", value: "✓" },
                { key: "34", value: "✓" },
                { key: "8", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "int('34') = 34 → already present",
          body:
            "The last token is 34 again. It converts to 34, but the set already contains it - adding it changes nothing.\n\nThis is why a set, not a list: duplicates collapse automatically.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["123", "34", "8", "34"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "hash",
              label: "nums",
              entries: [
                { key: "123", value: "✓" },
                { key: "34", value: "✓ already here", state: "found" },
                { key: "8", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Return len(nums) = 3",
          body:
            "The set holds three distinct integers, so `len(nums) = 3`.\n\nOne pass to clean, one split, one conversion per run - linear overall.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "nums (final)",
              entries: [
                { key: "123", value: "✓", state: "found" },
                { key: "34", value: "✓", state: "found" },
                { key: "8", value: "✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "distinct integers: 123, 34, 8" },
          ],
        },
      ],
    },
    {
      id: "running-number",
      name: "Build the number while scanning",
      tagline: "No split, no regex: grow the current number digit by digit and flush it when a letter appears.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result, num = set(), none",
        "for c in word + ' ':            # sentinel ends the last run",
        "    if c is a digit:",
        "        num = digit  or  10*num + digit",
        "    elif num is not none:",
        "        result.add(num)         # the run just ended",
        "        num = none",
        "return len(result)",
      ],
      code: `def num_different_integers(word):
    result, num = set(), None
    for c in word + " ":
        if c.isdigit():
            num = int(c) if num is None else 10 * num + int(c)
        elif num is not None:
            result.add(num)
            num = None
    return len(result)`,
      steps: [
        {
          title: "Start: no number is open",
          body:
            "`result` is an empty set and `num` is `None` - there is no digit run in progress.\n\nThe first character is `a`, a letter, so the `elif` finds nothing to flush. Nothing happens.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, pointers: [{ name: "i", index: 0 }], states: { 0: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "result", value: "{}" },
                { name: "num", value: "None" },
              ],
            },
          ],
        },
        {
          title: "Run '123' → num = 123",
          body:
            "Each digit folds into the number: `1` → `1×10+2 = 12` → `12×10+3 = 123`.\n\nThe window shows the run being consumed; no set entry yet, the run is still open.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, window: { from: 1, to: 3 }, pointers: [{ name: "i", index: 3 }], states: { 1: "visited", 2: "visited", 3: "active" } },
            { kind: "calc", label: "last fold", left: "12", op: "× 10 +", right: "3", result: "123" },
            { kind: "vars", items: [{ name: "num", value: "123", state: "active" }] },
          ],
        },
        {
          title: "'b' is a letter → flush 123",
          body:
            "`b` is not a digit and `num` is not `None`, so the run is over: add 123 to the set and reset `num` to `None`.\n\nThe following `c` finds `num` already `None`, so it does nothing.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, pointers: [{ name: "i", index: 4 }], states: { 1: "found", 2: "found", 3: "found", 4: "compare" } },
            { kind: "hash", label: "result", entries: [{ key: "123", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "num after flush", value: "None", state: "muted" }] },
          ],
        },
        {
          title: "Run '34' → num = 34",
          body: "The next run starts at `3` and folds in `4`: `3×10 + 4 = 34`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, window: { from: 6, to: 7 }, pointers: [{ name: "i", index: 7 }], states: { 6: "visited", 7: "active" } },
            { kind: "calc", label: "fold", left: "3", op: "× 10 +", right: "4", result: "34" },
          ],
        },
        {
          title: "'d' flushes 34",
          body: "A letter again - 34 is added: `result = {123, 34}`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, pointers: [{ name: "i", index: 8 }], states: { 6: "found", 7: "found", 8: "compare" } },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "123", value: "✓" },
                { key: "34", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Run '8' → num = 8",
          body: "A single digit: `num` was `None`, so it simply becomes 8.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, window: { from: 9, to: 9 }, pointers: [{ name: "i", index: 9 }], states: { 9: "active" } },
            { kind: "vars", items: [{ name: "num", value: "8" }] },
          ],
        },
        {
          title: "'e' flushes 8",
          body: "The letter ends the run: `result = {123, 34, 8}`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "123", value: "✓" },
                { key: "34", value: "✓" },
                { key: "8", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Last run '34' → num = 34",
          body: "The final run folds to 34 again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, window: { from: 12, to: 13 }, pointers: [{ name: "i", index: 13 }], states: { 12: "visited", 13: "active" } },
            { kind: "calc", left: "3", op: "× 10 +", right: "4", result: "34", verdict: "match", verdictText: "same value as before" },
          ],
        },
        {
          title: "Sentinel ' ' flushes the last 34",
          body:
            "Appending a space guarantees the final run is flushed even though the word ended on a digit. 34 is already in the set, so the size does not change.\n\nWithout the sentinel the last number would be lost.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why the sentinel",
            text: "The flush only happens on a non-digit. One extra space makes the end of the string behave exactly like a letter.",
          },
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "123", value: "✓" },
                { key: "34", value: "✓ already here", state: "found" },
                { key: "8", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Return len(result) = 3",
          body: "Three distinct numbers were collected: 123, 34 and 8.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "one pass, no split, no regex" },
          ],
        },
      ],
    },
    {
      id: "two-pointers-strip-zeros",
      name: "Two pointers + strip zeros",
      tagline: "Find each digit run in place, drop its leading zeros, and store the normalized slice.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result, i, n = set(), 0, len(word)",
        "while i < n:",
        "    if word[i] is not a digit: i += 1; continue",
        "    j = i",
        "    while j < n and word[j] is a digit: j += 1     # run = word[i:j]",
        "    while i < j - 1 and word[i] == '0': i += 1     # strip zeros",
        "    result.add(word[i:j])",
        "    i = j",
        "return len(result)",
      ],
      code: `def num_different_integers(word):
    result, i, n = set(), 0, len(word)
    while i < n:
        if not word[i].isdigit():
            i += 1
            continue
        j = i
        while j < n and word[j].isdigit():
            j += 1
        while i < j - 1 and word[i] == "0":
            i += 1
        result.add(word[i:j])
        i = j
    return len(result)`,
      steps: [
        {
          title: "i = 0: 'a' is not a digit → skip",
          body:
            "`i` is the scanner. A letter means there is no run here, so `i` moves right by one.\n\nNothing is stored - only digit runs ever reach the set.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, pointers: [{ name: "i", index: 0 }], states: { 0: "muted" } },
            { kind: "vars", items: [{ name: "i", value: "0 → 1", state: "active" }] },
          ],
        },
        {
          title: "i = 1: extend j over '123'",
          body:
            "`word[1]` is a digit, so a run starts. `j` starts at `i` and walks right while characters are digits - it stops at index 4 (`b`).\n\nThe run is the half-open slice `word[1:4] = '123'`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, pointers: [{ name: "i", index: 1 }], window: { from: 1, to: 3 }, states: { 1: "active", 2: "active", 3: "active", 4: "compare" }, caption: "j = 4 - one past the run" },
          ],
        },
        {
          title: "Strip leading zeros: none here",
          body:
            "This inner loop advances `i` while the current character is `0` **and** at least one digit would remain. `word[1] = '1'`, so nothing is stripped.\n\nIf the run were `'00123'`, `i` would move twice and the stored slice would be `'123'`.",
          pseudoLine: 6,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why i < j - 1",
            text: "The condition always leaves the last digit, so a run of zeros becomes '0' - never an empty string.",
          },
          visual: [
            { kind: "array", label: "run word[i:j]", values: ["1", "2", "3"], chars: true, states: { 0: "active", 1: "muted", 2: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "word[i]", value: "'1'", state: "found" },
                { name: "normalized", value: "'123'" },
              ],
            },
          ],
        },
        {
          title: "Add '123', jump i to j",
          body:
            "The normalized slice goes into the set, then `i = j` jumps straight past the whole run - the digits are never visited twice.\n\n`result = {'123'}`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "result", entries: [{ key: "'123'", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "i", value: "4 ( = j )", state: "active" }] },
          ],
        },
        {
          title: "i = 6: extend j over '34'",
          body:
            "The letters `b` and `c` are skipped one by one until index 6. There a new run starts and `j` reaches 8 (`d`).",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, pointers: [{ name: "i", index: 6 }], window: { from: 6, to: 7 }, states: { 4: "muted", 5: "muted", 6: "active", 7: "active", 8: "compare" } },
          ],
        },
        {
          title: "Normalize + add '34'",
          body:
            "No leading zero, so the slice is already normalized. Add it: `result = {'123', '34'}`.\n\nNotice we store strings, not ints - `'034'` and `'34'` only need to become the same string, which a zero strip guarantees.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "result", entries: [{ key: "'123'", value: "✓" }, { key: "'34'", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Run '8' → normalize + add",
          body:
            "At index 9 the run is a single digit. `j` advances once, the zero strip does nothing, and `'8'` joins the set.\n\n`result = {'123', '34', '8'}`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, pointers: [{ name: "i", index: 9 }], window: { from: 9, to: 9 }, states: { 9: "active", 10: "compare" } },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "'123'", value: "✓" },
                { key: "'34'", value: "✓" },
                { key: "'8'", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Last run '34' at index 12",
          body: "The final run spans indices 12-13, so `j = 14` and the slice is `'34'`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "word", values: ["a", "1", "2", "3", "b", "c", "3", "4", "d", "8", "e", "f", "3", "4"], chars: true, pointers: [{ name: "i", index: 12 }], window: { from: 12, to: 13 }, states: { 12: "active", 13: "active" } },
          ],
        },
        {
          title: "Add '34' → already in the set",
          body:
            "The normalized string equals the one stored earlier, so the set keeps a single `'34'`.\n\nThis is the entire duplicate rule: normalize first, then compare.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "'123'", value: "✓" },
                { key: "'34'", value: "✓ already here", state: "found" },
                { key: "'8'", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "Return len(result) = 3",
          body:
            "`i` reached the end of the word. Three distinct normalized runs were stored, so the answer is 3.\n\nEvery character is visited by `i` or `j` exactly once - O(n) time, and no integer conversion at all, so arbitrarily long numbers are safe.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n) · no int conversion · leading zeros stripped" },
          ],
        },
      ],
    },
  ],
};
