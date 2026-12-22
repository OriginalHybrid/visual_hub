import type { Lesson } from "../../lib/types";

export const camelcaseMatching: Lesson = {
  question: 1023,
  statement:
    "A query matches the `pattern` when you can insert lowercase letters into the pattern to obtain the query. In other words, the pattern must be a subsequence of the query and every extra character in the query must be lowercase. Return one boolean per query.",
  example: {
    input: 'queries = ["FooBar","FooBarTest","FootBall","FrameBuffer","ForceFeedBack"], pattern = "FB"',
    output: "[true,false,true,true,false]",
    explanation:
      '"FooBarTest" fails because of the extra uppercase T, and "ForceFeedBack" fails because its second F cannot be matched by B.',
  },
  tags: ["Array", "String", "Two Pointers"],
  approaches: [
    {
      id: "regex",
      name: "Regex fullmatch",
      tagline: "Translate the definition into a regex: any lowercase run around every pattern letter.",
      time: "O(n·l)",
      space: "O(p)",
      pseudocode: [
        "pieces = []",
        "for c in pattern:",
        '    pieces.append("[a-z]*" + re.escape(c))',
        'regex = "".join(pieces) + "[a-z]*"',
        "result = []",
        "for query in queries:",
        "    result.append(re.fullmatch(regex, query) is not None)",
        "return result",
      ],
      code: `import re

def camel_match(queries, pattern):
    pieces = []
    for c in pattern:
        pieces.append("[a-z]*" + re.escape(c))
    regex = "".join(pieces) + "[a-z]*"
    result = []
    for query in queries:
        result.append(re.fullmatch(regex, query) is not None)
    return result`,
      steps: [
        {
          title: "Pattern → regex: [a-z]*F[a-z]*B[a-z]*",
          body:
            "“Insert lowercase letters into the pattern” has a direct regex translation: before and after every pattern letter, allow any run of lowercase letters - and nothing else. `re.fullmatch` then forces the whole query to be consumed.\n\nFor `pattern = \"FB\"` each letter contributes `[a-z]*` plus the escaped letter, and one final `[a-z]*` allows trailing lowercase.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], states: { 0: "found", 1: "found" } },
            {
              kind: "hash",
              label: "pieces",
              entries: [
                { key: "F", value: "[a-z]*F" },
                { key: "B", value: "[a-z]*B" },
              ],
            },
            { kind: "vars", items: [{ name: "regex", value: "[a-z]*F[a-z]*B[a-z]*", state: "found" }] },
          ],
        },
        {
          title: "FooBar: fullmatch → True",
          body:
            "Run the regex on `\"FooBar\"`: `[a-z]*` takes nothing, `F` matches index 0, `[a-z]*` takes `oo`, `B` matches index 3, `[a-z]*` takes `ar`, and the string ends.\n\nThe whole query was consumed, so this query matches.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBar"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "fullmatch", value: '"FooBar"', state: "found" },
                { name: "result", value: "[True]" },
              ],
            },
          ],
        },
        {
          title: "FooBarTest: leftover T → False",
          body:
            "The same match reaches the end of `\"FooBar\"`, but then `T` remains. `[a-z]*` cannot consume an uppercase letter and the pattern has nothing after it, so `fullmatch` returns `None`.\n\nNote that `FB` *is* a subsequence of `\"FooBarTest\"` - the extra uppercase `T` is what breaks it.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBarTest"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r", "T", "e", "s", "t"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "muted", 6: "compare", 7: "out", 8: "out", 9: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "fullmatch", value: "None", state: "muted" },
                { name: "result", value: "[True, False]" },
              ],
            },
          ],
        },
        {
          title: "FootBall: fullmatch → True",
          body:
            "`F` at index 0, `[a-z]*` takes `oot`, `B` at index 4, `[a-z]*` takes `all`. Everything is consumed - it matches.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'query = "FootBall"',
              chars: true,
              values: ["F", "o", "o", "t", "B", "a", "l", "l"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "found", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "fullmatch", value: '"FootBall"', state: "found" },
                { name: "result", value: "[True, False, True]" },
              ],
            },
          ],
        },
        {
          title: "FrameBuffer: fullmatch → True",
          body:
            "`F` at 0, `[a-z]*` takes `rame`, `B` at 5, `[a-z]*` takes `uffer`. It matches as well - the lowercase runs can be arbitrarily long.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'query = "FrameBuffer"',
              chars: true,
              values: ["F", "r", "a", "m", "e", "B", "u", "f", "f", "e", "r"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found", 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "fullmatch", value: '"FrameBuffer"', state: "found" },
                { name: "result", value: "[True, False, True, True]" },
              ],
            },
          ],
        },
        {
          title: "ForceFeedBack: second F blocks B",
          body:
            "After `F` at index 0, `[a-z]*` eats `orce`, and then the pattern needs `B` - but the next character is `F` at index 5. Backtracking can only shorten the lowercase run, so `B` never finds a partner.\n\n`fullmatch` returns `None` again.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'query = "ForceFeedBack"',
              chars: true,
              values: ["F", "o", "r", "c", "e", "F", "e", "e", "d", "B", "a", "c", "k"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "compare", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out", 11: "out", 12: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "fullmatch", value: "None", state: "muted" },
                { name: "result", value: "[True, False, True, True, False]" },
              ],
            },
          ],
        },
        {
          title: "Return [True, False, True, True, False]",
          body:
            "Each query costs one regex scan, so the total is `O(n·l)` - the same as a hand-written scan, plus the regex overhead.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["FooBar", "FooBarTest", "FootBall", "FrameBuffer", "ForceFeedBack"],
              states: { 0: "found", 1: "out", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "[True, False, True, True, False]" },
          ],
        },
      ],
    },
    {
      id: "skeleton-and-subsequence",
      name: "Uppercase skeleton + subsequence",
      tagline: "Two independent checks: same uppercase letters, and the pattern appears in order.",
      time: "O(n·l)",
      space: "O(p)",
      pseudocode: [
        "def is_subsequence(p, s):",
        "    it = iter(s)",
        "    return all(c in it for c in p)",
        "upper_pattern = uppercase letters of pattern",
        "result = []",
        "for query in queries:",
        "    upper_query = uppercase letters of query",
        "    ok = (upper_query == upper_pattern) and is_subsequence(pattern, query)",
        "    result.append(ok)",
        "return result",
      ],
      code: `def camel_match(queries, pattern):
    def is_subsequence(p, s):
        it = iter(s)
        return all(c in it for c in p)

    upper_pattern = [c for c in pattern if c.isupper()]
    result = []
    for query in queries:
        upper_query = [c for c in query if c.isupper()]
        ok = upper_query == upper_pattern and is_subsequence(pattern, query)
        result.append(ok)
    return result`,
      steps: [
        {
          title: "Two conditions, checked separately",
          body:
            "A query matches if **(1)** its uppercase letters are exactly the pattern's uppercase letters, in order, and **(2)** the pattern is a subsequence of the query (so lowercase letters can be skipped).\n\nCondition 1 catches extra uppercase letters; condition 2 catches missing pattern letters. Both are necessary.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"] },
            { kind: "array", label: "uppercase pattern", chars: true, values: ["F", "B"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "FooBar: skeleton FB = FB → True",
          body:
            "Uppercase letters of `\"FooBar\"`: `F`, `B` - identical to the pattern's skeleton, so check 1 passes.\n\nNow check 2 with `all(c in it for c in p)`: the iterator `it` walks the query once. `'F' in it` stops at index 0, then `'B' in it` continues and stops at index 3. Both letters were found in order, so the query matches.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBar"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "muted" },
              pointers: [
                { name: "F", index: 0, tone: "mint" },
                { name: "B", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "skeleton check", left: "['F', 'B']", op: "==", right: "['F', 'B']", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "result", value: "[True]" }] },
          ],
        },
        {
          title: "FooBarTest: skeleton FBT ≠ FB → False",
          body:
            "Uppercase letters of `\"FooBarTest\"`: `F`, `B`, `T`. The extra `T` makes the comparison false, so the query is rejected before the subsequence check even runs - Python's `and` short-circuits.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBarTest"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r", "T", "e", "s", "t"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "muted", 6: "found", 7: "muted", 8: "muted", 9: "muted" },
            },
            { kind: "calc", label: "skeleton check", left: "['F', 'B', 'T']", op: "==", right: "['F', 'B']", result: "False" },
            { kind: "vars", items: [{ name: "result", value: "[True, False]" }] },
          ],
        },
        {
          title: "FootBall: skeleton FB = FB → True",
          body:
            "Uppercase letters: `F`, `B`. The subsequence test also succeeds - `F` at index 0, then `B` at index 4, with only lowercase letters in between.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'query = "FootBall"',
              chars: true,
              values: ["F", "o", "o", "t", "B", "a", "l", "l"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "found", 5: "muted", 6: "muted", 7: "muted" },
              pointers: [
                { name: "F", index: 0, tone: "mint" },
                { name: "B", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", label: "skeleton check", left: "['F', 'B']", op: "==", right: "['F', 'B']", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "result", value: "[True, False, True]" }] },
          ],
        },
        {
          title: "FrameBuffer: skeleton FB = FB → True",
          body:
            "Uppercase letters: `F`, `B`. In the query, `F` is at 0 and `B` at 5 - still in order, still a subsequence. Matches.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'query = "FrameBuffer"',
              chars: true,
              values: ["F", "r", "a", "m", "e", "B", "u", "f", "f", "e", "r"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found", 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "muted" },
              pointers: [
                { name: "F", index: 0, tone: "mint" },
                { name: "B", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "skeleton check", left: "['F', 'B']", op: "==", right: "['F', 'B']", result: "True", verdict: "match" },
            { kind: "vars", items: [{ name: "result", value: "[True, False, True, True]" }] },
          ],
        },
        {
          title: "ForceFeedBack: skeleton FFB ≠ FB → False",
          body:
            "Uppercase letters: `F`, `F`, `B`. The skeletons differ again, so it is rejected - even though `FB` *is* a subsequence of the query. This is why both checks are needed.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: 'query = "ForceFeedBack"',
              chars: true,
              values: ["F", "o", "r", "c", "e", "F", "e", "e", "d", "B", "a", "c", "k"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found", 6: "muted", 7: "muted", 8: "muted", 9: "found", 10: "muted", 11: "muted", 12: "muted" },
            },
            { kind: "calc", label: "skeleton check", left: "['F', 'F', 'B']", op: "==", right: "['F', 'B']", result: "False" },
            { kind: "vars", items: [{ name: "result", value: "[True, False, True, True, False]" }] },
          ],
        },
        {
          title: "Return [True, False, True, True, False]",
          body:
            "Every query is checked with the same two conditions. Building the uppercase lists costs `O(l)` per query, and the subsequence walk is another `O(l)`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["FooBar", "FooBarTest", "FootBall", "FrameBuffer", "ForceFeedBack"],
              states: { 0: "found", 1: "out", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "[True, False, True, True, False]" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers + uppercase check",
      tagline: "One pass per query: consume matching letters, allow lowercase extras, reject uppercase extras.",
      time: "O(n·l)",
      space: "O(1)",
      pseudocode: [
        "def matches(query):",
        "    i = 0",
        "    for c in query:",
        "        if i < len(pattern) and pattern[i] == c:",
        "            i += 1",
        "        elif c is uppercase:",
        "            return False",
        "    return i == len(pattern)",
        "return [matches(q) for q in queries]",
      ],
      code: `def camel_match(queries, pattern):
    def matches(query):
        i = 0
        for c in query:
            if i < len(pattern) and pattern[i] == c:
                i += 1
            elif c.isupper():
                return False
        return i == len(pattern)

    return [matches(q) for q in queries]`,
      steps: [
        {
          title: "Start query FooBar with i = 0",
          body:
            "One pass per query: `i` points at the next pattern letter we still need, `c` walks the query. If `c` equals the needed letter we consume it; otherwise `c` is only allowed to be lowercase.\n\nSet up the first query.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBar"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r"],
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], pointers: [{ name: "i", index: 0, tone: "mint" }] },
            { kind: "vars", items: [{ name: "result", value: "[]" }] },
          ],
        },
        {
          title: "Compare 'F' with pattern[0]",
          body:
            "Compute the condition before acting on it: `i < len(pattern)` is True and `pattern[0]` is `'F'`, exactly the current character.\n\nThe comparison holds - but nothing has been advanced yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBar"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r"],
              states: { 0: "compare" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], states: { 0: "active" }, pointers: [{ name: "i", index: 0, tone: "mint" }] },
            { kind: "calc", left: "'F'", op: "==", right: "'F'", result: "True", verdict: "match", verdictText: "pattern[0] matched" },
          ],
        },
        {
          title: "Match → i = 1",
          body:
            "Because the comparison was true, the pattern pointer moves: `i = 1`. The matched `F` is done and `c` moves to the next query character.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBar"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r"],
              states: { 0: "found" },
              pointers: [{ name: "c", index: 1 }],
            },
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], states: { 0: "found" }, pointers: [{ name: "i", index: 1, tone: "mint" }] },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Compare 'o' with pattern[1] = 'B'",
          body:
            "Compute again: `'o' == 'B'` is False. The `if` fails, so the `elif` is what decides what happens next.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBar"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "c", index: 1 }],
            },
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], states: { 0: "found", 1: "active" }, pointers: [{ name: "i", index: 1, tone: "mint" }] },
            { kind: "calc", left: "'o'", op: "==", right: "'B'", result: "False" },
          ],
        },
        {
          title: "'o' is lowercase → skip",
          body:
            "`'o'.isupper()` is False, so the `elif` does not return: the character is simply ignored and the loop moves on. The second `o` behaves the same way.\n\nOnly uppercase letters are dangerous when they do not match.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBar"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r"],
              states: { 0: "found", 1: "muted", 2: "compare" },
              pointers: [{ name: "c", index: 2 }],
            },
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], states: { 0: "found", 1: "active" }, pointers: [{ name: "i", index: 1, tone: "mint" }] },
            { kind: "vars", items: [{ name: "'o'.isupper()", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Compare 'B' with pattern[1]",
          body:
            "Back to an uppercase character: `'B' == 'B'` is True.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBar"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "compare" },
              pointers: [{ name: "c", index: 3 }],
            },
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], states: { 0: "found", 1: "active" }, pointers: [{ name: "i", index: 1, tone: "mint" }] },
            { kind: "calc", left: "'B'", op: "==", right: "'B'", result: "True", verdict: "match", verdictText: "pattern[1] matched" },
          ],
        },
        {
          title: "Match → i = 2",
          body:
            "The pattern pointer advances past its last letter: `i = 2 = len(pattern)`. Any further uppercase character in the query would now be fatal.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBar"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found" },
              pointers: [{ name: "c", index: 4 }],
            },
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "i", value: "2" }] },
          ],
        },
        {
          title: "Query ends: i == len(pattern) → True",
          body:
            "`a` and `r` are lowercase, so they are skipped silently. When the loop ends, compute `i == len(pattern)`, i.e. `2 == 2` → True: this query matches.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBar"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "muted" },
              pointers: [{ name: "c", index: 5 }],
            },
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], states: { 0: "found", 1: "found" } },
            { kind: "calc", left: "i", op: "==", right: "len(pattern)", result: "True", verdict: "match", verdictText: "2 == 2" },
            { kind: "vars", items: [{ name: "result", value: "[True]" }] },
          ],
        },
        {
          title: "FooBarTest: extra 'T' has no match",
          body:
            "Next query. `F` and `B` are consumed as before, but then `T` arrives: `i < len(pattern)` is False (nothing is left) and `'T'.isupper()` is True.\n\nThe `elif` fires and the function returns False immediately - no need to look at the rest of the query.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: 'query = "FooBarTest"',
              chars: true,
              values: ["F", "o", "o", "B", "a", "r", "T", "e", "s", "t"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "found", 4: "muted", 5: "muted", 6: "compare", 7: "out", 8: "out", 9: "out" },
              pointers: [{ name: "c", index: 6 }],
            },
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], states: { 0: "found", 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "i < len(pattern)", value: "False" },
                { name: "'T'.isupper()", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "ForceFeedBack: compare second 'F' with 'B'",
          body:
            "Last query. The first `F` matches `pattern[0]`, `orce` is skipped as lowercase - and then another `F` appears while `i = 1` still needs `B`.\n\nCompute the comparison: `'F' == 'B'` is False.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: 'query = "ForceFeedBack"',
              chars: true,
              values: ["F", "o", "r", "c", "e", "F", "e", "e", "d", "B", "a", "c", "k"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "compare", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out", 11: "out", 12: "out" },
              pointers: [{ name: "c", index: 5 }],
            },
            { kind: "array", label: "pattern", chars: true, values: ["F", "B"], states: { 0: "found", 1: "active" }, pointers: [{ name: "i", index: 1, tone: "mint" }] },
            { kind: "calc", left: "'F'", op: "==", right: "'B'", result: "False" },
          ],
        },
        {
          title: "It is uppercase → return False",
          body:
            "`'F'.isupper()` is True, so the `elif` returns False: an uppercase letter the pattern did not ask for can never be inserted away.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: 'query = "ForceFeedBack"',
              chars: true,
              values: ["F", "o", "r", "c", "e", "F", "e", "e", "d", "B", "a", "c", "k"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "out", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out", 11: "out", 12: "out" },
            },
            { kind: "vars", items: [{ name: "'F'.isupper()", value: "True", state: "found" }, { name: "return", value: "False" }] },
          ],
        },
        {
          title: "Return [True, False, True, True, False]",
          body:
            "The remaining queries, `\"FootBall\"` and `\"FrameBuffer\"`, pass because `FB` appears in order and every extra letter is lowercase.\n\nEach character of each query is examined once - `O(n·l)` time and `O(1)` extra space per query.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "queries",
              values: ["FooBar", "FooBarTest", "FootBall", "FrameBuffer", "ForceFeedBack"],
              states: { 0: "found", 1: "out", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "[True, False, True, True, False]", sub: "O(n·l) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
