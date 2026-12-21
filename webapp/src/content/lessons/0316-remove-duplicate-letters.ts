import type { Lesson } from "../../lib/types";

export const removeDuplicateLetters: Lesson = {
  question: 316,
  statement:
    "Given a string `s`, remove duplicate letters so that every letter appears exactly once. The result must be the smallest string in lexicographical order among all possible results, and it is always a subsequence of `s` - the kept letters preserve their relative order.",
  example: {
    input: 's = "bcabc"',
    output: '"abc"',
    explanation: '"abc" keeps one a, one b and one c in their original order and is the smallest such subsequence. For "cbacdcbc" the answer is "acdb".',
  },
  tags: ["String", "Stack", "Greedy", "Monotonic Stack"],
  approaches: [
    {
      id: "all-permutations",
      name: "Try every permutation",
      tagline:
        "Enumerate the distinct letters in sorted order and return the first order that can be found inside s as a subsequence.",
      time: "O(k! · n), k = distinct letters",
      space: "O(k)",
      pseudocode: [
        "for perm in permutations(sorted(set(s))):",
        "    i = 0",
        "    for ch in s:",
        "        if i < len(perm) and ch == perm[i]:",
        "            i += 1",
        "    if i == len(perm):",
        '        return "".join(perm)',
        'return ""',
      ],
      code: `from itertools import permutations
def remove_duplicate_letters(s):
    for perm in permutations(sorted(set(s))):
        i = 0
        for ch in s:
            if i < len(perm) and ch == perm[i]:
                i += 1
        if i == len(perm):
            return "".join(perm)
    return ""`,
      steps: [
        {
          title: "4 distinct letters → 24 orders",
          body:
            "Every valid answer uses each distinct letter exactly once, so it is a permutation of `set(s)`. `permutations(sorted(set(s)))` yields them in lexicographic order: `abcd`, `abdc`, `acbd`, ...\n\nBecause the candidates arrive smallest first, the first one that can be found inside `s` is automatically the smallest answer. Each candidate only needs a subsequence check: scan `s` once, matching the permutation's letters in order.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "c", "d", "c", "b", "c"],
            },
            {
              kind: "array",
              label: "sorted(set(s))",
              chars: true,
              values: ["a", "b", "c", "d"],
              caption: "the letters every candidate must contain",
            },
            {
              kind: "vars",
              items: [
                { name: "permutations", value: "4! = 24" },
                { name: "checked", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Candidate 1: abcd",
          body:
            "`i` is the index of the next letter we need from the permutation. Start with `i = 0`, so the needed letter is `perm[0] = 'a'`.\n\nNow scan `s` from left to right looking for an `a`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "c", "d", "c", "b", "c"],
              pointers: [{ name: "scan", index: 0 }],
            },
            {
              kind: "hash",
              label: "candidate abcd",
              entries: [
                { key: "a", value: "need now (i = 0)", state: "active" },
                { key: "b", value: "waiting" },
                { key: "c", value: "waiting" },
                { key: "d", value: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "perm", value: '"abcd"' },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Scan for 'a': found at 2",
          body:
            "`s[0] = 'c'` and `s[1] = 'b'` are not `'a'`, so they are skipped. At index 2 the character **is** `'a'`: the comparison `'a' == 'a'` is True, so `i` advances to 1.\n\nThe permutation row for `a` flips to matched.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "c", "d", "c", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "found" },
              pointers: [{ name: "scan", index: 2 }],
            },
            {
              kind: "calc",
              left: "'a'",
              op: "==",
              right: "'a'",
              result: "True",
              verdict: "match",
              verdictText: "i: 0 → 1",
            },
            {
              kind: "hash",
              label: "candidate abcd",
              entries: [
                { key: "a", value: "matched at 2", state: "found" },
                { key: "b", value: "need now (i = 1)", state: "active" },
                { key: "c", value: "waiting" },
                { key: "d", value: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Then 'b' at 6, 'c' at 7",
          body:
            "After index 2 the next needed letter is `'b'`, found at index 6, then `'c'` at index 7. `i` is now 3 - only `'d'` is missing.\n\nThe scan never goes backwards: the order of the permutation has to match the order the letters appear in `s`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "c", "d", "c", "b", "c"],
              states: { 2: "visited", 6: "found", 7: "found" },
              pointers: [{ name: "scan", index: 7 }],
            },
            {
              kind: "hash",
              label: "candidate abcd",
              entries: [
                { key: "a", value: "2", state: "found" },
                { key: "b", value: "6", state: "found" },
                { key: "c", value: "7", state: "found" },
                { key: "d", value: "need now (i = 3)", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "3" }] },
          ],
        },
        {
          title: "Need 'd' after 7 → reject",
          body:
            "The scan is over and no `'d'` was found after index 7 - the only `d` sits at index 4, already behind the scan. So `i = 3` never reaches `len(perm) = 4`.\n\nThe test `3 < 4` is True: the candidate is incomplete, so the loop moves on to the next permutation.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "c", "d", "c", "b", "c"],
              states: { 4: "out" },
              pointers: [{ name: "scan", index: 7 }],
              caption: "the only 'd' is at 4 - the scan already passed it",
            },
            {
              kind: "calc",
              label: "i < len(perm)",
              left: "3",
              op: "<",
              right: "4",
              result: "True",
              verdict: "too-small",
              verdictText: "abcd is incomplete",
            },
            { kind: "vars", items: [{ name: "checked", value: "1" }] },
          ],
        },
        {
          title: "abdc and acbd also fail",
          body:
            "`abdc`: a at 2, b at 6 - then it needs `d` after 6, and there is none. `acbd`: a at 2, c at 3, b at 6 - again `d` after 6, none.\n\nBoth rejections share one cause: the `d` at index 4 comes **before** the `b` at 6, so any candidate that places `b` before `d` can never match.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "c", "d", "c", "b", "c"],
              states: { 4: "found", 6: "compare" },
              connectors: [{ from: 4, to: 6, label: "d is before b", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "rejected",
              entries: [
                { key: "abcd", value: "no d after 7", state: "muted" },
                { key: "abdc", value: "no d after 6", state: "muted" },
                { key: "acbd", value: "no d after 6", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "checked", value: "3" }] },
          ],
        },
        {
          title: "Candidate acdb: all matched",
          body:
            "`acdb`: `a` at 2 → `c` at 3 → `d` at 4 → `b` at 6. `i` reaches 4 = `len(perm)`, so this permutation is a subsequence of `s`.\n\nAfter that the guard `i < len(perm)` turns False, so the trailing `c` at index 7 is simply ignored.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "c", "d", "c", "b", "c"],
              states: { 2: "found", 3: "found", 4: "found", 6: "found" },
            },
            {
              kind: "hash",
              label: "candidate acdb",
              entries: [
                { key: "a", value: "2", state: "found" },
                { key: "c", value: "3", state: "found" },
                { key: "d", value: "4", state: "found" },
                { key: "b", value: "6", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "4 = len(perm)" }] },
          ],
        },
        {
          title: "Return acdb",
          body:
            "`\"\".join(perm)` turns the tuple into the string `\"acdb\"`.\n\nEach candidate costs one O(n) scan, so the worst case is O(k! · n) - fine for 4 letters, hopeless for a long alphabet. That gap is what the next two approaches close.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [
                { value: "a", state: "found" },
                { value: "c", state: "found" },
                { value: "d", state: "found" },
                { value: "b", state: "found" },
              ],
              topLabel: "last letter",
            },
            { kind: "answer", label: "return", value: '"acdb"', sub: "the first permutation that is a subsequence" },
          ],
        },
      ],
    },
    {
      id: "greedy-suffix",
      name: "Greedy by suffix",
      tagline:
        "Repeatedly take the smallest letter whose first occurrence still leaves every other letter available.",
      time: "O(k² · n), k = distinct letters",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "while s:",
        "    for c in sorted(set(s)):",
        "        suffix = s[s.index(c):]",
        "        if set(suffix) == set(s):",
        "            result.append(c)",
        '            s = suffix.replace(c, "")',
        "            break",
        'return "".join(result)',
      ],
      code: `def remove_duplicate_letters(s):
    result = []
    while s:
        for c in sorted(set(s)):
            suffix = s[s.index(c):]
            if set(suffix) == set(s):
                result.append(c)
                s = suffix.replace(c, "")
                break
    return "".join(result)`,
      steps: [
        {
          title: "Build the answer one letter at a time",
          body:
            "A different idea: decide the answer left to right. At each round the letters still available are exactly `set(s)`.\n\nTry them from smallest to largest - `sorted(set(s))` - and pick the first one that still lets every other letter appear later. `result` collects the chosen letters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
            },
            {
              kind: "hash",
              label: "letters still available",
              entries: [
                { key: "a", value: "1 left" },
                { key: "b", value: "2 left" },
                { key: "c", value: "2 left" },
              ],
            },
            { kind: "stack", label: "result", items: [] },
          ],
        },
        {
          title: "Round 1: try c = a",
          body:
            "The smallest remaining letter is `'a'`. Its first occurrence is `s.index('a') = 2`, so the suffix that would survive is `s[2:] = \"abc\"`.\n\nThis is the computation to do **before** choosing: which letters are still present if we commit to `a` now?",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 2: "active" },
              pointers: [{ name: "index('a')", index: 2 }],
              window: { from: 2, to: 4 },
            },
            {
              kind: "hash",
              label: "suffix = \"abc\"",
              entries: [
                { key: "a", value: "in suffix" },
                { key: "b", value: "in suffix" },
                { key: "c", value: "in suffix" },
              ],
            },
            { kind: "vars", items: [{ name: "c", value: "'a'" }, { name: "suffix", value: '"abc"' }] },
          ],
        },
        {
          title: "Suffix keeps a, b, c → keep a",
          body:
            "Compare the sets: `set(\"abc\") = {a, b, c}` equals `set(\"bcabc\") = {a, b, c}`. Nothing is lost by choosing `a` - every other letter still appears after it.\n\nIf a letter were missing from the suffix, choosing this candidate now would make that letter impossible forever - that is exactly what the check prevents.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "{a, b, c}",
              op: "==",
              right: "{a, b, c}",
              result: "True",
              verdict: "match",
              verdictText: "no letter is lost → choose 'a'",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 2: "active" },
              window: { from: 2, to: 4 },
            },
          ],
        },
        {
          title: "result = [a]",
          body: "The chosen letter is appended: `result.append('a')`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "result", items: [{ value: "a", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "result", value: '["a"]' }] },
          ],
        },
        {
          title: "Cut a out: s = bc",
          body:
            'Every occurrence of `a` is removed from the suffix: `"abc".replace("a", "") = "bc"`. Then `break` ends the for loop and the while repeats with the shorter string.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s (next round)",
              chars: true,
              values: ["b", "c"],
              caption: 'new s = "bc" - the suffix with every "a" removed',
            },
            { kind: "stack", label: "result", items: [{ value: "a", state: "found" }] },
            { kind: "vars", items: [{ name: "s", value: '"bc"' }] },
          ],
        },
        {
          title: "Round 2: try c = b",
          body:
            "Now `s = \"bc\"`, so `sorted(set(s)) = [b, c]`. For `c = 'b'`: `s.index('b') = 0`, so the suffix is the whole string `\"bc\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c"],
              states: { 0: "active" },
              pointers: [{ name: "index('b')", index: 0 }],
              window: { from: 0, to: 1 },
            },
            { kind: "hash", label: "suffix = \"bc\"", entries: [{ key: "b", value: "in suffix" }, { key: "c", value: "in suffix" }] },
            { kind: "stack", label: "result", items: [{ value: "a", state: "found" }] },
          ],
        },
        {
          title: "{b, c} == {b, c} → choose b",
          body:
            "The suffix contains both remaining letters, so `b` is safe. Note we are not reading `s` left to right here - we are choosing the **first letter of the answer**, which may come from anywhere as long as the rest survives.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "{b, c}",
              op: "==",
              right: "{b, c}",
              result: "True",
              verdict: "match",
              verdictText: "choose 'b'",
            },
            { kind: "stack", label: "result", items: [{ value: "a", state: "found" }, { value: "b", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "Cut b out: s = c",
          body:
            '`"bc".replace("b", "") = "c"`, so the next round only has the letter `c` left. `result` is now `["a", "b"]`.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s (next round)", chars: true, values: ["c"] },
            { kind: "stack", label: "result", items: [{ value: "a", state: "found" }, { value: "b", state: "found" }] },
          ],
        },
        {
          title: "Round 3: c alone → choose c",
          body:
            "With `s = \"c\"` the only candidate is `'c'`, and its suffix `\"c\"` trivially contains every remaining letter: `{c} == {c}`. Append it and cut it out - `s` becomes empty and the while ends.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "{c}",
              op: "==",
              right: "{c}",
              result: "True",
              verdict: "match",
              verdictText: "choose 'c'",
            },
            {
              kind: "stack",
              label: "result",
              items: [{ value: "a", state: "found" }, { value: "b", state: "found" }, { value: "c", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "s", value: '""' }] },
          ],
        },
        {
          title: "Return abc",
          body:
            "`\"\".join([\"a\", \"b\", \"c\"])` gives the answer. Each round removes one letter from `s`, and each round tries at most k candidates with O(n) checks - with k ≤ 26 that is fast, but the stack approach is still leaner.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "result (final)",
              items: [{ value: "a", state: "found" }, { value: "b", state: "found" }, { value: "c", state: "found" }],
            },
            { kind: "answer", label: "return", value: '"abc"', sub: "also works for cbacdcbc → acdb" },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline:
        "Keep an increasing stack of letters; before popping a letter, verify it appears again later in s.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "last = {c: i for i, c in enumerate(s)}",
        "stack, in_stack = [], set()",
        "for i, c in enumerate(s):",
        "    if c in in_stack:",
        "        continue",
        "    while stack and stack[-1] > c and last[stack[-1]] > i:",
        "        in_stack.remove(stack.pop())",
        "    stack.append(c)",
        "    in_stack.add(c)",
        'return "".join(stack)',
      ],
      code: `def remove_duplicate_letters(s):
    last = {c: i for i, c in enumerate(s)}
    stack, in_stack = [], set()
    for i, c in enumerate(s):
        if c in in_stack:
            continue
        while stack and stack[-1] > c and last[stack[-1]] > i:
            in_stack.remove(stack.pop())
        stack.append(c)
        in_stack.add(c)
    return "".join(stack)`,
      steps: [
        {
          title: "Last index of every letter",
          body:
            "One sweep builds `last`: `last[c]` is the final position of `c` in `s`. It answers the question asked before every pop: *if I remove this letter now, will it appear again later?*\n\n`stack` holds the answer built so far, always increasing from bottom to top, and `in_stack` mirrors its letters for O(1) membership tests.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "b", value: "3" },
                { key: "c", value: "4" },
                { key: "a", value: "2" },
              ],
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "i = 0, c = b: nothing to pop",
          body:
            "The while guard checks `stack` first - it is empty, so the whole condition is False and no pop can happen. Push `b`: `stack = [b]` and `in_stack = {b}`.\n\nThis is the only case where the guard short-circuits before any comparison is made.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "b", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "in_stack", value: "{b}" }] },
          ],
        },
        {
          title: "i = 1, c = c: b > c is False",
          body:
            "Compare the top with the new letter: `'b' > 'c'` is False. A smaller letter below a bigger one is exactly the increasing order we want, so no pop - push `c`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "b" }, { value: "c", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "'b'", op: ">", right: "'c'", result: "False" },
          ],
        },
        {
          title: "i = 2, c = a: c > a is True",
          body:
            "Now the interesting case: the top is `'c'` and `'c' > 'a'` is True - a bigger letter sits above a smaller one, exactly what the while loop is for.\n\nBut before popping we still have to check the second condition: does `c` appear again later?",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "b" }, { value: "c", state: "compare" }],
              topLabel: "top",
            },
            { kind: "calc", left: "'c'", op: ">", right: "'a'", result: "True" },
          ],
        },
        {
          title: "last['c'] = 4 > 2 → safe to pop",
          body:
            "`last['c'] = 4`, and `4 > i = 2`, so another `c` is still ahead. Dropping this `c` cannot lose the letter - the later one will be used instead.\n\nBoth conditions are True, so the pop is allowed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 2: "compare", 4: "found" },
              connectors: [{ from: 2, to: 4, label: "c again at 4", tone: "amber" }],
            },
            { kind: "hash", label: "last", entries: [{ key: "b", value: "3" }, { key: "c", value: "4", state: "active" }, { key: "a", value: "2" }] },
            { kind: "calc", label: "last['c'] > i", left: "4", op: ">", right: "2", result: "True" },
          ],
        },
        {
          title: "Pop c → stack = [b]",
          body:
            "`in_stack.remove('c')` and the stack shrinks: `c` is gone and `b` is the new top. The while condition is checked again from the start.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 2: "out", 4: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "b", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "in_stack", value: "{b}" }, { name: "popped", value: "c" }] },
          ],
        },
        {
          title: "New top b: b > a is True",
          body:
            "Keep going: the new top is `'b'` and `'b' > 'a'` is True. Once more the letter comparison alone would allow a pop - but only if `b` appears again later.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "b", state: "compare" }], topLabel: "top" },
            { kind: "calc", left: "'b'", op: ">", right: "'a'", result: "True" },
          ],
        },
        {
          title: "last['b'] = 3 > 2 → pop b",
          body:
            "`last['b'] = 3` is still greater than `i = 2`, so `b` also reappears later. Both conditions hold again: pop `b` and remove it from `in_stack`.\n\nThe stack is empty now, so the while stops.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "last", entries: [{ key: "b", value: "3", state: "active" }, { key: "c", value: "4" }, { key: "a", value: "2" }] },
            { kind: "calc", label: "last['b'] > i", left: "3", op: ">", right: "2", result: "True" },
            { kind: "stack", label: "stack", items: [], topLabel: "empty" },
          ],
        },
        {
          title: "Push a",
          body:
            "With the stack cleared, `a` is appended - it is now the smallest letter seen so far and becomes the bottom of the answer: `stack = [a]`, `in_stack = {a}`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "a", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "i = 3, c = b: a > b is False",
          body:
            "The top `'a'` is already smaller than `'b'`, so `'a' > 'b'` is False and the while never starts. Push `b`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "a" }, { value: "b", state: "active" }], topLabel: "top" },
            { kind: "calc", left: "'a'", op: ">", right: "'b'", result: "False" },
          ],
        },
        {
          title: "i = 4, c = c: b > c is False",
          body:
            "Same again: `'b' > 'c'` is False, so `c` is pushed on top. The stack reads `a, b, c` from bottom to top - increasing, exactly the smallest possible answer.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "a", "b", "c"],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a" }, { value: "b" }, { value: "c", state: "active" }],
              topLabel: "top",
            },
            { kind: "calc", left: "'b'", op: ">", right: "'c'", result: "False" },
          ],
        },
        {
          title: "Return abc",
          body:
            "The loop ends and `\"\".join(stack)` is `\"abc\"`. Every letter is pushed at most once and popped at most once, so the whole scan is O(n).\n\nOn `\"cbacdcbc\"` the same rule produces `\"acdb\"`: repeated letters that are still pending are skipped by `in_stack`, and pops only happen when the letter reappears.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "stack (final)",
              items: [{ value: "a", state: "found" }, { value: "b", state: "found" }, { value: "c", state: "found" }],
            },
            { kind: "answer", label: "return", value: '"abc"', sub: "O(n) time · O(k) space · also cbacdcbc → acdb" },
          ],
        },
      ],
    },
  ],
};
