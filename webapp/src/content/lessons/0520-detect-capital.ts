import type { Lesson } from "../../lib/types";

export const detectCapital: Lesson = {
  question: 520,
  statement:
    'We define capital usage as correct when a word is all uppercase (`"USA"`), all lowercase (`"leetcode"`), or has only its first letter uppercase (`"Google"`). Given `word`, return `true` if its capital usage is correct, and `false` otherwise.',
  example: {
    input: 'word = "USA"',
    output: "true",
    explanation:
      'All three letters are capitals. "FlaG" instead is false: G is a capital that is neither the first letter nor part of an all-caps word.',
  },
  tags: ["String"],
  approaches: [
    {
      id: "compare-three-shapes",
      name: "Compare with the three shapes",
      tagline: "Build the three legal versions of the word and check whether it equals one of them.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def detect(word):",
        "    upper, lower, title = word.upper(), word.lower(), word.capitalize()",
        "    if word == upper:",
        "        return True",
        "    if word == lower:",
        "        return True",
        "    if word == title:",
        "        return True",
        "    return False",
      ],
      code: `def detect_capital_use(word):
    upper, lower, title = word.upper(), word.lower(), word.capitalize()
    if word == upper:
        return True
    if word == lower:
        return True
    if word == title:
        return True
    return False`,
      steps: [
        {
          title: "USA: compute the three shapes",
          body:
            "A word has legal capitals in exactly three shapes: ALL CAPS, all lowercase, or Titlecase (only the first letter capital).\n\nBefore comparing anything, compute all three shapes of `\"USA\"`: `upper()` → `\"USA\"`, `lower()` → `\"usa\"`, `capitalize()` → `\"Usa\"`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["U", "S", "A"],
            },
            {
              kind: "vars",
              items: [
                { name: "upper", value: '"USA"' },
                { name: "lower", value: '"usa"' },
                { name: "title", value: '"Usa"' },
              ],
            },
          ],
        },
        {
          title: "USA == USA → all caps is legal",
          body:
            "Compare the word with its uppercase shape: `\"USA\" == \"USA\"` is true. The rule \"all letters capital\" holds.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["U", "S", "A"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "word.upper()", value: '"USA"' },
                { name: "equal?", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return true immediately",
          body:
            "The `if` succeeds, so `return True` runs - the other two comparisons are never even reached for this call. That is short-circuit evaluation.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["U", "S", "A"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "FlaG: upper is FLAG - miss",
          body:
            "Now `word = \"FlaG\"`. `upper()` is `\"FLAG\"`, which differs from `\"FlaG\"` (the lowercase letters), so the first `if` fails.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["F", "l", "a", "G"],
            },
            {
              kind: "vars",
              items: [
                { name: "word.upper()", value: '"FLAG"' },
                { name: "equal?", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "FlaG: lower is flag - miss",
          body:
            "`lower()` is `\"flag\"` - again different, because F and G are capitals. The second `if` fails too.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["F", "l", "a", "G"],
            },
            {
              kind: "vars",
              items: [
                { name: "word.lower()", value: '"flag"' },
                { name: "equal?", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "FlaG: capitalize is Flag - miss",
          body:
            "`capitalize()` makes the first letter uppercase and the rest lowercase: `\"Flag\"`. `\"FlaG\" != \"Flag\"` - the trailing G is the culprit. The third `if` fails.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["F", "l", "a", "G"],
              states: { 3: "compare" },
              caption: "the last G breaks the title shape",
            },
            {
              kind: "vars",
              items: [
                { name: "word.capitalize()", value: '"Flag"' },
                { name: "equal?", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "No shape matched → false",
          body:
            "All three shapes were rejected, so the final `return False` runs.\n\nThree whole-string comparisons and three temporary strings - correct, but wasteful.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "false",
              sub: 'for "FlaG" · "USA" → true',
            },
          ],
        },
      ],
    },
    {
      id: "python-builtins",
      name: "Python built-ins",
      tagline: "Let str decide: isupper, islower or istitle - one call per legal shape.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def detect(word):",
        "    if word.isupper():",
        "        return True",
        "    if word.islower():",
        "        return True",
        "    return word.istitle()",
      ],
      code: `def detect_capital_use(word):
    if word.isupper():
        return True
    if word.islower():
        return True
    return word.istitle()`,
      steps: [
        {
          title: "Three library checks",
          body:
            "Python already knows these shapes: `isupper()` (at least one letter, all capitals), `islower()` (at least one letter, all lowercase), `istitle()` (first cased letter capital, every other cased letter lowercase).\n\nOne call per legal shape, tried in order.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["U", "S", "A"],
            },
          ],
        },
        {
          title: "USA.isupper() → true",
          body:
            "`\"USA\".isupper()` is true - every letter is a capital. Return true without checking the other two.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["U", "S", "A"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "isupper()", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Google: isupper and islower both false",
          body:
            "For `\"Google\"` neither single-case check holds: it has one capital and lowercase letters, so `isupper()` is false and `islower()` is false too. Execution reaches the `islower` check and drops through.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["G", "o", "o", "g", "l", "e"],
            },
            {
              kind: "vars",
              items: [
                { name: "isupper()", value: "false", state: "muted" },
                { name: "islower()", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Google.istitle() → true",
          body:
            "`istitle()` asks exactly the third rule: the first cased character is uppercase and the rest are lowercase. `\"Google\"` qualifies → true.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["G", "o", "o", "g", "l", "e"],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "vars", items: [{ name: "istitle()", value: "true", state: "found" }] },
          ],
        },
        {
          title: "FlaG.isupper() → false",
          body: "`\"FlaG\"` has lowercase letters, so it is not all capitals.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["F", "l", "a", "G"],
            },
            { kind: "vars", items: [{ name: "isupper()", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "FlaG.islower() → false",
          body: "It also has capitals (F and G), so it is not all lowercase either.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["F", "l", "a", "G"],
              states: { 0: "compare", 3: "compare" },
            },
            { kind: "vars", items: [{ name: "islower()", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "FlaG.istitle() → false",
          body:
            "`istitle()` would need every capital to start a word. The final G comes after lowercase letters, so the check fails → return false.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["F", "l", "a", "G"],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "compare" },
            },
            { kind: "vars", items: [{ name: "istitle()", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "Three one-word checks",
          body:
            "Three calls, each O(n), O(1) extra space. This is exactly the reference solution - short and correct.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "false",
              sub: 'for "FlaG" · "USA" → true',
            },
          ],
        },
      ],
    },
    {
      id: "regex",
      name: "Regex",
      tagline: "One pattern: all caps, or at most one leading capital followed by lowercase.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def detect(word):",
        '    pattern = "[A-Z]+ or [A-Z]?[a-z]+"',
        "    match = re.fullmatch(pattern, word)",
        "    return match is not None",
      ],
      code: `import re

def detect_capital_use(word):
    pattern = r"[A-Z]+|[A-Z]?[a-z]+"
    match = re.fullmatch(pattern, word)
    return match is not None`,
      steps: [
        {
          title: "The pattern: two alternatives",
          body:
            "`[A-Z]+` covers ALL CAPS. `[A-Z]?[a-z]+` covers all lowercase (the optional capital matches nothing) and Titlecase (one leading capital).\n\n`fullmatch` demands that the pattern consume the **entire** word - that is what rejects \"almost right\" words. Trace `\"USA\"`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["U", "S", "A"],
            },
            { kind: "vars", items: [{ name: "pattern", value: "[A-Z]+|[A-Z]?[a-z]+" }] },
          ],
        },
        {
          title: "USA: first alternative matches",
          body:
            "The engine tries `[A-Z]+` first: U, S and A all match and the whole word is consumed → match. Return true.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["U", "S", "A"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "[A-Z]+", value: "USA" },
                { name: "result", value: "match → true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Google: first fails, second matches",
          body:
            "`[A-Z]+` can only eat the G - the next letter is lowercase - so the first alternative fails. The second one: `[A-Z]?` takes G, `[a-z]+` takes oogle → full match.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["G", "o", "o", "g", "l", "e"],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "[A-Z]+", value: "G only → fail" },
                { name: "[A-Z]?[a-z]+", value: "G + oogle" },
                { name: "result", value: "match", state: "found" },
              ],
            },
          ],
        },
        {
          title: "leetcode: optional capital matches nothing",
          body:
            "There is no capital at the start, so `[A-Z]?` matches the empty string and `[a-z]+` consumes everything → match.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "[A-Z]?", value: "empty" },
                { name: "[a-z]+", value: "leetcode" },
                { name: "result", value: "match", state: "found" },
              ],
            },
          ],
        },
        {
          title: "FlaG: both alternatives fail",
          body:
            "First: `[A-Z]+` takes F, then hits l → fail. Second: `[A-Z]?` takes F, `[a-z]+` takes la, and G is left over. `fullmatch` refuses partial matches → no match.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["F", "l", "a", "G"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              connectors: [{ from: 0, to: 2, label: "F + la", tone: "amber" }],
              caption: "G is never consumed",
            },
            {
              kind: "vars",
              items: [
                { name: "consumed", value: "Fla" },
                { name: "left over", value: "G", state: "muted" },
                { name: "result", value: "no match → false" },
              ],
            },
          ],
        },
        {
          title: "One pattern, one call",
          body:
            "`match is not None` converts the match object into a boolean. The pattern is compact, but the alternation takes a moment to decode - readability is the trade-off.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "false",
              sub: 'for "FlaG" · "USA" → true',
            },
          ],
        },
      ],
    },
    {
      id: "count-capitals",
      name: "Count the capitals",
      tagline: "One pass to count uppercase letters, then classify with three simple tests.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "def detect(word):",
        "    caps = number of uppercase letters",
        "    if caps == 0 or caps == len(word):",
        "        return True",
        "    return caps == 1 and word[0].isupper()",
      ],
      code: `def detect_capital_use(word):
    caps = sum(ch.isupper() for ch in word)
    if caps == 0 or caps == len(word):
        return True
    return caps == 1 and word[0].isupper()`,
      steps: [
        {
          title: "USA: count the capitals first",
          body:
            "The rule can be restated around one number: `caps`, the count of uppercase letters. It is legal when `caps == 0`, `caps == len(word)`, or `caps == 1` and that letter is first.\n\nScan `\"USA\"` first: U, S, A are all capitals → `caps = 3`.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["U", "S", "A"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "caps", value: "3", state: "active" },
                { name: "len(word)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "caps == len → all caps → true",
          body:
            "`3 == 3`, so the first condition fires and true is returned. The count is computed **before** the classification, never during it.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "caps", value: "3" },
                { name: "caps == len(word)", value: "3 == 3 → true", state: "found" },
              ],
            },
            { kind: "vars", label: "decision", items: [{ name: "returned", value: "true", state: "found" }] },
          ],
        },
        {
          title: "FlaG: count → 2",
          body:
            "Scan `\"FlaG\"`: F and G are capitals → `caps = 2`, out of 4 letters.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["F", "l", "a", "G"],
              states: { 0: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "caps", value: "2", state: "active" },
                { name: "len(word)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "2 is neither 0 nor 4 → mixed case",
          body:
            "The first `if` checks `caps == 0 or caps == len(word)`: `2 == 0` is false and `2 == 4` is false. Not a uniform-case word, so fall through.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "caps == 0", value: "false", state: "muted" },
                { name: "caps == len(word)", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "caps == 1? No → false",
          body:
            "The final line is `caps == 1 and word[0].isupper()`. `caps == 1` is false, so the `and` short-circuits and false is returned without even checking the first letter.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "caps == 1", value: "false" },
                { name: "returned", value: "false", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Google: caps = 1 and G is upper → true",
          body:
            "For `\"Google\"` the count is 1 and the only capital sits at index 0, so both sides of the `and` are true.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["G", "o", "o", "g", "l", "e"],
              states: { 0: "found" },
              pointers: [{ name: "word[0]", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "caps", value: "1" },
                { name: "word[0].isupper()", value: "true" },
                { name: "returned", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "leetcode: caps = 0 → true",
          body:
            "No capitals at all → the first condition is true immediately. The `or` short-circuits before the length comparison.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
            },
            {
              kind: "vars",
              items: [
                { name: "caps", value: "0" },
                { name: "caps == 0", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "One pass, constant space",
          body:
            "Count first, classify second: O(n) time, O(1) space, no temporary strings. The order is the point - the decision reads a number that is already known.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "false",
              sub: 'for "FlaG" · "USA" → true',
            },
          ],
        },
      ],
    },
  ],
};
