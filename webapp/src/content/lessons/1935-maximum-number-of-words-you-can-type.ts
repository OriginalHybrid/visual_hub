import type { Lesson } from "../../lib/types";

export const maximumNumberOfWordsYouCanType: Lesson = {
  question: 1935,
  statement:
    "There is a malfunctioning keyboard where some letter keys do not work. Given `text` (words separated by single spaces) and `brokenLetters` (the distinct broken keys), return the number of words in `text` that can be fully typed.",
  example: {
    input: 'text = "hello world", brokenLetters = "ad"',
    output: "1",
    explanation:
      '"hello" uses no broken key, but "world" contains the broken letter "d".',
  },
  tags: ["String", "Hash Table"],
  approaches: [
    {
      id: "scan-every-letter",
      name: "Scan every letter",
      tagline: "For each word, compare every letter with the broken string - literal and slow.",
      time: "O(n · b)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for word in text.split():",
        "    ok = True",
        "    for c in word:",
        "        if c in brokenLetters:",
        "            ok = False",
        "            break",
        "    if ok:",
        "        count += 1",
        "return count",
      ],
      code: `def can_be_typed_words(text, broken_letters):
    count = 0
    for word in text.split():
        ok = True
        for c in word:
            if c in broken_letters:
                ok = False
                break
        if ok:
            count += 1
    return count`,
      steps: [
        {
          title: "Count starts at zero",
          body:
            "`text` holds two words separated by one space at index 5. We judge each word on its own and keep a running `count` of the words that survive.\n\n`brokenLetters` is still a plain string here - every letter check will scan it left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", " ", "w", "o", "r", "l", "d"],
              states: { 5: "compare" },
              caption: "the empty tile at index 5 is the space",
            },
            {
              kind: "vars",
              items: [
                { name: "brokenLetters", value: '"ad"' },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First word: hello",
          body:
            "The outer loop cuts `text` into words and hands us `\"hello\"` first. We assume it is typable (`ok = True`) and then try to prove that wrong.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "world"],
              pointers: [{ name: "word", index: 0 }],
              states: { 1: "muted" },
            },
            { kind: "vars", items: [{ name: "ok", value: "True" }] },
          ],
        },
        {
          title: "h, e, l, l, o - no broken letter",
          body:
            "Each letter of `\"hello\"` is checked against the broken string `\"ad\"`. None of `h`, `e`, `l`, `l`, `o` appears there, so the inner loop finishes without flipping `ok`.\n\nThat is one full word cleared.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "brokenLetters",
              entries: [
                { key: "a", value: "broken", state: "muted" },
                { key: "d", value: "broken", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "matches", value: "none" }, { name: "ok", value: "True" }] },
          ],
        },
        {
          title: "hello survives → count = 1",
          body:
            "`ok` is still `True`, so the `if` fires and `count` grows: `0 + 1 = 1`.\n\nOne word typed, one to go.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "world"],
              states: { 0: "found", 1: "muted" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Second word: world",
          body:
            "The loop moves on and `ok` is reset to `True` for the new word - a broken letter in `\"hello\"` would never leak into `\"world\"`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "world"],
              pointers: [{ name: "word", index: 1 }],
              states: { 0: "visited" },
            },
            { kind: "vars", items: [{ name: "ok", value: "True" }] },
          ],
        },
        {
          title: "d is in brokenLetters",
          body:
            "`w`, `o` and `r` are fine, but the last letter `d` appears in `\"ad\"` - the check finally hits.\n\nThe position of `d` inside the broken string does not matter; presence is enough.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "l", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "c", index: 4 }],
            },
            {
              kind: "hash",
              label: "brokenLetters",
              entries: [
                { key: "a", value: "broken", state: "muted" },
                { key: "d", value: "broken", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "c", value: "'d'" }, { name: "hit", value: "True", state: "active" }] },
          ],
        },
        {
          title: "ok = False",
          body:
            "One broken letter is enough: the hit flips `ok` to `False`. The verdict for this word is already decided.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "l", "d"],
              states: { 4: "compare" },
            },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "new" }] },
          ],
        },
        {
          title: "break leaves the loop",
          body:
            "`break` exits the inner loop immediately. Here `d` was the last letter, so nothing is skipped - but for a word like `\"dome\"` the remaining `o`, `m`, `e` would never be checked.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "l", "d"],
              states: { 4: "out" },
            },
            { kind: "vars", items: [{ name: "action", value: "break", state: "active" }] },
          ],
        },
        {
          title: "if ok fails → no count",
          body:
            "`ok` is `False`, so the `if` body is skipped. `count` stays at 1 - `\"world\"` cannot be typed because of that single `d`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "world"],
              states: { 0: "found", 1: "out" },
            },
            { kind: "vars", items: [{ name: "ok", value: "False", state: "muted" }, { name: "count", value: "1" }] },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "No more words, so hand back `count`. Both words were examined, only `\"hello\"` was fully typable.\n\nThis works, but every letter check re-scans the broken string - the next approaches fix that.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "world"],
              states: { 0: "found", 1: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: '"hello" is typable, "world" is not' },
          ],
        },
      ],
    },
    {
      id: "split-and-set",
      name: "Split + set lookup",
      tagline: "Put the broken letters in a set so each letter check is one O(1) probe.",
      time: "O(n)",
      space: "O(b)",
      pseudocode: [
        "broken = set(brokenLetters)",
        "count = 0",
        "for word in text.split():",
        "    if not any(c in broken for c in word):",
        "        count += 1",
        "return count",
      ],
      code: `def can_be_typed_words(text, broken_letters):
    broken = set(broken_letters)
    count = 0
    for word in text.split():
        if not any(c in broken for c in word):
            count += 1
    return count`,
      steps: [
        {
          title: "Build the broken set",
          body:
            "`set(\"ad\")` becomes `{\"a\", \"d\"}`. Set membership is O(1) on average, while `c in \"ad\"` had to scan the string - that is the whole upgrade.\n\nDuplicates would also collapse here, though `brokenLetters` is guaranteed distinct.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "broken",
              entries: [
                { key: "a", value: "in set", state: "new" },
                { key: "d", value: "in set", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", " ", "w", "o", "r", "l", "d"],
              caption: "the source string being judged",
            },
          ],
        },
        {
          title: "count = 0",
          body: "Same counter as before: how many words passed the check so far.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "vars", items: [{ name: "count", value: "0" }] }],
        },
        {
          title: "hello: any broken letter?",
          body:
            "`any(...)` walks the letters `h, e, l, l, o` and asks the set about each one. Five probes, five misses, so `any` is `False`.\n\n`any` also short-circuits: it stops at the first hit.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "broken",
              entries: [
                { key: "a", value: "in set", state: "muted" },
                { key: "d", value: "in set", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "any(...)", value: "False" }, { name: "not any(...)", value: "True", state: "found" }] },
          ],
        },
        {
          title: "not False → count = 1",
          body:
            "`not any(...)` is `True`, so the `if` body runs: `count` becomes 1. The negation is exactly \"no broken letter appeared\".",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "world"],
              states: { 0: "found", 1: "muted" },
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "new" }] },
          ],
        },
        {
          title: "world: d hits the set",
          body:
            "`w`, `o`, `r` miss, then `d` is found in `broken` - `any` returns `True` immediately and skips the rest.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "l", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "c", index: 4 }],
            },
            {
              kind: "hash",
              label: "broken",
              entries: [
                { key: "a", value: "in set", state: "muted" },
                { key: "d", value: "in set", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "any(...)", value: "True" }, { name: "not any(...)", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "not True → skip the word",
          body:
            "The condition is `False`, so `count` does not move. Final state: `count = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "world"],
              states: { 0: "found", 1: "out" },
            },
            { kind: "vars", items: [{ name: "count", value: "1" }, { name: "world", value: "not typable", state: "muted" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "Every letter is probed at most once, and set lookups are constant time - O(n) overall.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "world"],
              states: { 0: "found", 1: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(b) space" },
          ],
        },
      ],
    },
    {
      id: "single-pass",
      name: "Single pass",
      tagline: "Walk the characters once; close each word at a space or at the end - no split at all.",
      time: "O(n)",
      space: "O(b)",
      pseudocode: [
        "broken = set(brokenLetters)",
        "count, typable = 0, True",
        "for c in text:",
        "    if c == ' ' :",
        "        count += typable",
        "        typable = True",
        "    elif c in broken:",
        "        typable = False",
        "return count + typable",
      ],
      code: `def can_be_typed_words(text, broken_letters):
    broken = set(broken_letters)
    count, typable = 0, True
    for c in text:
        if c == ' ':
            count += typable
            typable = True
        elif c in broken:
            typable = False
    return count + typable`,
      steps: [
        {
          title: "Broken set first",
          body:
            "Same O(1) membership idea, but now we never build a list of words - `text` is walked character by character.\n\nThe set `{\"a\", \"d\"}` answers every probe.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "broken",
              entries: [
                { key: "a", value: "in set", state: "new" },
                { key: "d", value: "in set", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Two pieces of state",
          body:
            "`count` is finished typable words; `typable` is the verdict for the word we are currently inside. At the start nothing is counted and the first word looks fine.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", " ", "w", "o", "r", "l", "d"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "typable", value: "True" },
              ],
            },
          ],
        },
        {
          title: "h, e, l, l, o: nothing broken",
          body:
            "For each non-space character the `elif` asks the set. Five misses in a row, so `typable` is untouched and the word still looks typeable.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", " ", "w", "o", "r", "l", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [{ name: "c", index: 4 }],
            },
            {
              kind: "hash",
              label: "broken",
              entries: [
                { key: "a", value: "in set", state: "muted" },
                { key: "d", value: "in set", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "typable", value: "True" }] },
          ],
        },
        {
          title: "Space at index 5 closes hello",
          body:
            "A space means the current word is over. The branch checks `c == ' '` - true at index 5 - so it is time to bank the verdict.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", " ", "w", "o", "r", "l", "d"],
              states: { 5: "compare" },
              pointers: [{ name: "c", index: 5, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "c", value: "' '" }, { name: "typable", value: "True" }] },
          ],
        },
        {
          title: "count += typable → 1",
          body:
            "Python adds the boolean as its number value: `True` is 1. So `count = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "typable True counts as 1" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "1", state: "new" },
                { name: "typable", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Reset typable = True",
          body:
            "The reset is its own line because the next word has not been judged yet. Whatever happened in `\"hello\"` is forgotten.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", " ", "w", "o", "r", "l", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "c", index: 6 }],
            },
            { kind: "vars", items: [{ name: "typable", value: "True", state: "new" }] },
          ],
        },
        {
          title: "d turns typable off",
          body:
            "`w`, `o`, `r`, `l` miss again, but `d` is in the set - the `elif` fires and `typable` becomes `False`.\n\nNo break is needed: the flag simply stays `False` for the rest of the word.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["h", "e", "l", "l", "o", " ", "w", "o", "r", "l", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "active" },
              pointers: [{ name: "c", index: 10 }],
            },
            {
              kind: "hash",
              label: "broken",
              entries: [
                { key: "a", value: "in set", state: "muted" },
                { key: "d", value: "in set", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "typable", value: "False", state: "new" }] },
          ],
        },
        {
          title: "Return count + typable = 1",
          body:
            "The last word has no trailing space, so it is never banked inside the loop. The final line adds it once: `1 + False = 1 + 0 = 1`.\n\nOne pass, no word list - the same O(n) as the set approach with less allocation.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "0", result: "1", verdictText: "False counts as 0" },
            { kind: "answer", label: "return", value: "1", sub: "single pass · O(b) space for the set" },
          ],
        },
      ],
    },
  ],
};
