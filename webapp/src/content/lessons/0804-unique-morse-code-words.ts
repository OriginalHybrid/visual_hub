import type { Lesson } from "../../lib/types";

export const uniqueMorseCodeWords: Lesson = {
  question: 804,
  statement:
    "International Morse Code encodes each letter as a sequence of dots and dashes. Given an array of strings `words`, transform each word by concatenating the Morse code of its letters, and return how many **different** transformations appear.",
  example: {
    input: 'words = ["gin","zen","gig","msg"]',
    output: "2",
    explanation:
      'gin and zen both become "--...-.", while gig and msg both become "--...--.", so there are 2 distinct codes.',
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "list-scan",
      name: "List + linear scan",
      tagline: "Build each Morse code, then compare it with every code seen so far.",
      time: "O(n² · L)",
      space: "O(n · L)",
      pseudocode: [
        "codes = []",
        "for word in words:",
        "    code = morse of word, letter by letter",
        "    if code not in codes:",
        "        codes.append(code)",
        "return len(codes)",
      ],
      code: `def unique_morse_representations(words):
    MORSE = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..",
             ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.",
             "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."]
    codes = []
    for word in words:
        code = ""
        for ch in word:
            code += MORSE[ord(ch) - ord('a')]
        if code not in codes:
            codes.append(code)
    return len(codes)`,
      steps: [
        {
          title: "Encode gin letter by letter",
          body:
            "For each letter, look up its position in the Morse table and append its code: `g → \"--.\"`, `i → \"..\"`, `n → \"-.\"`.\n\nThe concatenation is `code = \"--...-.\"`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["g", "i", "n"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "MORSE lookup",
              entries: [
                { key: "g", value: "--." },
                { key: "i", value: ".." },
                { key: "n", value: "-." },
              ],
            },
            { kind: "vars", items: [{ name: "code", value: "--...-." }] },
          ],
        },
        {
          title: "gin is new → append",
          body:
            "Scan `codes` for `--...-.`: the list is empty, so there is no match and `code not in codes` is true.\n\nAppend it: `codes = [\"--...-.\"]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "codes", entries: [{ key: "[0]", value: "--...-.", state: "new" }] },
            { kind: "vars", items: [{ name: "len(codes)", value: "1" }] },
          ],
        },
        {
          title: "Encode zen",
          body:
            "`z → \"--..\"`, `e → \".\"`, `n → \"-.\"`, so `code = \"--..\" + \".\" + \"-.\" = \"--...-.\"`.\n\nThat is exactly the same string as gin - a coincidence of the dots and dashes, not of the letters.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["z", "e", "n"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "MORSE lookup",
              entries: [
                { key: "z", value: "--.." },
                { key: "e", value: "." },
                { key: "n", value: "-." },
              ],
            },
            { kind: "vars", items: [{ name: "code", value: "--...-." }] },
          ],
        },
        {
          title: "zen is already there → skip",
          body:
            "The linear scan compares `--...-.` with `codes[0]` - equal on the first try, so the check fails and nothing is appended.\n\nThe list stays at length 1, but we had to touch every stored code to be sure.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "codes", entries: [{ key: "[0]", value: "--...-.", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "match at", value: "index 0" },
                { name: "len(codes)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Encode gig",
          body:
            "`g → \"--.\"`, `i → \"..\"`, `g → \"--.\"`, so `code = \"--.\" + \"..\" + \"--.\" = \"--...--.\"`.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["g", "i", "g"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "MORSE lookup",
              entries: [
                { key: "g", value: "--." },
                { key: "i", value: ".." },
              ],
            },
            { kind: "vars", items: [{ name: "code", value: "--...--." }] },
          ],
        },
        {
          title: "gig is new → append",
          body:
            "Scanning finds no `--...--.` in the list, so append it: `codes = [\"--...-.\", \"--...--.\"]`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "codes",
              entries: [
                { key: "[0]", value: "--...-." },
                { key: "[1]", value: "--...--.", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "len(codes)", value: "2" }] },
          ],
        },
        {
          title: "Encode msg",
          body:
            "`m → \"--\"`, `s → \"...\"`, `g → \"--.\"`, so `code = \"--\" + \"...\" + \"--.\" = \"--...--.\"`.\n\nSame code as gig - now the scan has to check both stored codes.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["m", "s", "g"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: "MORSE lookup",
              entries: [
                { key: "m", value: "--" },
                { key: "s", value: "..." },
                { key: "g", value: "--." },
              ],
            },
            { kind: "vars", items: [{ name: "code", value: "--...--." }] },
          ],
        },
        {
          title: "msg is already there → skip",
          body:
            "The scan misses at `[0]` and matches at `[1]`, so the code is not appended again.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "codes",
              entries: [
                { key: "[0]", value: "--...-." },
                { key: "[1]", value: "--...--.", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "len(codes)", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "All words are processed, so `len(codes) = 2` is returned.\n\nThe codes were correct, but the repeated scanning is wasteful - sorting or a set can remove it.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "2 distinct transformations" },
          ],
        },
      ],
    },
    {
      id: "sort-runs",
      name: "Sort + count runs",
      tagline: "Generate every code, sort them, and count how many times the value changes.",
      time: "O(n log n · L)",
      space: "O(n · L)",
      pseudocode: [
        "codes = []",
        "for word in words:",
        "    codes.append(morse of word)",
        "codes.sort()",
        "groups = 1",
        "for i in 1..len(codes)-1:",
        "    if codes[i] != codes[i-1]:",
        "        groups += 1",
        "return groups",
      ],
      code: `def unique_morse_representations(words):
    MORSE = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..",
             ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.",
             "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."]
    codes = []
    for word in words:
        codes.append("".join(MORSE[ord(ch) - ord('a')] for ch in word))
    codes.sort()
    groups = 1
    for i in range(1, len(codes)):
        if codes[i] != codes[i - 1]:
            groups += 1
    return groups`,
      steps: [
        {
          title: "Encode all four words",
          body:
            "Build one code per word - `gin` and `zen` give `--...-.`, `gig` and `msg` give `--...--.`.\n\nThe list keeps duplicates and the original word order.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "codes",
              values: ["--...-.", "--...-.", "--...--.", "--...--."],
              indexLabels: ["gin", "zen", "gig", "msg"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "the small labels are the words that produced each code",
            },
          ],
        },
        {
          title: "Sort the codes",
          body:
            "Sorting puts equal strings next to each other - that is the whole trick. Note `--...--.` comes before `--...-.`: at the 7th character `-` sorts before `.`.\n\nOne walk over the sorted list is now enough.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "codes (sorted)",
              values: ["--...--.", "--...--.", "--...-.", "--...-."],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
          ],
        },
        {
          title: "Start with one group",
          body:
            "The first code always begins a group, so `groups = 1` before the loop. Each change between neighbours opens a new group.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "codes (sorted)",
              values: ["--...--.", "--...--.", "--...-.", "--...-."],
              pointers: [{ name: "start", index: 0 }],
            },
            { kind: "vars", items: [{ name: "groups", value: "1" }] },
          ],
        },
        {
          title: "i = 1: equal → no new group",
          body:
            "Compare `codes[1]` with `codes[0]`: both are `--...--.`, so nothing happens and `groups` stays 1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "codes (sorted)",
              values: ["--...--.", "--...--.", "--...-.", "--...-."],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "groups", value: "1" }] },
          ],
        },
        {
          title: "i = 2: different → groups = 2",
          body:
            "`codes[2] = \"--...-.\"` differs from `codes[1] = \"--...--.\"`, so a new group starts: `groups = 2`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "codes (sorted)",
              values: ["--...--.", "--...--.", "--...-.", "--...-."],
              states: { 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "groups", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 3: equal → return 2",
          body:
            "The last pair is equal, so `groups` stays 2 and the function returns it.\n\nThe sort cost `O(n log n)` comparisons, then a single linear pass.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "codes (sorted)",
              values: ["--...--.", "--...--.", "--...-.", "--...-."],
              states: { 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "answer", label: "return", value: "2", sub: "2 runs in the sorted codes" },
          ],
        },
      ],
    },
    {
      id: "set",
      name: "Set of transformations",
      tagline: "Insert every code into a set - duplicates collapse automatically - and return its size.",
      time: "O(n · L)",
      space: "O(n · L)",
      pseudocode: [
        "transforms = set()",
        "for word in words:",
        "    transforms.add(morse of word)",
        "return len(transforms)",
      ],
      code: `def unique_morse_representations(words):
    MORSE = [".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....", "..",
             ".---", "-.-", ".-..", "--", "-.", "---", ".--.", "--.-", ".-.",
             "...", "-", "..-", "...-", ".--", "-..-", "-.--", "--.."]
    return len({"".join(MORSE[ord(ch) - ord('a')] for ch in word)
                for word in words})`,
      steps: [
        {
          title: "gin becomes --...-.",
          body:
            "A set comprehension builds each code and inserts it. `gin` gives `--. + .. + -. = --...-.` - the set has one element.\n\nInsertion is a hash lookup, not a scan of every stored code.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              chars: true,
              values: ["gin"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "transforms", entries: [{ key: "--...-.", value: "from gin", state: "new" }] },
          ],
        },
        {
          title: "zen gives the same code",
          body:
            "`zen` encodes to `--...-.` as well. The set already contains that string, so it stays the same size - duplicates are absorbed silently.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              chars: true,
              values: ["gin", "zen"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "hash", label: "transforms", entries: [{ key: "--...-.", value: "from gin, zen", state: "found" }] },
          ],
        },
        {
          title: "gig and msg add a second code",
          body:
            "`gig` gives `--...--.` and so does `msg`. After all four words the set holds exactly two strings: `--...-.` and `--...--.`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              chars: true,
              values: ["gin", "zen", "gig", "msg"],
              states: { 2: "visited", 3: "active" },
            },
            {
              kind: "hash",
              label: "transforms",
              entries: [
                { key: "--...-.", value: "gin, zen" },
                { key: "--...--.", value: "gig, msg", state: "new" },
              ],
            },
          ],
        },
        {
          title: "len(set) = 2",
          body:
            "Counting the set is `O(1)` in Python, and every word was encoded once: `O(n · L)` total, the optimal approach.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "transforms (final)",
              entries: [
                { key: "--...-.", value: "gin, zen" },
                { key: "--...--.", value: "gig, msg" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n · L) time · O(n · L) space" },
          ],
        },
      ],
    },
  ],
};
