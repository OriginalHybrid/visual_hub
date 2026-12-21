import type { Lesson } from "../../lib/types";

export const reverseVowels: Lesson = {
  question: 345,
  statement:
    "Given a string `s`, reverse only the vowels in it and return the result. The vowels are `a`, `e`, `i`, `o`, `u` in both lowercase and uppercase; every consonant, digit and symbol stays exactly where it was.",
  example: {
    input: 's = "hello"',
    output: '"holle"',
    explanation:
      "The vowels are 'e' at index 1 and 'o' at index 4 - reversing them puts 'o' at 1 and 'e' at 4.",
  },
  tags: ["Two Pointers", "String"],
  approaches: [
    {
      id: "collect-refill",
      name: "Collect vowels, refill",
      tagline: "Gather every vowel in order, then put them back from the end.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'vowels = set("aeiouAEIOU")',
        "picked = [ch for ch in s if ch in vowels]",
        "result = []",
        "for ch in s:",
        "    if ch in vowels:",
        "        result.append(picked.pop())",
        "    else:",
        "        result.append(ch)",
        'return "".join(result)',
      ],
      code: `def reverse_vowels(s):
    vowels = set("aeiouAEIOU")
    picked = [ch for ch in s if ch in vowels]
    result = []
    for ch in s:
        if ch in vowels:
            result.append(picked.pop())
        else:
            result.append(ch)
    return "".join(result)`,
      steps: [
        {
          title: "Pick the vowels: e, o",
          body:
            "First pass: keep every vowel, in the order it appears. `'h'` no, `'e'` yes, `'l'` no, `'l'` no, `'o'` yes → `picked = [\"e\",\"o\"]`.\n\nThese are the only characters that will move - everything else is copied untouched later.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 1: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "picked",
              chars: true,
              values: ["e", "o"],
              caption: "vowels in their original order",
            },
          ],
        },
        {
          title: "ch = 'h': not a vowel",
          body:
            "Second pass, character by character. Check membership first: `'h' in vowels` is False.\n\nSo the else branch copies it unchanged: `result = [\"h\"]`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "visited" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "calc", left: "'h'", op: "in", right: "vowels", result: "False" },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["h"],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "ch = 'e': vowel → pop 'o'",
          body:
            "`'e' in vowels` is True, so take the **last** picked vowel: `picked.pop()` returns `'o'` - last in, first out - and append it: `result = [\"h\",\"o\"]`, `picked = [\"e\"]`.\n\nThe first vowel of the string just received the last vowel's character. That is the reversal.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            { kind: "calc", left: "'e'", op: "in", right: "vowels", result: "True" },
            {
              kind: "array",
              label: "picked",
              chars: true,
              values: ["e", "o"],
              states: { 1: "out" },
              caption: "'o' was popped",
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["h", "o"],
              states: { 1: "active" },
            },
          ],
        },
        {
          title: "The two l's are copied",
          body:
            "`'l'` is not a vowel, so both `'l'` characters go straight into `result`: `[\"h\",\"o\",\"l\",\"l\"]`.\n\nThey keep their positions - only vowels are ever replaced.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 2: "visited", 3: "visited", 1: "found" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["h", "o", "l", "l"],
              states: { 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "ch = 'o': vowel → pop 'e'",
          body:
            "`'o' in vowels` is True and `picked` still holds `[\"e\"]`, so `picked.pop()` returns `'e'`: `result = [\"h\",\"o\",\"l\",\"l\",\"e\"]`.\n\nThe last vowel of the string got the first vowel's character - the pair is complete.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 4: "active", 1: "found" },
              pointers: [{ name: "ch", index: 4 }],
            },
            { kind: "calc", left: "'o'", op: "in", right: "vowels", result: "True" },
            {
              kind: "array",
              label: "picked",
              chars: true,
              values: ["e"],
              states: { 0: "out" },
              caption: "'e' was popped - picked is now empty",
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["h", "o", "l", "l", "e"],
              states: { 4: "active" },
            },
          ],
        },
        {
          title: "Join: \"holle\"",
          body:
            "The loop is over, `result` holds every character, and `\"\".join(result)` glues it back into a string.\n\nTwo passes over `s` plus one list of vowels - O(n) time and O(n) space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["h", "o", "l", "l", "e"],
              states: { 0: "found", 1: "found", 3: "found", 4: "found" },
              caption: "vowels swapped: o ↔ e",
            },
            { kind: "answer", label: "return", value: '"holle"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "positions-mirror",
      name: "Vowel positions, mirrored",
      tagline: "Record where the vowels sit, then swap the outer positions pairwise.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'vowels = set("aeiouAEIOU")',
        "chars = list(s)",
        "positions = [i for i, ch in enumerate(chars) if ch in vowels]",
        "left, right = 0, len(positions) - 1",
        "while left < right:",
        "    a, b = positions[left], positions[right]",
        "    chars[a], chars[b] = chars[b], chars[a]",
        "    left, right = left + 1, right - 1",
        'return "".join(chars)',
      ],
      code: `def reverse_vowels(s):
    vowels = set("aeiouAEIOU")
    chars = list(s)
    positions = [i for i, ch in enumerate(chars) if ch in vowels]
    left, right = 0, len(positions) - 1
    while left < right:
        a, b = positions[left], positions[right]
        chars[a], chars[b] = chars[b], chars[a]
        left, right = left + 1, right - 1
    return "".join(chars)`,
      steps: [
        {
          title: "Vowels live at 1 and 4",
          body:
            "Instead of collecting the vowel **characters**, collect their **indexes**: `positions = [1, 4]` for `\"hello\"`.\n\nNow reversing the vowels is just pairing the first position with the last, the second with the second-to-last, and so on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 1: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "positions",
              values: [1, 4],
              caption: "indexes of the vowels",
            },
          ],
        },
        {
          title: "left = 0, right = 1",
          body:
            "Two indexes into `positions`: `left` starts at the first vowel slot, `right` at the last one - `len(positions) - 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [1, 4],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "1" },
              ],
            },
          ],
        },
        {
          title: "0 < 1 → enter",
          body: "The slot pointers have not met, so there is a pair to mirror.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "<", right: "1", result: "True" },
            {
              kind: "array",
              label: "positions",
              values: [1, 4],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Read the pair: a = 1, b = 4",
          body:
            "`a = positions[left] = 1` and `b = positions[right] = 4` - the two cells whose characters must trade places.\n\nNothing is swapped yet; we only resolved where the swap will happen.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 1: "active", 4: "active" },
              connectors: [{ from: 1, to: 4, label: "pair", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Swap chars[1] and chars[4]",
          body:
            "`chars[a], chars[b] = chars[b], chars[a]` → `'e'` and `'o'` trade places: `[\"h\",\"o\",\"l\",\"l\",\"e\"]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "o", "l", "l", "e"],
              states: { 1: "found", 4: "found" },
              connectors: [{ from: 1, to: 4, label: "e ↔ o", tone: "mint" }],
            },
          ],
        },
        {
          title: "Mirror the pointers: 1, 0",
          body:
            "`left` moves right and `right` moves left: `left = 1`, `right = 0`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "positions",
              values: [1, 4],
              states: { 0: "out", 1: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "1 < 0 → False → stop",
          body:
            "The slot pointers crossed, so every vowel pair has been swapped. `chars` is `[\"h\",\"o\",\"l\",\"l\",\"e\"]`.\n\nStill O(n) time, but now the work is a clean mirror walk over the vowel slots.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "0", result: "False" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "o", "l", "l", "e"],
              states: { 1: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Join: \"holle\"",
          body: "`\"\".join(chars)` returns the final string.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: '"holle"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers (in place)",
      tagline: "One pointer from each end: skip non-vowels, then swap the two vowels they meet.",
      time: "O(n)",
      space: "O(n) for the list · O(1) extra",
      pseudocode: [
        'vowels = set("aeiouAEIOU")',
        "chars = list(s)",
        "i, j = 0, len(s) - 1",
        "while i < j:",
        "    if chars[i] not in vowels:",
        "        i += 1",
        "    elif chars[j] not in vowels:",
        "        j -= 1",
        "    else:",
        "        chars[i], chars[j] = chars[j], chars[i]",
        "        i, j = i + 1, j - 1",
        'return "".join(chars)',
      ],
      code: `def reverse_vowels(s):
    vowels = set("aeiouAEIOU")
    chars = list(s)
    i, j = 0, len(s) - 1
    while i < j:
        if chars[i] not in vowels:
            i += 1
        elif chars[j] not in vowels:
            j -= 1
        else:
            chars[i], chars[j] = chars[j], chars[i]
            i, j = i + 1, j - 1
    return "".join(chars)`,
      steps: [
        {
          title: "Two pointers on \"leetcode\"",
          body:
            "The example at the top is `\"hello\"`, but `\"leetcode\"` exercises every branch, so trace it here: expected `\"leotcede\"`.\n\n`i` starts at 0, `j` at 7. The idea: `i` only stops on a vowel, `j` only stops on a vowel, and when both stop we swap.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "7" },
              ],
            },
          ],
        },
        {
          title: "0 < 7 → enter",
          body: "The pointers have not met, so keep scanning.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "<", right: "7", result: "True" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "'l' is not a vowel → i = 1",
          body:
            "Check the left side first: `chars[0] = 'l'` is not a vowel, so it cannot be swapped - advance `i` past it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'l'", op: "not in", right: "vowels", result: "True" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Left 'e' is a vowel",
          body:
            "Now `chars[1] = 'e'` **is** a vowel: `'e' not in vowels` is False, so the first branch is skipped and the elif tests the right side.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "'e'", op: "not in", right: "vowels", result: "False" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "muted", 1: "active", 7: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 7, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Right 'e' is a vowel too → swap",
          body:
            "`chars[7] = 'e'` is also a vowel, so the elif is False as well and the else branch runs: swap `chars[1]` and `chars[7]`.\n\nBoth are `'e'`, so the string does not visibly change - but the swap still happens, and the pointers will move past this pair.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "'e'", op: "not in", right: "vowels", result: "False" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "found", 7: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 7, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 7, label: "e ↔ e", tone: "amber" }],
            },
          ],
        },
        {
          title: "Move inward: i = 2, j = 6",
          body: "After the swap both pointers step toward the middle.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "out", 7: "out" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1 → 2", state: "active" },
                { name: "j", value: "7 → 6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Right 'd' is not a vowel → j = 5",
          body:
            "`chars[2] = 'e'` is a vowel, so the if fails. The elif checks the right: `chars[6] = 'd'` is not a vowel → `j` steps left to 5.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "'d'", op: "not in", right: "vowels", result: "True" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "out", 7: "out", 2: "active", 6: "muted" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 5, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Both are vowels → swap 'e' and 'o'",
          body:
            "Now `chars[2] = 'e'` and `chars[5] = 'o'` are both vowels, so the else branch swaps them: `[\"l\",\"e\",\"o\",\"t\",\"c\",\"e\",\"d\",\"e\"]`.\n\nThis is the first visible change - the `'e'` from the right side lands at index 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "o", "t", "c", "e", "d", "e"],
              states: { 2: "found", 5: "found" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 5, label: "e ↔ o", tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "chars[i]", value: "'e' vowel" },
                { name: "chars[j]", value: "'o' vowel" },
              ],
            },
          ],
        },
        {
          title: "Move inward: i = 3, j = 4",
          body: "The swapped pair is finished; both pointers step inward again.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "o", "t", "c", "e", "d", "e"],
              states: { 2: "out", 5: "out" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "'t' is not a vowel → i = 4",
          body:
            "`chars[3] = 't'` is a consonant, so `i` advances to 4 - right onto `j`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "'t'", op: "not in", right: "vowels", result: "True" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "o", "t", "c", "e", "d", "e"],
              states: { 3: "muted" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "4 < 4 → False → stop",
          body:
            "The pointers met, so the loop ends. Every character was visited at most once from each side - O(n) comparisons.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "4", op: "<", right: "4", result: "False" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "o", "t", "c", "e", "d", "e"],
              states: { 2: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Join: \"leotcede\"",
          body:
            "`\"\".join(chars)` gives `\"leotcede\"` - exactly the vowels of `\"leetcode\"` in reverse order (`e, e, o, e` → `e, o, e, e`), with every consonant in place.\n\nOnly two indexes are stored beyond the list copy, so the extra space is O(1).",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "vowels reversed",
              chars: true,
              values: ["e", "o", "e", "e"],
              caption: "original vowel order was e, e, o, e",
            },
            { kind: "answer", label: "return", value: '"leotcede"', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
