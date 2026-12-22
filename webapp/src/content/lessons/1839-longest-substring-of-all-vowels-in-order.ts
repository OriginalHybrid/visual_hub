import type { Lesson } from "../../lib/types";

export const longestSubstringOfAllVowelsInOrder: Lesson = {
  question: 1839,
  statement:
    "A string is beautiful if it contains all five vowels `a`, `e`, `i`, `o`, `u`, consists only of vowels, and its letters are in non-decreasing order. Given `word`, return the length of the longest beautiful substring, or `0` if none exists.",
  example: {
    input: 'word = "aeiaaioaaaaeiiiiouuuooaauuaeiu"',
    output: "13",
    explanation: 'The substring at indices 7..19 is "aaaaeiiiiouuu": all five vowels in order, length 13.',
  },
  tags: ["String", "Sliding Window"],
  approaches: [
    {
      id: "try-every-start",
      name: "Try every start",
      tagline: "From each index, extend while the letters stay vowels in order and count the distinct vowels seen.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        'vowels = "aeiou"',
        "best = 0",
        "for start in range(n):",
        "    seen = set()",
        "    for end from start to n-1:",
        "        ch = word[end]",
        "        if ch not in vowels or ch < word[end-1]: break",
        "        seen.add(ch)",
        "        if len(seen) == 5:",
        "            best = max(best, end - start + 1)",
        "return best",
      ],
      code: `def longest_beautiful_substring(word):
    vowels = "aeiou"
    best = 0
    for start in range(len(word)):
        seen = set()
        for end in range(start, len(word)):
            ch = word[end]
            if ch not in vowels or (end > start and ch < word[end - 1]):
                break
            seen.add(ch)
            if len(seen) == 5:
                best = max(best, end - start + 1)
    return best`,
      steps: [
        {
          title: "Every start, extended fully",
          body:
            "A beautiful substring is a stretch of vowels in non-decreasing order that contains all five of them. The literal way: start at every index, extend while that stays true, and track how many distinct vowels the stretch has seen.\n\n30 characters give at most 30·31/2 = 465 stretches to try.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "start = 0: a → e → i, then reset",
          body:
            "From index 0 the stretch is `a, e, i`, so `seen = {a, e, i}`. The next letter is `a`, and `a < i` breaks the order - the inner loop stops.\n\nNo `u` was ever seen, so this start contributes nothing.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "out" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "seen", value: "{a, e, i}" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "start = 7: the long ordered run",
          body:
            "Index 7 begins `a a a a e i i i i o u u u`. Every next letter is ≥ the previous one, so the stretch keeps growing. When the first `u` arrives at index 17 all five vowels are present: length `17 - 7 + 1 = 11` → `best = 11`.\n\nTwo more `u`s follow: lengths 12 and 13 → `best = 13`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
              states: { 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited", 13: "visited", 14: "visited", 15: "visited", 16: "visited", 17: "visited", 18: "visited", 19: "active" },
              window: { from: 7, to: 19 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "a", value: "✓", state: "found" },
                { key: "e", value: "✓", state: "found" },
                { key: "i", value: "✓", state: "found" },
                { key: "o", value: "✓", state: "found" },
                { key: "u", value: "✓", state: "found" },
              ],
            },
            { kind: "calc", label: "length = end + 1 − start", left: "20", op: "−", right: "7", result: "13" },
          ],
        },
        {
          title: "start = 7 stops at the o",
          body:
            "At index 20 comes `o`, and `o < u` - the run is no longer non-decreasing, so it breaks. Window `[7..19]` is the best this start can offer: 13.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
              states: { 19: "visited", 20: "out" },
              window: { from: 7, to: 19 },
              caption: "o < u breaks the non-decreasing run",
            },
            { kind: "vars", items: [{ name: "best", value: "13" }] },
          ],
        },
        {
          title: "start = 26: only four vowels",
          body:
            "The last start reaches `a e i u` and the word simply ends. `seen` holds only four vowels, so `len(seen) == 5` never fires again.\n\nNo other start beats 13.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
              states: { 26: "visited", 27: "visited", 28: "visited", 29: "active" },
              window: { from: 26, to: 29 },
            },
            { kind: "vars", items: [{ name: "seen", value: "{a, e, i, u}" }, { name: "best", value: "13" }] },
          ],
        },
        {
          title: "Return 13",
          body:
            "Every start was extended to its limit - quadratic work, because the same stretch is re-checked from many starts.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "13", sub: '"aaaaeiiiiouuu" at indices 7..19' }],
        },
      ],
    },
    {
      id: "runs-of-equal-letters",
      name: "Group equal letters into runs",
      tagline: 'Compress the word into (letter, length) runs, then look for five consecutive runs spelling "aeiou".',
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "runs = []",
        "for ch in word:",
        "    if runs and runs[-1].letter == ch: runs[-1].count += 1",
        "    else: runs.append([ch, 1])",
        "best = 0",
        "for i in range(len(runs) - 4):",
        '    if the next 5 run letters spell "aeiou":',
        "        best = max(best, sum of the 5 run lengths)",
        "return best",
      ],
      code: `def longest_beautiful_substring(word):
    runs = []
    for ch in word:
        if runs and runs[-1][0] == ch:
            runs[-1][1] += 1
        else:
            runs.append([ch, 1])
    best = 0
    for i in range(len(runs) - 4):
        letters = "".join(r[0] for r in runs[i:i + 5])
        if letters == "aeiou":
            best = max(best, sum(r[1] for r in runs[i:i + 5]))
    return best`,
      steps: [
        {
          title: "Compress into runs",
          body:
            "Consecutive equal letters behave identically, so merge them into runs of `(letter, length)`. A beautiful substring must start inside an `a` run and end inside a `u` run with no repeats in between - so it is exactly a block of five consecutive runs spelling `a, e, i, o, u`.\n\nThe 30-letter word collapses to 18 runs.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
            },
            {
              kind: "array",
              label: "runs",
              chars: true,
              values: ["a","e","i","a","i","o","a","e","i","o","u","o","a","u","a","e","i","u"],
              indexLabels: [1,1,1,2,1,1,4,1,4,1,3,2,2,2,1,1,1,1],
              caption: "each tile is a run · the small number under it is its length",
            },
          ],
        },
        {
          title: "i = 0: a e i a i ≠ aeiou",
          body:
            'The first five runs spell `aeiai` - the `a` run appears twice, so this window is not beautiful. The scan simply moves the window one run right.',
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "runs",
              chars: true,
              values: ["a","e","i","a","i","o","a","e","i","o","u","o","a","u","a","e","i","u"],
              indexLabels: [1,1,1,2,1,1,4,1,4,1,3,2,2,2,1,1,1,1],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare" },
              window: { from: 0, to: 4 },
            },
            { kind: "vars", items: [{ name: "window", value: "aeiai" }, { name: "match", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 6: a e i o u - match",
          body:
            "Sliding one run at a time, the window starting at index 6 spells exactly `a e i o u` - all five vowels, each once, in order.\n\nSo this block of runs is a beautiful substring; now its length needs to be added up.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "runs",
              chars: true,
              values: ["a","e","i","a","i","o","a","e","i","o","u","o","a","u","a","e","i","u"],
              indexLabels: [1,1,1,2,1,1,4,1,4,1,3,2,2,2,1,1,1,1],
              states: { 6: "compare", 7: "compare", 8: "compare", 9: "compare", 10: "compare" },
              window: { from: 6, to: 10 },
            },
            { kind: "vars", items: [{ name: "window", value: "aeiou" }, { name: "match", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Sum the five lengths: 13",
          body:
            "Every run in the block can be kept, so the candidate length is `4 + 1 + 4 + 1 + 3 = 13`, and `best` jumps from 0 to 13.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "runs",
              chars: true,
              values: ["a","e","i","a","i","o","a","e","i","o","u","o","a","u","a","e","i","u"],
              indexLabels: [1,1,1,2,1,1,4,1,4,1,3,2,2,2,1,1,1,1],
              states: { 6: "found", 7: "found", 8: "found", 9: "found", 10: "found" },
              window: { from: 6, to: 10 },
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "4" },
                { name: "e", value: "1" },
                { name: "i", value: "4" },
                { name: "o", value: "1" },
                { name: "u", value: "3" },
                { name: "sum", value: "13", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Keep sliding: no other match",
          body:
            "i = 7 gives `eiouo`, i = 8 gives `iouoa`, ... - every later window repeats a letter or misses one. Only i = 6 matched, so `best` stays 13.\n\nOne pass builds the runs, one pass slides over them: O(n) time.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "runs",
              chars: true,
              values: ["a","e","i","a","i","o","a","e","i","o","u","o","a","u","a","e","i","u"],
              indexLabels: [1,1,1,2,1,1,4,1,4,1,3,2,2,2,1,1,1,1],
              states: { 7: "compare", 8: "compare", 9: "compare", 10: "compare", 11: "compare" },
              window: { from: 7, to: 11 },
            },
            { kind: "vars", items: [{ name: "window", value: "eiouo" }, { name: "best", value: "13" }] },
          ],
        },
        {
          title: "Return 13",
          body:
            "The longest block of runs spelling `aeiou` in order is the one at index 6, and its total length is 13.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "13", sub: "runs 6..10: 4 + 1 + 4 + 1 + 3" }],
        },
      ],
    },
    {
      id: "ordered-vowel-run",
      name: "One pass, ordered vowel run",
      tagline: "Track the current non-decreasing run and how many distinct vowels it has climbed through; record its length whenever all five are present.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "length = count = 1",
        "for i in range(n - 1):",
        "    if word[i] > word[i + 1]:",
        "        length = count = 1        # order broke: restart",
        "    else:",
        "        length += 1",
        "        if word[i] < word[i + 1]: count += 1",
        "    if count == 5:                # all five vowels seen",
        "        best = max(best, length)",
        "return best",
      ],
      code: `def longest_beautiful_substring(word):
    best = 0
    length = count = 1
    for i in range(len(word) - 1):
        if word[i] > word[i + 1]:
            length = count = 1
        else:
            length += 1
            if word[i] < word[i + 1]:
                count += 1
        if count == 5:
            best = max(best, length)
    return best`,
      steps: [
        {
          title: "One run, two counters",
          body:
            "The word only holds vowels, so a beautiful substring is exactly a non-decreasing run that has climbed through all five letters. Keep `length` of the current run and `count` of distinct vowels in it - a new vowel appears exactly when the letter strictly increases.\n\nBoth counters start at 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "1" },
                { name: "count", value: "1" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 2: i > a → restart",
          body:
            "`a → e → i` kept the run growing (length 3, count 3). But `word[2] = i` is followed by `a`: `i > a` is true, so the run restarts at the `a` with `length = count = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
              states: { 0: "visited", 1: "visited", 2: "out", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "1" },
                { name: "count", value: "1" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 16: o < u → count = 5",
          body:
            "From the `a` at index 7 the run never decreases: four a's, e, four i's, o, and now u. Each strict increase bumped `count`, so at `i = 16` (`o < u`) it reaches `4 + 1 = 5`.\n\n`length` is 11 at that moment.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
              states: { 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited", 13: "visited", 14: "visited", 15: "visited", 16: "active", 17: "compare" },
              pointers: [{ name: "i", index: 16 }],
              window: { from: 7, to: 17 },
            },
            { kind: "calc", label: "count", left: "4", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "length", value: "11" }] },
          ],
        },
        {
          title: "count == 5 → best = 13",
          body:
            "All five vowels are in the run, so `best = max(0, 11) = 11`. The next two letters are also `u`: not strictly greater, so `count` stays 5 while `length` grows to 12 and then 13 - each one updates `best`.\n\n`best = 13`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
              states: { 7: "found", 8: "found", 9: "found", 10: "found", 11: "found", 12: "found", 13: "found", 14: "found", 15: "found", 16: "found", 17: "found", 18: "found", 19: "found" },
              window: { from: 7, to: 19 },
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "13" },
                { name: "count", value: "5" },
                { name: "best", value: "13", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 19: u > o → restart",
          body:
            "The next letter is `o` and `u > o`, so the run restarts. Everything after is shorter: from index 22 the run only reaches `a → u` (count 2), and the final `a e i u` never sees an `o` (count 4).\n\n`best` stays 13.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a","e","i","a","a","i","o","a","a","a","a","e","i","i","i","i","o","u","u","u","o","o","a","a","u","u","a","e","i","u"],
              states: { 7: "found", 8: "found", 9: "found", 10: "found", 11: "found", 12: "found", 13: "found", 14: "found", 15: "found", 16: "found", 17: "found", 18: "found", 19: "found", 20: "out" },
              pointers: [{ name: "i", index: 19 }],
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "1" },
                { name: "count", value: "1" },
                { name: "best", value: "13" },
              ],
            },
          ],
        },
        {
          title: "Return 13",
          body:
            "One pass over the word, two integer counters - O(n) time and O(1) space. This is the expected interview solution.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "13", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
