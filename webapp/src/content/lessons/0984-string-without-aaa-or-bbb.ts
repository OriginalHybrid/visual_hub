import type { Lesson } from "../../lib/types";

export const stringWithoutAAAOrBBB: Lesson = {
  question: 984,
  statement:
    "Given two integers `a` and `b`, return any string that contains exactly `a` letters 'a' and `b` letters 'b', with no `aaa` and no `bbb` substring. The string must have length `a + b` - every letter is used. The inputs are guaranteed to have at least one valid answer.",
  example: {
    input: "a = 1, b = 2",
    output: '"abb"',
    explanation: "One 'a' and two 'b's with no triple - \"bab\" and \"bba\" are equally valid answers.",
  },
  tags: ["String", "Greedy", "Backtracking"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Try 'a' then 'b' at every position, undoing any choice that would make a triple or overuse a letter.",
      time: "O(2^(a+b))",
      space: "O(a + b)",
      pseudocode: [
        "if len(prefix) == a + b: return prefix",
        'for ch, limit in (("a", a), ("b", b)):',
        "    if prefix.count(ch) == limit: continue",
        "    if prefix.endswith(ch * 2): continue",
        "    got = search(prefix + ch)",
        "    if got is not None: return got",
        "return None    # dead end: undo and try the other letter",
      ],
      code: `def str_without3a3b(a, b):
    def search(prefix):
        if len(prefix) == a + b:
            return prefix
        for ch, limit in (("a", a), ("b", b)):
            if prefix.count(ch) == limit:
                continue
            if prefix.endswith(ch * 2):
                continue
            got = search(prefix + ch)
            if got is not None:
                return got
        return None
    return search("")`,
      steps: [
        {
          title: "Try letters, undo dead ends",
          body:
            "Backtracking is the most literal solver: build the string one letter at a time, and whenever a choice cannot lead to a full answer, undo it and try the other letter.\n\nFor `a = 1, b = 2` the finished string must be exactly 3 letters long. We start with an empty prefix and try `'a'` first.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              label: "state",
              items: [
                { name: "a", value: "1" },
                { name: "b", value: "2" },
                { name: "prefix", value: "(empty)" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: 'search("")', args: "prefix = ''", state: "active" }],
            },
          ],
        },
        {
          title: "Append 'a' → prefix 'a'",
          body:
            "The loop takes `ch = 'a'` first. Both guards pass: there is still an unused `'a'` (0 of 1), and the empty prefix does not end with `\"aa\"`. So we recurse with `prefix + 'a'` - one `'a'` is now spent.\n\nThe new call sits on top of the stack; the old one waits for its result.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "prefix", chars: true, values: ["a"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "a used", value: "1 / 1" },
                { name: "b used", value: "0 / 2" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("a")', args: "prefix = 'a'", state: "active" },
                { name: 'search("")', args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "count('a') = 1 → skip",
          body:
            "Inside the new call the loop tries `'a'` again. But `prefix.count('a') = 1` and the limit is `a = 1` - the letter is used up, so `continue` jumps to the next letter.\n\nThis guard is what keeps the counts exact.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "prefix", chars: true, values: ["a"], states: { 0: "out" } },
            {
              kind: "vars",
              items: [
                { name: "count('a')", value: "1" },
                { name: "limit a", value: "1", state: "found" },
                { name: "verdict", value: "skip", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("a")', args: "prefix = 'a'", state: "active" },
                { name: 'search("")', args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Append 'b' → prefix 'ab'",
          body:
            "`ch = 'b'` passes both guards: 0 of 2 used, and `\"a\"` does not end with `\"bb\"`. Recurse again - the stack is now three calls deep.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "prefix", chars: true, values: ["a", "b"], states: { 0: "visited", 1: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("ab")', args: "prefix = 'ab'", state: "active" },
                { name: 'search("a")', args: "waiting", state: "waiting" },
                { name: 'search("")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "'a' is exhausted → skip",
          body:
            "At prefix `\"ab\"`, `'a'` is still used up (`1 == 1`), so the loop skips it and moves on to `'b'`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "prefix", chars: true, values: ["a", "b"], states: { 0: "out", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "count('a')", value: "1" },
                { name: "limit a", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append 'b' → 'abb'",
          body:
            "For `'b'`: 1 of 2 used (still room), and `\"ab\"` does not end with `\"bb\"`. Append it - the prefix now has all 3 letters.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["a", "b", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("abb")', args: "prefix = 'abb'", state: "active" },
                { name: 'search("ab")', args: "waiting", state: "waiting" },
                { name: 'search("a")', args: "waiting", state: "waiting" },
                { name: 'search("")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Length 3 = a + b → return",
          body:
            "The base case fires: the prefix is exactly `a + b = 3` letters long, and the guards already guaranteed the counts and the no-triple rule. Return `\"abb\"` up the stack.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["a", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("abb")', args: "returns 'abb'", state: "returning" },
                { name: 'search("ab")', args: "waiting", state: "waiting" },
                { name: 'search("a")', args: "waiting", state: "waiting" },
                { name: 'search("")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind → answer 'abb'",
          body:
            "Every waiting call receives a non-None result and returns it immediately, so the first successful leaf becomes the answer.\n\nWorst case the search explores exponentially many prefixes - the guards prune most of them, but the cost is still O(2^(a+b)).",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["a", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"abb"', sub: "1 'a' + 2 'b's, no triple" },
          ],
        },
      ],
    },
    {
      id: "greedy-append",
      name: "Greedy append",
      tagline: "Append the more plentiful letter - unless it would make a triple, then the other one is forced.",
      time: "O(a + b)",
      space: "O(a + b)",
      pseudocode: [
        "res = []",
        "while a > 0 or b > 0:",
        '    if res ends with "aa": take = "b"',
        '    elif res ends with "bb": take = "a"',
        '    elif a >= b: take = "a"',
        '    else: take = "b"',
        "    res.append(take)",
        '    if take == "a": a -= 1',
        "    else: b -= 1",
        'return "".join(res)',
      ],
      code: `def str_without3a3b(a, b):
    res = []
    while a > 0 or b > 0:
        if res[-2:] == ["a", "a"]:
            take = "b"
        elif res[-2:] == ["b", "b"]:
            take = "a"
        elif a >= b:
            take = "a"
        else:
            take = "b"
        res.append(take)
        if take == "a":
            a -= 1
        else:
            b -= 1
    return "".join(res)`,
      steps: [
        {
          title: "Set up: a = 3, b = 1",
          body:
            "Greedy spends the scarcer letter carefully: at every position it looks at what is left and at the end of the string it has built so far.\n\nWe trace `a = 3, b = 1` - one more `a` than `b`, so the interesting case where a triple must be dodged will show up.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "remaining",
              items: [
                { name: "a", value: "3" },
                { name: "b", value: "1" },
              ],
            },
            {
              kind: "vars",
              label: "res",
              items: [{ name: "built so far", value: "(empty)" }],
            },
          ],
        },
        {
          title: "3 ≥ 1 → take 'a'",
          body:
            "First check the end of `res`: it is empty, so there is no `\"aa\"` or `\"bb\"` to worry about. Then compare the remaining counts: `a = 3` is at least `b = 1`, so `'a'` is the plentiful letter and wins.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "remaining before appending",
              items: [
                { name: "a", value: "3", state: "active" },
                { name: "b", value: "1" },
              ],
            },
            {
              kind: "vars",
              label: "checks",
              items: [
                { name: "res[-2:]", value: "[]", state: "muted" },
                { name: "a >= b", value: "3 >= 1 → True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append 'a': a 3 → 2",
          body:
            "`res` becomes `\"a\"` and one `'a'` is spent: `3 - 1 = 2`. The `b` count is untouched.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "array", label: "res", chars: true, values: ["a"], states: { 0: "active" } },
            { kind: "calc", label: "a", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "2 ≥ 1 → take 'a' again",
          body:
            "`res = \"a\"` has only one letter, so no double yet. Compare again: `a = 2` is still at least `b = 1` - another `'a'`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "res", chars: true, values: ["a"], states: { 0: "visited" } },
            {
              kind: "vars",
              label: "remaining before appending",
              items: [
                { name: "a", value: "2", state: "active" },
                { name: "b", value: "1" },
              ],
            },
            {
              kind: "vars",
              label: "checks",
              items: [
                { name: "res[-2:]", value: '["a"]', state: "muted" },
                { name: "a >= b", value: "2 >= 1 → True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append 'a': a 2 → 1",
          body:
            "`res = \"aa\"` and `a` drops to 1. Now the string ends with a double `'a'` - the next choice is no longer free.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "res",
              chars: true,
              values: ["a", "a"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", label: "a", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "a", value: "1" }, { name: "b", value: "1" }] },
          ],
        },
        {
          title: "Ends with 'aa' → must take 'b'",
          body:
            "Before comparing counts, check the last two letters: `res[-2:] = [\"a\", \"a\"]`. One more `'a'` would create `aaa`, so `'b'` is forced - even though `a` and `b` are tied at 1.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "The forced branch is the whole trick",
            text: "Without this check the greedy would happily write aaa. Whenever the last two letters are equal, the next letter must be the other one.",
          },
          visual: [
            {
              kind: "array",
              label: "res",
              chars: true,
              values: ["a", "a"],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "vars",
              label: "checks",
              items: [
                { name: "res[-2:]", value: '["a", "a"]', state: "found" },
                { name: "would-be", value: "aaa", state: "muted" },
                { name: "take", value: "b", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Append 'b': b 1 → 0",
          body: "`res = \"aab\"` and `b` drops to 0. Only `'a'` remains.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "res",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "b", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "a", value: "1" }, { name: "b", value: "0" }] },
          ],
        },
        {
          title: "1 ≥ 0 → take 'a'",
          body:
            "`res[-2:] = [\"a\", \"b\"]` - not a double. Compare: `a = 1` is at least `b = 0`, so `'a'`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "res",
              chars: true,
              values: ["a", "a", "b"],
              states: { 2: "visited" },
            },
            {
              kind: "vars",
              label: "remaining before appending",
              items: [
                { name: "a", value: "1", state: "active" },
                { name: "b", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Append 'a': both counts zero",
          body:
            "`res = \"aaba\"`, `a` becomes 0. The while condition `a > 0 or b > 0` is now false, so the loop ends.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "res",
              chars: true,
              values: ["a", "a", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            { kind: "vars", items: [{ name: "a", value: "0" }, { name: "b", value: "0" }] },
          ],
        },
        {
          title: "Return 'aaba'",
          body:
            "Four letters, exactly 3 `'a'`s and 1 `'b'`, and no triple anywhere. Every letter is appended once, so the whole construction is O(a + b).",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "res",
              chars: true,
              values: ["a", "a", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"aaba"', sub: "O(a + b) time" },
          ],
        },
      ],
    },
    {
      id: "pair-runs",
      name: "Pair runs",
      tagline: "Glue 'aab' / 'bba' blocks while both letters remain, then finish the leftovers.",
      time: "O(a + b)",
      space: "O(a + b)",
      pseudocode: [
        "res = []",
        "while a > 0 and b > 0:",
        "    if a > b:",
        '        res.append("aab"); a -= 2; b -= 1',
        "    elif b > a:",
        '        res.append("bba"); a -= 1; b -= 2',
        "    else:",
        '        res.append("ab"); a -= 1; b -= 1',
        "if a > 0:",
        '    res.append("aa" if a >= 2 else "a")',
        "if b > 0:",
        '    res.append("bb" if b >= 2 else "b")',
        'return "".join(res)',
      ],
      code: `def str_without3a3b(a, b):
    res = []
    while a > 0 and b > 0:
        if a > b:
            res.append("aab")
            a, b = a - 2, b - 1
        elif b > a:
            res.append("bba")
            a, b = a - 1, b - 2
        else:
            res.append("ab")
            a, b = a - 1, b - 1
    if a > 0:
        res.append("aa" if a >= 2 else "a")
    if b > 0:
        res.append("bb" if b >= 2 else "b")
    return "".join(res)`,
      steps: [
        {
          title: "Set up: a = 5, b = 2",
          body:
            "A valid string is a sequence of runs of at most two equal letters. So instead of choosing letters one by one, choose whole blocks: while both letters are left, spend them as `\"aab\"` (two `a`, one `b`), `\"bba\"`, or `\"ab\"` when tied.\n\nWe trace `a = 5, b = 2`: both are positive, so the loop starts.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "remaining",
              items: [
                { name: "a", value: "5" },
                { name: "b", value: "2" },
              ],
            },
            { kind: "vars", label: "res", items: [{ name: "blocks", value: "(none yet)" }] },
          ],
        },
        {
          title: "5 > 2 → choose 'aab'",
          body:
            "Compare the counts: `a = 5` is bigger than `b = 2`, so `'a'` is the dominant letter. The `aab` block spends two `a` and one `b` - it uses the majority fastest without ever placing three in a row.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              label: "remaining before appending",
              items: [
                { name: "a", value: "5", state: "active" },
                { name: "b", value: "2" },
              ],
            },
            {
              kind: "vars",
              label: "check",
              items: [{ name: "a > b", value: "5 > 2 → True", state: "found" }],
            },
          ],
        },
        {
          title: "Append 'aab': counts 3, 1",
          body:
            "`res` becomes `[\"aab\"]`. Spend the block: `a: 5 - 2 = 3` and `b: 2 - 1 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "res", chars: true, values: ["a", "a", "b"], states: { 0: "visited", 1: "visited", 2: "visited" } },
            { kind: "calc", label: "a", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", label: "b", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "3 > 1 → another 'aab'",
          body:
            "Both counts are still positive, so loop again: `a = 3` is bigger than `b = 1` → the `aab` branch is chosen again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "res",
              chars: true,
              values: ["a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "vars",
              label: "remaining before appending",
              items: [
                { name: "a", value: "3", state: "active" },
                { name: "b", value: "1" },
              ],
            },
            { kind: "vars", label: "check", items: [{ name: "a > b", value: "3 > 1 → True", state: "found" }] },
          ],
        },
        {
          title: "Append 'aab': counts 1, 0",
          body:
            "`res` becomes `[\"aab\", \"aab\"]`, and the counts drop to `a = 1`, `b = 0`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "res",
              chars: true,
              values: ["a", "a", "b", "a", "a", "b"],
              states: { 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "calc", label: "a", left: "3", op: "−", right: "2", result: "1" },
            { kind: "calc", label: "b", left: "1", op: "−", right: "1", result: "0" },
          ],
        },
        {
          title: "b = 0 → exit the loop",
          body:
            "The loop needs both letters: `while a > 0 and b > 0` is false because `b` is 0. One `'a'` is left over.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              label: "remaining",
              items: [
                { name: "a", value: "1", state: "active" },
                { name: "b", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Leftover a = 1 → append 'a'",
          body:
            "With no `b` left to separate anything, at most two more `'a'`s can be appended: `\"aa\"` if `a >= 2`, else a single `\"a\"`. Here `a = 1`, so append `'a'` → `res = \"aabaaba\"`.\n\nThen `b > 0` is false, so nothing is appended for `b`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "res",
              chars: true,
              values: ["a", "a", "b", "a", "a", "b", "a"],
              states: { 6: "active" },
            },
            {
              kind: "vars",
              label: "leftovers",
              items: [
                { name: "a", value: "1", state: "active" },
                { name: "b", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 'aabaaba'",
          body:
            "Seven letters: 5 `'a'`s and 2 `'b'`s, no `aaa` and no `bbb`. Each loop spends at least one letter of each kind, so the loop runs O(min(a, b)) times and the whole construction is O(a + b).",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "res",
              chars: true,
              values: ["a", "a", "b", "a", "a", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: '"aabaaba"', sub: "O(a + b) time" },
          ],
        },
      ],
    },
  ],
};
