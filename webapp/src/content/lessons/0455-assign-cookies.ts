import type { Lesson } from "../../lib/types";

export const assignCookies: Lesson = {
  question: 455,
  statement:
    "You have children and cookies. Child `i` has greed factor `g[i]` - the smallest cookie that satisfies them - and cookie `j` has size `s[j]`. Each child gets at most one cookie, and a child is content only when `s[j] >= g[i]`. Return the maximum number of content children.",
  example: {
    input: "g = [1, 2, 3], s = [1, 1]",
    output: "1",
    explanation: "The only cookie size is 1, which satisfies the child with greed 1 - not the children needing 2 or 3.",
  },
  tags: ["Array", "Two Pointers", "Greedy", "Sorting"],
  approaches: [
    {
      id: "try-every-assignment",
      name: "Try every assignment",
      tagline: "For each child, branch over every cookie (or none) and keep the best count.",
      time: "O((m + 1)ⁿ)",
      space: "O(n + m)",
      pseudocode: [
        "best = 0",
        "def assign(i, used, happy):",
        "    if i == len(g):",
        "        best = max(best, happy)",
        "        return",
        "    assign(i + 1, used, happy)          # child i gets nothing",
        "    for j in range(len(s)):",
        "        if not used[j] and s[j] >= g[i]:",
        "            used[j] = True",
        "            assign(i + 1, used, happy + 1)",
        "            used[j] = False",
        "assign(0, [False] * len(s), 0)",
        "return best",
      ],
      code: `def find_content_children(g, s):
    best = 0
    def assign(i, used, happy):
        nonlocal best
        if i == len(g):
            best = max(best, happy)
            return
        assign(i + 1, used, happy)          # child i gets nothing
        for j in range(len(s)):
            if not used[j] and s[j] >= g[i]:
                used[j] = True
                assign(i + 1, used, happy + 1)
                used[j] = False
    assign(0, [False] * len(s), 0)
    return best`,
      steps: [
        {
          title: "Start: child 0, no cookies used",
          body:
            "The exhaustive search branches on every child: give them nothing, or any cookie they could eat. `assign(i, used, happy)` is the state of one branch - `used` marks eaten cookies, `happy` counts content children so far.\n\nAt the root nothing is decided yet.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "g (greed)",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "s (cookie sizes)", values: [1, 1] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "assign", args: "i=0 · used=[F, F] · happy=0", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Branch 1: child 0 gets nothing",
          body:
            "The first recursive call skips child 0 entirely. The parent frame pauses (`waiting`) while the child call runs on top.\n\nThis branch explores every solution in which child 0 stays unhappy.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "g (greed)",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "i=1 · used=[F, F] · happy=0", state: "active" },
                { name: "assign", args: "i=0 · used=[F, F] · happy=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Child 1 needs 2, cookie is 1",
          body:
            "At `i = 1` the loop reaches cookie 0. Compute the check exactly as the code does: `s[0] >= g[1]` is `1 >= 2` - false, so this cookie cannot be assigned.\n\nCookie 1 is also size 1, so it fails the same test.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "g (greed)",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "s (cookie sizes)",
              values: [1, 1],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "s[j] >= g[i]",
              left: "1",
              op: "≥",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "cookie too small for child 1",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "i=1 · used=[F, F] · happy=0", state: "active" },
                { name: "assign", args: "i=0 · used=[F, F] · happy=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Nothing below helps → unwind",
          body:
            "Children 1 and 2 need 2 and 3, but both cookies are size 1. The skip branch bottoms out at `i = 3` with `happy = 0`, and every deeper call returns without improving `best`.\n\nThe inner frames return one by one, and child 0 is ready to try its other option.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "g (greed)",
              values: [1, 2, 3],
              states: { 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "s (cookie sizes)",
              values: [1, 1],
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "i=2 · no cookie fits", state: "returning" },
                { name: "assign", args: "i=1 · no cookie fits", state: "returning" },
                { name: "assign", args: "i=0 · next: try cookies", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Child 0 takes cookie 0: 1 ≥ 1",
          body:
            "Back in the root frame the loop tries cookie 0: `1 >= 1` is true. Mark it used and recurse with `happy + 1 = 1`.\n\nNotice the order: the comparison is computed first, only then is the cookie taken.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "g (greed)",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "s (cookie sizes)",
              values: [1, 1],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "s[j] >= g[i]",
              left: "1",
              op: "≥",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "cookie 0 can feed child 0",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "i=1 · used=[T, F] · happy=1", state: "active" },
                { name: "assign", args: "i=0 · used=[F, F] · happy=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "used", value: "[T, F]", state: "active" }, { name: "happy", value: "1", state: "active" }] },
          ],
        },
        {
          title: "A complete branch scores 1",
          body:
            "With cookie 0 eaten, children 1 and 2 still cannot be fed, so the branch reaches the base case `i = 3` with `happy = 1`. That is a complete assignment - record it: `best = max(0, 1) = 1`.\n\nThe alternative branch (cookie 1 instead of cookie 0) can satisfy at most one child too.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "record the branch",
              left: "max(0, 1)",
              op: "→",
              right: "best",
              result: "1",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "assign", args: "i=3 · leaf · happy=1", state: "done" },
                { name: "assign", args: "i=2 · used=[T, F]", state: "returning" },
                { name: "assign", args: "i=1 · used=[T, F]", state: "returning" },
                { name: "assign", args: "i=0 · used=[F, F]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "All branches tried → return 1",
          body:
            "The recursion has considered every assignment - each child gets nothing, cookie 0 or cookie 1, at most (m + 1)ⁿ = 3³ = 27 leaves - and kept the best. Return `best = 1`.\n\nCorrect, but the tree explodes: 10 children and 10 cookies means 11¹⁰ branches. The next approaches avoid the branching entirely.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "g (greed)",
              values: [1, 2, 3],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            {
              kind: "array",
              label: "s (cookie sizes)",
              values: [1, 1],
              states: { 0: "found", 1: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "only the child with greed 1 can be satisfied" },
          ],
        },
      ],
    },
    {
      id: "sort-and-scan",
      name: "Sort + smallest cookie",
      tagline: "Sort both lists, then hand each child the smallest unused cookie that fits.",
      time: "O(n·m)",
      space: "O(m)",
      pseudocode: [
        "g.sort(); s.sort()",
        "used = [False] * len(s)",
        "count = 0",
        "for need in g:",
        "    for j in range(len(s)):",
        "        if not used[j] and s[j] >= need:",
        "            used[j] = True",
        "            count += 1",
        "            break",
        "return count",
      ],
      code: `def find_content_children(g, s):
    g.sort()
    s.sort()
    used = [False] * len(s)
    count = 0
    for need in g:
        for j in range(len(s)):
            if not used[j] and s[j] >= need:
                used[j] = True
                count += 1
                break
    return count`,
      steps: [
        {
          title: "Sort children and cookies",
          body:
            "Handle the least greedy child first and always offer the smallest available cookie. Both lists sorted makes the smallest adequate cookie easy to find: it is just the first unused one in the scan.\n\n`used` remembers eaten cookies, `count` counts satisfied children.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "g sorted", values: [1, 2, 3] },
            { kind: "array", label: "s sorted", values: [1, 1] },
            {
              kind: "vars",
              items: [
                { name: "used", value: "[F, F]" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "need = 1: is 1 ≥ 1?",
          body:
            "Take the first child `need = 1` and scan cookies from index 0. Compute the condition before acting on it: `used[0]` is false and `s[0] >= need` is `1 >= 1` - true.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "need", index: 0 }],
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "s[j] >= need",
              left: "1",
              op: "≥",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "smallest cookie fits",
            },
          ],
        },
        {
          title: "Eat cookie 0 → count = 1",
          body:
            "Mark the cookie used and count the child. `break` leaves the inner scan - there is no reason to look at bigger cookies once the child is happy.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "used", value: "[T, F]", state: "active" },
                { name: "count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "need = 2: cookie 0 eaten, 1 ≥ 2 fails",
          body:
            "Next child needs 2. The scan starts at j = 0 again: that cookie is used, so skip it. At j = 1 compute `1 >= 2` - false.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "need", index: 1 }],
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "s[j] >= need",
              left: "1",
              op: "≥",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "no usable cookie for child 2",
            },
          ],
        },
        {
          title: "need = 3: 1 ≥ 3 fails too",
          body:
            "Same story for the greediest child: cookie 0 is used, and `1 >= 3` is false. The scan ends without assigning anything, so `count` does not change.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "need", index: 2 }],
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "s[j] >= need",
              left: "1",
              op: "≥",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "still no usable cookie",
            },
          ],
        },
        {
          title: "Return count = 1",
          body:
            "Every child was processed and `count` ended at 1. The work is O(n·m) after sorting - each child rescans the cookie list from the start, and the `used` array is what keeps it correct.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              states: { 0: "found", 1: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n·m) after sorting" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Sort + two pointers",
      tagline: "Walk both sorted lists once: feed the least greedy child, or throw the cookie away.",
      time: "O(n log n + m log m)",
      space: "O(1)",
      pseudocode: [
        "g.sort(); s.sort()",
        "child = 0",
        "for cookie in range(len(s)):",
        "    if child == len(g): break",
        "    if s[cookie] >= g[child]:",
        "        child += 1",
        "return child",
      ],
      code: `def find_content_children(g, s):
    g.sort()
    s.sort()
    child = 0
    for cookie in range(len(s)):
        if child == len(g):
            break
        if s[cookie] >= g[child]:
            child += 1
    return child`,
      steps: [
        {
          title: "Two sorted lists, two pointers",
          body:
            "Sort both. `child` points at the least greedy child still waiting; `cookie` walks the cookies from smallest to largest.\n\nThe invariant: every child before `child` already got a cookie, so `child` is exactly the number of satisfied children.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              pointers: [{ name: "child", index: 0 }],
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              pointers: [{ name: "cookie", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "child", value: "0" }] },
          ],
        },
        {
          title: "Smallest cookie vs least greedy child: 1 ≥ 1",
          body:
            "Compare the two fronts: `s[0] = 1` with `g[0] = 1`. Compute `1 >= 1` first - true - before deciding anything.\n\nBecause both lists are sorted, these are the smallest remaining cookie and the easiest remaining child.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "child", index: 0 }],
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              states: { 0: "compare" },
              pointers: [{ name: "cookie", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "feed this child",
            },
          ],
        },
        {
          title: "Fed → child = 1",
          body:
            "The cookie is good enough, so both pointers advance: the child is content and the cookie is gone. `child` is now 1 - one satisfied child.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              states: { 0: "found" },
              pointers: [{ name: "child", index: 1 }],
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              states: { 0: "found" },
              pointers: [{ name: "cookie", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "child", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Next cookie vs next child: 1 ≥ 2",
          body:
            "Cookie 1 (size 1) faces child 1 (greed 2). Compute `1 >= 2` - false.\n\nUnlike the previous approach there is no `used` array: the eaten cookie is simply behind the pointer forever.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              states: { 1: "active" },
              pointers: [{ name: "child", index: 1 }],
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "cookie", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "too small for every remaining child",
            },
          ],
        },
        {
          title: "Too small → discard, no count",
          body:
            "Here is the key greedy insight: children are sorted by greed, so if this cookie fails for child 1 it fails for child 2 as well. It can never satisfy anyone - throw it away and move on.\n\nOnly `cookie` advances; `child` stays put. That is why no `used` array is needed.",
          pseudoLine: 3,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why the pointers only move forward",
            text: "Each cookie is examined once and each child is satisfied at most once, so after sorting the whole walk is linear.",
          },
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              states: { 1: "active", 2: "out" },
              pointers: [{ name: "child", index: 1 }],
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              states: { 0: "found", 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "child", value: "1" },
                { name: "cookies left", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return child = 1",
          body:
            "The cookie loop is exhausted, so `child` is final: 1 child was satisfied. Note that `child` never needed a separate counter - it doubles as the answer.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "g sorted",
              values: [1, 2, 3],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            {
              kind: "array",
              label: "s sorted",
              values: [1, 1],
              states: { 0: "found", 1: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n log n + m log m) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
