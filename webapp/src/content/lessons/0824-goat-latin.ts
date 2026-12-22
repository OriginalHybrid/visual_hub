import type { Lesson } from "../../lib/types";

export const goatLatin: Lesson = {
  question: 824,
  statement:
    "Convert a sentence to Goat Latin, word by word: if a word starts with a vowel (`a`, `e`, `i`, `o`, `u`, case-insensitive) append `ma`; otherwise move its first letter to the end and append `ma`. Then append one `a` per word position - the first word gets one `a`, the second two, and so on. Join the words with spaces.",
  example: {
    input: 'sentence = "I speak Goat Latin"',
    output: '"Imaa peaksmaaa oatGmaaaa atinLmaaaaa"',
    explanation:
      "I → Imaa (vowel + ma + a), speak → peaksmaaa (rotate + ma + aa), Goat → oatGmaaaa, Latin → atinLmaaaaa.",
  },
  tags: ["String", "Simulation"],
  approaches: [
    {
      id: "literal-simulation",
      name: "Literal simulation",
      tagline: "Scan the vowel string character by character, rotate with loops, and grow the result with +=.",
      time: "O(n + w²)",
      space: "O(n + w²)",
      pseudocode: [
        "result = \"\"",
        "for i, word in enumerate(words, 1):",
        "    first_is_vowel = False",
        "    for ch in vowels:",
        "        if word[0] == ch: first_is_vowel = True",
        "    if first_is_vowel: goat = word",
        "    else: goat = word[1:] + word[0]",
        "    goat += \"ma\"",
        "    for _ in range(i): goat += \"a\"",
        "    result += goat + \" \"",
        "return result[:-1]",
      ],
      code: `def to_goat_latin(sentence):
    vowels = "aeiouAEIOU"
    result = ""
    for i, word in enumerate(sentence.split(), 1):
        first_is_vowel = False
        for ch in vowels:
            if word[0] == ch:
                first_is_vowel = True
        if first_is_vowel:
            goat = word
        else:
            goat = word[1:] + word[0]
        goat += "ma"
        for _ in range(i):
            goat += "a"
        result += goat + " "
    return result[:-1]`,
      steps: [
        {
          title: "Split the sentence into words",
          body:
            "`sentence.split()` gives four words, and `enumerate(..., 1)` numbers them from 1 - that number is how many trailing `a`s each word gets.\n\nThe pointer marks the word being converted.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["I", "speak", "Goat", "Latin"],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "result", value: '""' }] },
          ],
        },
        {
          title: "Word 'I': compare with each vowel",
          body:
            "The inner loop walks through `aeiouAEIOU` and compares `word[0]` with each character. At `'I'` they match, so `first_is_vowel` flips to `True`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["I", "speak", "Goat", "Latin"],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            { kind: "calc", label: "match?", left: "'I'", op: "==", right: "'I'", result: "True" },
            { kind: "vars", items: [{ name: "first_is_vowel", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Vowel → goat = 'I'",
          body:
            "Because `first_is_vowel` is true, the word is kept as is: `goat = 'I'`. No rotation happens for a vowel.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [{ kind: "vars", items: [{ name: "goat", value: "'I'" }] }],
        },
        {
          title: "goat += 'ma' → 'Ima'",
          body: "Every word, vowel or not, gets `ma` appended.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [{ kind: "calc", left: "'I'", op: "+", right: "'ma'", result: "'Ima'" }],
        },
        {
          title: "i = 1 → append one 'a'",
          body:
            "The loop runs `i` times, and `i = 1` for the first word: one `'a'` is appended. The word is `'Imaa'` and it is added to `result`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "trailing a's", left: "'a'", op: "×", right: "1", result: "'a'" },
            { kind: "vars", items: [{ name: "goat", value: "'Imaa'", state: "found" }, { name: "result", value: "'Imaa '" }] },
          ],
        },
        {
          title: "Word 'speak': 's' matches no vowel",
          body:
            "Move to the second word. `word[0] = 's'` is compared with all ten vowels and matches none, so `first_is_vowel` stays `False`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["I", "speak", "Goat", "Latin"],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "word", index: 1 }],
            },
            { kind: "calc", label: "match?", left: "'s'", op: "==", right: "each vowel", result: "False" },
            { kind: "vars", items: [{ name: "first_is_vowel", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Consonant → move 's' to the end",
          body:
            "`goat = word[1:] + word[0]` cuts off the first letter and appends it: `'peak' + 's' = 'peaks'`.\n\nThe arrow shows the first letter travelling to the end.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "p", "e", "a", "k"],
              states: { 0: "active" },
              connectors: [{ from: 0, to: 4, label: "first → end", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "goat", value: "'peaks'" }] },
          ],
        },
        {
          title: "goat += 'ma' → 'peaksma'",
          body: "The `ma` suffix is added after the rotation.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [{ kind: "calc", left: "'peaks'", op: "+", right: "'ma'", result: "'peaksma'" }],
        },
        {
          title: "i = 2 → append 'aa'",
          body:
            "The second word gets two `a`s: `'peaksma' + 'aa' = 'peaksmaaa'`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "trailing a's", left: "'a'", op: "×", right: "2", result: "'aa'" },
            { kind: "vars", items: [{ name: "goat", value: "'peaksmaaa'", state: "found" }, { name: "result", value: "'Imaa peaksmaaa '" }] },
          ],
        },
        {
          title: "Words 3 and 4 finish the sentence",
          body:
            "The same recipe gives `'Goat' → 'oatGmaaaa'` (rotate, `ma`, three `a`s) and `'Latin' → 'atinLmaaaaa'` (rotate, `ma`, four `a`s). Each word is appended to `result` with a trailing space.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "words so far",
              values: ["Imaa", "peaksmaaa", "oatGmaaaa", "atinLmaaaaa"],
              indexLabels: ["1", "2", "3", "4"],
              states: { 2: "visited", 3: "active" },
            },
          ],
        },
        {
          title: "Return the joined sentence",
          body:
            "`result` ends with a space, so `result[:-1]` trims it: the final string is `'Imaa peaksmaaa oatGmaaaa atinLmaaaaa'`.\n\nRepeated `result += ...` copies the whole string every word - the hidden cost of the literal version.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "Imaa peaksmaaa oatGmaaaa atinLmaaaaa",
              sub: "4 words · trailing space trimmed",
            },
          ],
        },
      ],
    },
    {
      id: "suffix-accumulator",
      name: "Running suffix",
      tagline: "Collect words in a list and carry the 'a' suffix forward instead of rebuilding it.",
      time: "O(n + w²)",
      space: "O(n + w²)",
      pseudocode: [
        "words = []",
        "suffix = \"a\"",
        "for word in sentence.split():",
        "    if word[0] in vowels: goat = word + \"ma\"",
        "    else: goat = word[1:] + word[0] + \"ma\"",
        "    words.append(goat + suffix)",
        "    suffix += \"a\"",
        "return \" \".join(words)",
      ],
      code: `def to_goat_latin(sentence):
    vowels = set("aeiouAEIOU")
    words = []
    suffix = "a"
    for word in sentence.split():
        if word[0] in vowels:
            goat = word + "ma"
        else:
            goat = word[1:] + word[0] + "ma"
        words.append(goat + suffix)
        suffix += "a"
    return " ".join(words)`,
      steps: [
        {
          title: "The suffix starts as one 'a'",
          body:
            "Instead of computing `'a' * i` for every word, keep a `suffix` variable: it is `'a'` before the first word and grows by one `'a'` after each append.\n\n`vowels` is a set, so the vowel test is a single O(1) lookup.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "suffix", value: "'a'" }, { name: "words", value: "[]" }] },
          ],
        },
        {
          title: "Word 'I': 'I' in vowels",
          body:
            "The membership test `word[0] in vowels` is computed before anything is built: `'I'` is a vowel, so no rotation is needed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["I", "speak", "Goat", "Latin"],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            { kind: "calc", left: "'I'", op: "in", right: "vowels", result: "True" },
            { kind: "vars", items: [{ name: "suffix", value: "'a'" }] },
          ],
        },
        {
          title: "goat = 'I' + 'ma' = 'Ima'",
          body: "A vowel word is used unchanged, with `ma` appended.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [{ kind: "calc", left: "'I'", op: "+", right: "'ma'", result: "'Ima'" }],
        },
        {
          title: "Attach suffix: 'Ima' + 'a' = 'Imaa'",
          body:
            "The word is finished with the current suffix and pushed into the list: `words = ['Imaa']`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "'Ima'", op: "+", right: "'a'", result: "'Imaa'" },
            { kind: "array", label: "words", values: ["Imaa"], states: { 0: "found" } },
          ],
        },
        {
          title: "Grow the suffix: 'a' → 'aa'",
          body: "One more `a` is appended so the next word gets a longer suffix.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [{ kind: "vars", items: [{ name: "suffix", value: "'aa'", state: "active" }] }],
        },
        {
          title: "Word 'speak': 's' not in vowels → rotate",
          body:
            "`'s' in vowels` is `False`, so the consonant branch runs: `word[1:] + word[0] = 'peaks'`, then `+ 'ma'` gives `'peaksma'`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "p", "e", "a", "k"],
              states: { 0: "active" },
              connectors: [{ from: 0, to: 4, label: "first → end", tone: "amber" }],
            },
            { kind: "calc", left: "'s'", op: "in", right: "vowels", result: "False" },
            { kind: "vars", items: [{ name: "goat", value: "'peaksma'" }] },
          ],
        },
        {
          title: "Attach 'aa' → 'peaksmaaa'",
          body: "`'peaksma' + 'aa'` is appended: `words = ['Imaa', 'peaksmaaa']`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "'peaksma'", op: "+", right: "'aa'", result: "'peaksmaaa'" },
            {
              kind: "array",
              label: "words",
              values: ["Imaa", "peaksmaaa"],
              states: { 0: "visited", 1: "found" },
            },
          ],
        },
        {
          title: "Suffix becomes 'aaa'",
          body: "The suffix keeps one extra `a` per word - exactly the rule of the problem, maintained for free.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [{ kind: "vars", items: [{ name: "suffix", value: "'aaa'", state: "active" }] }],
        },
        {
          title: "Words 3 and 4 use 'aaa' and 'aaaa'",
          body:
            "`'Goat'` rotates to `'oatG'` and gets `'aaa'` → `'oatGmaaaa'`. `'Latin'` rotates to `'atinL'` and gets `'aaaa'` → `'atinLmaaaaa'`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words (final)",
              values: ["Imaa", "peaksmaaa", "oatGmaaaa", "atinLmaaaaa"],
              indexLabels: ["1", "2", "3", "4"],
              states: { 3: "found" },
            },
            { kind: "vars", items: [{ name: "suffix", value: "'aaaaa'" }] },
          ],
        },
        {
          title: "Join → answer",
          body:
            "`' '.join(words)` glues the four finished words with single spaces - no trailing space to trim.\n\nSame O(n + w²) total, dominated by writing the growing suffixes into the output.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "Imaa peaksmaaa oatGmaaaa atinLmaaaaa",
              sub: "O(n + w²) time · O(n + w²) space",
            },
          ],
        },
      ],
    },
    {
      id: "convert-one-liner",
      name: "Convert + join",
      tagline: "A helper returns each goat word, and one join builds the sentence - set test and 'a' * i.",
      time: "O(n + w²)",
      space: "O(n + w²)",
      pseudocode: [
        "vowels = set(\"aeiouAEIOU\")",
        "def convert(word, i):",
        "    if word[0] not in vowels:",
        "        word = word[1:] + word[0]",
        "    return word + \"ma\" + \"a\" * i",
        "return \" \".join(convert(w, i) for i, w in enumerate(words, 1))",
      ],
      code: `def to_goat_latin(sentence):
    vowels = set("aeiouAEIOU")
    def convert(word, i):
        if word[0] not in vowels:
            word = word[1:] + word[0]
        return word + "ma" + "a" * i
    return " ".join(convert(w, i)
                    for i, w in enumerate(sentence.split(), 1))`,
      steps: [
        {
          title: "convert('I', 1): vowel → no rotation",
          body:
            "The helper receives one word and its position. First the vowel test: `'I' in vowels` is `True`, so the `not in` condition is false and `word` is left untouched.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "'I'", op: "in", right: "vowels", result: "True" },
            { kind: "vars", items: [{ name: "word", value: "'I'" }, { name: "i", value: "1" }] },
          ],
        },
        {
          title: "Build 'I' + 'ma' + 'a' = 'Imaa'",
          body:
            "The return line concatenates three pieces: the word, `ma`, and `'a' * i` - one `a` for position 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "suffix", left: "'a'", op: "×", right: "1", result: "'a'" },
            { kind: "calc", left: "'I' + 'ma'", op: "+", right: "'a'", result: "'Imaa'" },
          ],
        },
        {
          title: "convert('speak', 2): 's' is a consonant",
          body:
            "For the second word, `'s' in vowels` is `False`, so `not in` is `True` and the rotation branch is entered.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["I", "speak", "Goat", "Latin"],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "w", index: 1 }],
            },
            { kind: "calc", left: "'s'", op: "in", right: "vowels", result: "False" },
          ],
        },
        {
          title: "Rotate: word[1:] + word[0] = 'peaks'",
          body:
            "The first letter is cut off and glued to the end: `'peak' + 's' = 'peaks'`. The variable `word` is reassigned.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["s", "p", "e", "a", "k"],
              states: { 0: "active" },
              connectors: [{ from: 0, to: 4, label: "first → end", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "word", value: "'peaks'", state: "found" }] },
          ],
        },
        {
          title: "Build 'peaks' + 'ma' + 'aa' = 'peaksmaaa'",
          body:
            "Position 2 gives two `a`s: `'peaks' + 'ma' + 'aa' = 'peaksmaaa'`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "suffix", left: "'a'", op: "×", right: "2", result: "'aa'" },
            { kind: "calc", left: "'peaks' + 'ma'", op: "+", right: "'aa'", result: "'peaksmaaa'" },
          ],
        },
        {
          title: "The rest, then join",
          body:
            "The same helper handles the remaining words: `'Goat'` → `'oatGmaaaa'` and `'Latin'` → `'atinLmaaaaa'`. Finally `' '.join(...)` connects them.\n\nShort and clean - the complicated part is hidden in slicing and string multiplication.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "goat words",
              values: ["Imaa", "peaksmaaa", "oatGmaaaa", "atinLmaaaaa"],
              indexLabels: ["1", "2", "3", "4"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "Imaa peaksmaaa oatGmaaaa atinLmaaaaa",
              sub: "O(n + w²) time · O(n + w²) space",
            },
          ],
        },
      ],
    },
  ],
};
