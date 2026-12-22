import type { Lesson } from "../../lib/types";

export const sentenceSimilarityIII: Lesson = {
  question: 1813,
  statement:
    "You are given two sentences `sentence1` and `sentence2`, each a list of words separated by single spaces. They are similar if you can insert one arbitrary sentence (a run of words, possibly empty) inside one of them - at a word boundary - so that the two become equal. Return `true` if they are similar, `false` otherwise.",
  example: {
    input: 'sentence1 = "My name is Haley", sentence2 = "My Haley"',
    output: "true",
    explanation: 'Insert "name is" into sentence2 after "My": "My name is Haley".',
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "try-every-insertion",
      name: "Try every insertion",
      tagline: "Enumerate every contiguous block of the longer sentence and delete it.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "w1 = sentence1.split()",
        "w2 = sentence2.split()",
        "if len(w1) > len(w2): swap w1, w2       # w1 is the shorter",
        "for i in range(len(w2) + 1):            # insertion point",
        "    for j in range(i, len(w2) + 1):     # insert w2[i:j]",
        "        if w2[:i] + w2[j:] == w1:",
        "            return True",
        "return False",
      ],
      code: `def are_sentences_similar(sentence1, sentence2):
    w1, w2 = sentence1.split(), sentence2.split()
    if len(w1) > len(w2):
        w1, w2 = w2, w1
    for i in range(len(w2) + 1):
        for j in range(i, len(w2) + 1):
            if w2[:i] + w2[j:] == w1:
                return True
    return False`,
      steps: [
        {
          title: "Split into words",
          body:
            "Sentences are just lists of words, so `split()` turns each into one. `sentence1` has 4 words, `sentence2` has 2.\n\nInserting one block into either sentence is the same as deleting one block from the longer one - so from here we only delete from `w2` and compare with `w1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sentence1.split()",
              values: ["My", "name", "is", "Haley"],
            },
            { kind: "array", label: "sentence2.split()", values: ["My", "Haley"] },
            {
              kind: "vars",
              items: [
                { name: "words in 1", value: "4" },
                { name: "words in 2", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Keep the shorter as w1",
          body:
            "The swap puts the 2-word sentence in `w1` and the 4-word one in `w2`. The question becomes: can we delete one contiguous block from `w2` to get `w1`?",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "array", label: "w1 (shorter)", values: ["My", "Haley"], states: { 0: "active", 1: "active" } },
            { kind: "array", label: "w2 (longer)", values: ["My", "name", "is", "Haley"] },
            {
              kind: "vars",
              items: [
                { name: "len(w1)", value: "2" },
                { name: "len(w2)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Probe i = 0, j = 0: delete nothing",
          body:
            "The loops try every block `w2[i:j]`. They start with an empty block at `i = j = 0`, so the candidate is `w2` itself: `[My, name, is, Haley]`.\n\nIt does not equal `w1 = [My, Haley]`, so `j` grows.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "w2[:0] + w2[0:]",
              values: ["My", "name", "is", "Haley"],
            },
            {
              kind: "vars",
              items: [
                { name: "equal to w1?", value: "no", state: "muted" },
                { name: "try next", value: "j = 1" },
              ],
            },
          ],
        },
        {
          title: "i = 0, j = 1: delete 'My'",
          body:
            "Now the block is `[My]`: `w2[:0] + w2[1:] = [name, is, Haley]`.\n\nStill not `w1` - the words `name` and `is` sit in the middle, so `My` at the front must stay.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              states: { 0: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            { kind: "array", label: "w2[:0] + w2[1:]", values: ["name", "is", "Haley"] },
            { kind: "vars", items: [{ name: "equal to w1?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 1, j = 3: delete 'name is'",
          body:
            "Start the block at `i = 1` and grow it to `j = 3`: deleting `[name, is]` leaves `[My, Haley]`.\n\nThat equals `w1`, so the condition fires.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              states: { 1: "out", 2: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "w2[:1] + w2[3:]",
              values: ["My", "Haley"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "equal to w1?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Return true",
          body:
            "The first working block returns True at once. Had no block matched, both loops would finish and return False - `\"of\"` vs `\"A lot of words\"` is such a case: no deletion leaves exactly `[of]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              states: { 1: "found", 2: "found" },
              caption: 'the deleted block is the inserted sentence "name is"',
            },
            { kind: "answer", label: "return", value: "true", sub: 'insert "name is" into "My Haley"' },
          ],
        },
      ],
    },
    {
      id: "split-point",
      name: "Split point",
      tagline: "The kept words must be a prefix plus a suffix, so try every split of the shorter sentence.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "w1 = sentence1.split()",
        "w2 = sentence2.split()",
        "if len(w1) > len(w2): swap w1, w2       # w1 shorter",
        "for k in range(len(w1) + 1):            # split w1 after k words",
        "    if w2[:k] != w1[:k]: continue       # prefix must match",
        "    tail = len(w2) - (len(w1) - k)      # where the suffix starts in w2",
        "    if w2[tail:] == w1[k:]:",
        "        return True",
        "return False",
      ],
      code: `def are_sentences_similar(sentence1, sentence2):
    w1, w2 = sentence1.split(), sentence2.split()
    if len(w1) > len(w2):
        w1, w2 = w2, w1
    for k in range(len(w1) + 1):
        if w2[:k] != w1[:k]:
            continue
        tail = len(w2) - (len(w1) - k)
        if w2[tail:] == w1[k:]:
            return True
    return False`,
      steps: [
        {
          title: "Split and keep the shorter",
          body:
            "Same start: split both sentences and make `w1` the shorter word list. Only `w1`'s words have to be accounted for - the extra words of `w2` are the inserted block.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "array", label: "w1 (shorter)", values: ["My", "Haley"] },
            { kind: "array", label: "w2 (longer)", values: ["My", "name", "is", "Haley"] },
            {
              kind: "vars",
              items: [
                { name: "len(w1)", value: "2" },
                { name: "len(w2)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "k = 0: the prefix is empty",
          body:
            "Split `w1` after `k` words: prefix `w1[:k]`, suffix `w1[k:]`. For `k = 0` the prefix is empty, so `w2[:0] == w1[:0]` trivially. The suffix is all of `w1`: `[My, Haley]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "w1",
              values: ["My", "Haley"],
              pointers: [{ name: "k", index: 0 }],
              caption: "k is the split point: k words in the prefix, the rest in the suffix",
            },
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              pointers: [{ name: "k", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "prefix check", value: "[] == [] ✓", state: "found" }] },
          ],
        },
        {
          title: "Where must the suffix sit? tail = 2",
          body:
            "The suffix has `len(w1) - k = 2` words and must be the **end** of `w2`, so it starts at `tail = len(w2) - 2 = 4 - 2 = 2`.\n\nCompare `w2[2:] = [is, Haley]` with `w1[0:] = [My, Haley]` - not equal, so try the next `k`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "tail = len(w2) − (len(w1) − k)", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              pointers: [{ name: "tail", index: 2, tone: "mint" }],
            },
            {
              kind: "array",
              label: "w2[2:] vs w1[0:]",
              values: ["is", "Haley"],
              states: { 0: "compare", 1: "compare" },
            },
            { kind: "vars", items: [{ name: "equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "k = 1: prefix [My] matches",
          body:
            "Now `k = 1`: `w2[:1] = [My]` equals `w1[:1]`, so the prefix check passes. The suffix is only `[Haley]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "w1",
              values: ["My", "Haley"],
              states: { 0: "found" },
              pointers: [{ name: "k", index: 1 }],
            },
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              states: { 0: "found" },
              pointers: [{ name: "k", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "prefix check", value: "[My] == [My] ✓", state: "found" }] },
          ],
        },
        {
          title: "tail = 3 and w2[3:] = [Haley]",
          body:
            "Compute the suffix start: `tail = 4 - (2 - 1) = 3`. Then `w2[3:] = [Haley]` and `w1[1:] = [Haley]` - equal!",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "tail = len(w2) − (len(w1) − k)", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              pointers: [{ name: "tail", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "w2[3:] = w1[1:]",
              values: ["Haley"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Return true",
          body:
            "A split point whose prefix and suffix both match means the middle of `w2` (`[name, is]`) is exactly the inserted sentence. Return True.\n\nFor `\"of\"` vs `\"A lot of words\"`: `k = 0` needs `w2[3:] = [words]` to equal `[of]`, and `k = 1` needs the prefix `[A]` to equal `[of]` - neither works, so False.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "true", sub: "prefix [My] + suffix [Haley]" }],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Grow the matching prefix and suffix at the same time; the shorter sentence must be covered.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "w1 = sentence1.split()",
        "w2 = sentence2.split()",
        "if len(w1) > len(w2): swap w1, w2       # w1 shorter",
        "i = 0",
        "while i < len(w1) and w1[i] == w2[i]:",
        "    i += 1                              # matched prefix",
        "j = 0",
        "while j < len(w1) - i and w1[-1 - j] == w2[-1 - j]:",
        "    j += 1                              # matched suffix",
        "return i + j == len(w1)",
      ],
      code: `def are_sentences_similar(sentence1, sentence2):
    w1, w2 = sentence1.split(), sentence2.split()
    if len(w1) > len(w2):
        w1, w2 = w2, w1
    i = 0
    while i < len(w1) and w1[i] == w2[i]:
        i += 1
    j = 0
    while j < len(w1) - i and w1[-1 - j] == w2[-1 - j]:
        j += 1
    return i + j == len(w1)`,
      steps: [
        {
          title: "Split and shorten",
          body:
            "Split both sentences and swap so `w1` is the shorter list: `[My, Haley]` against `[My, name, is, Haley]`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            { kind: "array", label: "w1 (shorter)", values: ["My", "Haley"] },
            { kind: "array", label: "w2 (longer)", values: ["My", "name", "is", "Haley"] },
          ],
        },
        {
          title: "Prefix: My vs My",
          body:
            "`i` walks from the front while the words agree. At `i = 0`: `w1[0] = My` and `w2[0] = My` - equal.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "w1",
              values: ["My", "Haley"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "w1[i]", value: "My" },
                { name: "w2[i]", value: "My" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Match → i = 1, then Haley vs name",
          body:
            "The match increments `i` to 1. The next test fails: `w1[1] = Haley` but `w2[1] = name`. The matched prefix is just `[My]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "w1",
              values: ["My", "Haley"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "Suffix: Haley vs Haley",
          body:
            "`j` counts matches from the **back**. At `j = 0`: `w1[-1] = Haley` and `w2[-1] = Haley` - equal.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "w1",
              values: ["My", "Haley"],
              states: { 1: "active" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "array",
              label: "w2",
              values: ["My", "name", "is", "Haley"],
              states: { 3: "compare" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "Match → j = 1, budget used up",
          body:
            "`j` becomes 1. The loop also guards `j < len(w1) - i = 1`, which is now false - the two matches already cover every word of `w1`.\n\nWords left to explain: `len(w1) - i - j = 2 - 1 - 1 = 0`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "len(w1) − (i + j)", left: "2", op: "−", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "j", value: "1" },
                { name: "unmatched", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i + j == len(w1) → true",
          body:
            "`1 + 1 = 2` equals the length of `w1`, so every word of the shorter sentence was matched from one end or the other. The unmatched middle of `w2` is the inserted sentence. Return True.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              label: "i + j",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "== len(w1) = 2",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
