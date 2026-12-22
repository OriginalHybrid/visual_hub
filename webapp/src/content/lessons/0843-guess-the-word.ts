import type { Lesson } from "../../lib/types";

export const guessTheWord: Lesson = {
  question: 843,
  statement:
    "This is an interactive problem (and premium-only on LeetCode). You are given a list of 6-letter words and a `Master` object. `master.guess(word)` returns the number of positions where `word` matches the hidden secret word, or `-1` if `word` is not in the list. You may call it at most 10 times - find the secret word within those 10 guesses.",
  example: {
    input: 'words = ["acckzz","ccbazz","eiowzz","abcczz"], secret = "acckzz"',
    output: '"acckzz" is found',
    explanation: 'master.guess("acckzz") returns 6 - all six positions match the secret.',
  },
  tags: ["Array", "String", "Interactive", "Game Theory"],
  approaches: [
    {
      id: "linear-scan",
      name: "Guess words in order",
      tagline: "Call the master on each word until one returns 6.",
      time: "O(n) guesses",
      space: "O(1)",
      pseudocode: [
        "for word in words:",
        "    feedback = master.guess(word)",
        "    if feedback == 6:",
        "        return word",
      ],
      code: `def find_secret_word(words, master):
    for word in words:
        feedback = master.guess(word)
        if feedback == 6:
            return word`,
      steps: [
        {
          title: "Guess words one by one",
          body:
            "The most literal strategy: call `master.guess` on each word until one returns 6 (all six positions match). Each guess costs one of the 10 allowed calls.\n\nStart with the first word, `acckzz`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["acckzz", "ccbazz", "eiowzz", "abcczz"],
              pointers: [{ name: "word", index: 0 }],
            },
            { kind: "vars", items: [{ name: "guesses left", value: "10" }] },
          ],
        },
        {
          title: "Compare the first three positions",
          body:
            "The master compares the guess with the hidden word position by position and returns only the count. We can show the secret because it is the example - the algorithm never sees it.\n\nPositions 0, 1, 2: `a = a`, `c = c`, `c = c` - three matches so far.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "guess",
              chars: true,
              values: ["a", "c", "c", "k", "z", "z"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "array",
              label: "secret (hidden)",
              chars: true,
              values: ["a", "c", "c", "k", "z", "z"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "vars", items: [{ name: "matches", value: "3" }] },
          ],
        },
        {
          title: "The last three also match → 6",
          body:
            "Positions 3, 4, 5: `k = k`, `z = z`, `z = z`. Total: 3 + 3 = 6.\n\nSix matches means the guess is the secret itself.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "guess",
              chars: true,
              values: ["a", "c", "c", "k", "z", "z"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "array",
              label: "secret (hidden)",
              chars: true,
              values: ["a", "c", "c", "k", "z", "z"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "feedback", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Feedback 6 → return",
          body:
            "The function returns `acckzz` after a single guess - lucky, because it was the first word.\n\nWorst case is the real problem: with 100 words and the secret last, this loop needs 100 guesses, but only 10 are allowed.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Correct, but too slow",
            text: "Nothing learned from a wrong guess is reused. We need every guess to shrink the list of possible words.",
          },
          visual: [{ kind: "answer", label: "return", value: "acckzz", sub: "1 guess in the example" }],
        },
      ],
    },
    {
      id: "filter",
      name: "Guess + filter",
      tagline: "After each feedback, keep only the words that would have produced exactly that count.",
      time: "O(n) per guess",
      space: "O(n)",
      pseudocode: [
        "possible = all words",
        "while possible:",
        "    guess = any remaining word",
        "    feedback = master.guess(guess)",
        "    if feedback == 6: return guess",
        "    possible = words with matches(guess, w) == feedback",
      ],
      code: `def matches(a, b):
    return sum(x == y for x, y in zip(a, b))

def find_secret_word(words, master):
    possible = list(words)
    while possible:
        guess = possible.pop()
        feedback = master.guess(guess)
        if feedback == 6:
            return guess
        possible = [w for w in possible if matches(guess, w) == feedback]`,
      steps: [
        {
          title: "Keep a pool of candidates",
          body:
            "After every guess the feedback (0..6 matches) restricts which words could still be the secret: only words that would give exactly that count. Keep them in `possible`.\n\nWe pop the last word, `abcczz`, as the first guess - any remaining word is legal, and this one makes the filtering visible.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["acckzz", "ccbazz", "eiowzz", "abcczz"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "guess", index: 3 }],
            },
            {
              kind: "hash",
              label: "possible",
              entries: [
                { key: "acckzz", value: "candidate", state: "muted" },
                { key: "ccbazz", value: "candidate", state: "muted" },
                { key: "eiowzz", value: "candidate", state: "muted" },
                { key: "abcczz", value: "guessing now", state: "active" },
              ],
            },
          ],
        },
        {
          title: "abcczz vs the secret: 4 matches",
          body:
            "Compare `abcczz` with the hidden `acckzz`: positions 0, 2, 4, 5 are equal (`a`, `c`, `z`, `z`); positions 1 and 3 differ (`b` vs `c`, `c` vs `k`). Count = 4.\n\nThat count is the only information a guess returns.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "guess abcczz",
              chars: true,
              values: ["a", "b", "c", "c", "z", "z"],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found", 5: "found" },
            },
            {
              kind: "array",
              label: "secret (hidden)",
              chars: true,
              values: ["a", "c", "c", "k", "z", "z"],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "feedback", value: "4" }] },
          ],
        },
        {
          title: "Filter: keep only 4-match words",
          body:
            "Every remaining word is compared with the guess the same way. `ccbazz` scores 2 (only the final `z`, `z` match - shown above), `eiowzz` also matches only at those two positions → 2. Both are discarded. `acckzz` scores 4 and survives.\n\nThe pool shrinks from 3 words to 1.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ccbazz vs abcczz",
              chars: true,
              values: ["c", "c", "b", "a", "z", "z"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "found", 5: "found" },
            },
            {
              kind: "array",
              label: "abcczz",
              chars: true,
              values: ["a", "b", "c", "c", "z", "z"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "found", 5: "found" },
            },
            {
              kind: "hash",
              label: "possible after filtering",
              entries: [
                { key: "acckzz", value: "4 ✓", state: "found" },
                { key: "ccbazz", value: "2 ✗", state: "muted" },
                { key: "eiowzz", value: "2 ✗", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pool = [acckzz] → guess it",
          body:
            "Only one candidate remains, so the while loop pops it and calls the master again: `master.guess(\"acckzz\")`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["acckzz", "ccbazz", "eiowzz", "abcczz"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted" },
              pointers: [{ name: "guess", index: 0 }],
            },
            { kind: "hash", label: "possible", entries: [{ key: "acckzz", value: "only candidate", state: "new" }] },
          ],
        },
        {
          title: "acckzz → 6 → return",
          body:
            "Six matches: the secret is found on the second guess. Filtering worked - but it took luck, because `abcczz` happened to split the pool well. The next approach makes that choice deliberate.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "acckzz", sub: "2 guesses in this trace" }],
        },
      ],
    },
    {
      id: "minimax",
      name: "Minimax filtering",
      tagline: "Guess the word whose feedback leaves the smallest worst-case group of candidates.",
      time: "O(n²) per guess",
      space: "O(n)",
      pseudocode: [
        "matches(a, b) = number of equal positions",
        "possible = words",
        "repeat up to 10 times:",
        "    for guess in possible:",
        "        group the other words by matches(guess, w)",
        "        worst(guess) = size of the largest group",
        "    best = guess with the smallest worst",
        "    feedback = master.guess(best)",
        "    if feedback == 6: return best",
        "    possible = words with matches(best, w) == feedback",
      ],
      code: `def matches(a, b):
    return sum(x == y for x, y in zip(a, b))

def find_secret_word(words, master):
    possible = list(words)
    for _ in range(10):
        best, worst = possible[0], len(possible)
        for guess in possible:
            groups = [0] * 7
            for w in possible:
                if w != guess:
                    groups[matches(guess, w)] += 1
            worst_size = max(groups)
            if worst_size < worst:
                best, worst = guess, worst_size
        feedback = master.guess(best)
        if feedback == 6:
            return best
        possible = [w for w in possible if matches(best, w) == feedback]`,
      steps: [
        {
          title: "All four words are possible",
          body:
            "Minimax chooses the guess that leaves the smallest worst-case group of candidates. The only primitive it needs is the match count between two words.\n\nStart with `possible` = all four words.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["acckzz", "ccbazz", "eiowzz", "abcczz"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "possible", value: "4 words" }, { name: "guesses left", value: "10" }] },
          ],
        },
        {
          title: "One pair: acckzz × ccbazz = 3",
          body:
            "`matches` zips two words and counts equal positions: `a`/`c` no, `c`/`c` yes (1), `c`/`b` no, `k`/`a` no, `z`/`z` yes (4), `z`/`z` yes (5).\n\nCount = 3 - exactly the feedback the master would give for this pair.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "acckzz",
              chars: true,
              values: ["a", "c", "c", "k", "z", "z"],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "found", 5: "found" },
            },
            {
              kind: "array",
              label: "ccbazz",
              chars: true,
              values: ["c", "c", "b", "a", "z", "z"],
              states: { 0: "out", 1: "found", 2: "out", 3: "out", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "matches", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Fill the full match matrix",
          body:
            "Doing this for every ordered pair gives a 4×4 table (the diagonal is a word against itself, never used). From now on every step is just reading rows of this matrix.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "match counts",
              rows: [
                ["", "acckzz", "ccbazz", "eiowzz", "abcczz"],
                ["acckzz", "–", 3, 2, 4],
                ["ccbazz", 3, "–", 2, 2],
                ["eiowzz", 2, 2, "–", 2],
                ["abcczz", 4, 2, 2, "–"],
              ],
              caption: "row word × column word · each inner cell is the number of matching positions",
            },
          ],
        },
        {
          title: "Guess acckzz: worst group = 1",
          body:
            "If we guess `acckzz`, the master can answer 3, 2 or 4 - each answer leaves exactly one word (`ccbazz`, `eiowzz`, `abcczz`). Whatever happens, the pool collapses to a single word.\n\nWorst case: 1.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "match counts",
              rows: [
                ["", "acckzz", "ccbazz", "eiowzz", "abcczz"],
                ["acckzz", "–", 3, 2, 4],
                ["ccbazz", 3, "–", 2, 2],
                ["eiowzz", 2, 2, "–", 2],
                ["abcczz", 4, 2, 2, "–"],
              ],
              states: { "1,1": "active", "1,2": "active", "1,3": "active", "1,4": "active" },
              caption: "read row acckzz",
            },
            {
              kind: "hash",
              label: "groups if we guess acckzz",
              entries: [
                { key: "feedback 3", value: "ccbazz (1 word)", state: "new" },
                { key: "feedback 2", value: "eiowzz (1 word)", state: "new" },
                { key: "feedback 4", value: "abcczz (1 word)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "worst", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Guess ccbazz: worst group = 2",
          body:
            "Row `ccbazz`: `acckzz` gives 3 (alone), but `eiowzz` and `abcczz` both give 2 - a group of two. Worst case: 2.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "match counts",
              rows: [
                ["", "acckzz", "ccbazz", "eiowzz", "abcczz"],
                ["acckzz", "–", 3, 2, 4],
                ["ccbazz", 3, "–", 2, 2],
                ["eiowzz", 2, 2, "–", 2],
                ["abcczz", 4, 2, 2, "–"],
              ],
              states: { "2,1": "active", "2,2": "active", "2,3": "active", "2,4": "active" },
              caption: "read row ccbazz",
            },
            {
              kind: "hash",
              label: "groups if we guess ccbazz",
              entries: [
                { key: "feedback 3", value: "acckzz (1 word)", state: "new" },
                { key: "feedback 2", value: "eiowzz, abcczz (2 words)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "worst", value: "2" }] },
          ],
        },
        {
          title: "Guess eiowzz: worst group = 3",
          body:
            "Row `eiowzz` is all 2s: whichever feedback comes back, three words remain. Worst case: 3 - clearly the weakest choice.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "match counts",
              rows: [
                ["", "acckzz", "ccbazz", "eiowzz", "abcczz"],
                ["acckzz", "–", 3, 2, 4],
                ["ccbazz", 3, "–", 2, 2],
                ["eiowzz", 2, 2, "–", 2],
                ["abcczz", 4, 2, 2, "–"],
              ],
              states: { "3,1": "active", "3,2": "active", "3,3": "active", "3,4": "active" },
              caption: "read row eiowzz",
            },
            {
              kind: "hash",
              label: "groups if we guess eiowzz",
              entries: [{ key: "feedback 2", value: "acckzz, ccbazz, abcczz (3 words)", state: "new" }],
            },
            { kind: "vars", items: [{ name: "worst", value: "3" }] },
          ],
        },
        {
          title: "Guess abcczz: worst group = 2",
          body:
            "Row `abcczz`: `acckzz` gives 4 (alone); `ccbazz` and `eiowzz` both give 2. Worst case: 2.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "match counts",
              rows: [
                ["", "acckzz", "ccbazz", "eiowzz", "abcczz"],
                ["acckzz", "–", 3, 2, 4],
                ["ccbazz", 3, "–", 2, 2],
                ["eiowzz", 2, 2, "–", 2],
                ["abcczz", 4, 2, 2, "–"],
              ],
              states: { "4,1": "active", "4,2": "active", "4,3": "active", "4,4": "active" },
              caption: "read row abcczz",
            },
            {
              kind: "hash",
              label: "groups if we guess abcczz",
              entries: [
                { key: "feedback 4", value: "acckzz (1 word)", state: "new" },
                { key: "feedback 2", value: "ccbazz, eiowzz (2 words)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "worst", value: "2" }] },
          ],
        },
        {
          title: "Compare worst sizes: pick acckzz",
          body:
            "The four worst cases are 1, 2, 3, 2 - `acckzz` is the unique minimum, so `best = acckzz` with `worst = 1`.\n\nThat is the whole minimax idea: don't pick the most likely word, pick the word whose feedback is most informative.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              label: "worst case per guess",
              items: [
                { name: "acckzz", value: "1", state: "found" },
                { name: "ccbazz", value: "2" },
                { name: "eiowzz", value: "3" },
                { name: "abcczz", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "acckzz", state: "active" }, { name: "worst", value: "1" }] },
          ],
        },
        {
          title: "Guess acckzz → 6 → return",
          body:
            '`master.guess("acckzz")` returns 6 - the secret is found. If the feedback had been k < 6, the filter line would keep only words with k matches and the loop would repeat on a smaller pool.',
          pseudoLine: 9,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "acckzz", sub: "1 guess · the minimax choice" }],
        },
      ],
    },
  ],
};
