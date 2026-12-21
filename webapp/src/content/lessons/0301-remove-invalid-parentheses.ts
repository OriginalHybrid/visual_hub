import type { Lesson } from "../../lib/types";

export const removeInvalidParentheses: Lesson = {
  question: 301,
  statement:
    "Given a string `s` that contains parentheses and letters, remove the minimum number of invalid parentheses to make it valid, and return all possible results. A string is valid when every `)` closes an earlier `(` and the balance never goes negative.",
  example: {
    input: 's = "()())()"',
    output: '["(())()","()()()"]',
    explanation: 'Both answers drop exactly one `)`: removing index 1 gives "(())()", removing index 3 or 4 gives "()()()".',
  },
  tags: ["String", "Backtracking", "Breadth-First Search"],
  approaches: [
    {
      id: "all-removal-sets",
      name: "Every removal set, fewest first",
      tagline: "Try all subsets of removals level by level and stop at the first level that yields valid strings.",
      time: "O(2ⁿ · n)",
      space: "O(2ⁿ) results in the worst case",
      pseudocode: [
        "for removed = 0, 1, ..., n:",
        "    found = set()",
        "    for every drop of `removed` indices:",
        "        t = s without the dropped characters",
        "        if is_valid(t): found.add(t)   # balance never negative, ends at 0",
        "    if found: return list(found)",
        'return [""]',
      ],
      code: `from itertools import combinations

def remove_invalid_parentheses(s):
    def is_valid(t):
        balance = 0
        for ch in t:
            balance += 1 if ch == "(" else -1 if ch == ")" else 0
            if balance < 0:
                return False
        return balance == 0

    for removed in range(len(s) + 1):
        found = set()
        for drop in combinations(range(len(s)), removed):
            t = "".join(c for i, c in enumerate(s) if i not in drop)
            if is_valid(t):
                found.add(t)
        if found:
            return list(found)
    return [""]`,
      steps: [
        {
          title: "Fewest removals first: 0",
          body:
            "The most literal strategy: try every set of removals, starting with removing nothing, then one character, then two... The first group that contains a valid string is the minimum.\n\nAt `removed = 0` there is exactly one candidate: the original string.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", "(", ")", ")", "(", ")"] },
            { kind: "vars", items: [{ name: "removed", value: "0" }, { name: "candidates", value: "C(7,0) = 1" }] },
          ],
        },
        {
          title: "()())() hits balance −1",
          body:
            "Walk the candidate with a balance: +1 for `(`, −1 for `)`. After four characters it is back at 0, and the fifth character is another `)`: `0 − 1 = −1`.\n\nA negative balance means a closer with no opener before it - invalid no matter what follows.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")", "(", ")", ")", "(", ")"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              caption: "balance after each char: 1, 0, 1, 0, −1",
            },
            { kind: "calc", label: "balance at index 4", left: "0", op: "−", right: "1", result: "−1", verdictText: "balance < 0 → invalid" },
            { kind: "hash", label: "found", entries: [], emptyHint: "nothing valid yet" },
          ],
        },
        {
          title: "Nothing valid → try 1 removal",
          body:
            "`found` is empty at level 0, so `removed` becomes 1. There are `C(7, 1) = 7` ways to drop a single character - one per index.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", "(", ")", ")", "(", ")"] },
            { kind: "vars", items: [{ name: "removed", value: "1", state: "active" }, { name: "candidates", value: "C(7,1) = 7" }] },
          ],
        },
        {
          title: "Drop index 0 → )())() invalid",
          body:
            "Removing the first `(` leaves a string that starts with `)`: the balance is `0 − 1 = −1` immediately. Rejected.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")", "(", ")", ")", "(", ")"],
              states: { 0: "out" },
              caption: "dropping index 0",
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: [")", "(", ")", ")", "(", ")"],
              states: { 0: "compare" },
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1", verdictText: "starts with a closer" },
          ],
        },
        {
          title: "Drop index 1 → (())() is valid",
          body:
            "Removing `s[1] = ')'` leaves `(())()`. Balance: 1, 2, 1, 0, 1, 0 - never negative and ends at 0.\n\nSo `found` gets its first entry.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")", "(", ")", ")", "(", ")"],
              states: { 1: "out" },
              caption: "dropping index 1",
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["(", "(", ")", ")", "(", ")"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", label: "final balance", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "ends at 0 → valid" },
            { kind: "hash", label: "found", entries: [{ key: "(())()", value: "valid", state: "found" }] },
          ],
        },
        {
          title: "Drop index 3 → ()()() is valid",
          body:
            "Another valid candidate: dropping index 3 gives `()()()`. Dropping index 4 gives the exact same string - `found` is a set, so the duplicate collapses into one entry.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")", "(", ")", ")", "(", ")"],
              states: { 3: "out", 4: "muted" },
              caption: "dropping index 3 (index 4 gives the same string)",
            },
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["(", ")", "(", ")", "(", ")"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", label: "final balance", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "ends at 0 → valid" },
            {
              kind: "hash",
              label: "found",
              entries: [
                { key: "(())()", value: "valid", state: "found" },
                { key: "()()()", value: "valid", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the first non-empty level",
          body:
            "Level 1 finally produced valid strings, so no level 2 is ever tried: return `list(found)`.\n\nCorrectness is easy - we try everything - but the cost is not: in the worst case we enumerate 2ⁿ subsets.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            { kind: "answer", label: "return", value: '["(())()","()()()"]', sub: "the minimum number of removals was 1" },
          ],
        },
      ],
    },
    {
      id: "bfs-levels",
      name: "BFS over removal levels",
      tagline: "Expand one removal at a time; the first level that contains a valid string is the answer set.",
      time: "O(2ⁿ) worst case",
      space: "O(2ⁿ) visited strings",
      pseudocode: [
        "is_valid(t): balance stays ≥ 0 and ends at 0",
        "level, seen = {s}, {s}",
        "while level:",
        "    valid = [t for t in level if is_valid(t)]",
        "    if valid: return valid",
        "    next = set()",
        "    for t in level, for i in range(len(t)):",
        "        u = t[:i] + t[i + 1:]",
        "        if u not in seen: seen.add(u); next.add(u)",
        "    level = next",
        'return [""]',
      ],
      code: `def remove_invalid_parentheses(s):
    def is_valid(t):
        balance = 0
        for ch in t:
            balance += 1 if ch == "(" else -1 if ch == ")" else 0
            if balance < 0:
                return False
        return balance == 0

    level, seen = {s}, {s}
    while level:
        valid = {t for t in level if is_valid(t)}
        if valid:
            return list(valid)
        level = {t[:i] + t[i + 1:] for t in level for i in range(len(t))} - seen
        seen |= level
    return [""]`,
      steps: [
        {
          title: "Level 0: the original string",
          body:
            "BFS over removals: level 0 holds only `s`, and each next level is built by removing one more character from every string of the previous level.\n\n`seen` prevents generating the same string twice.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", "(", ")", ")", "(", ")"] },
            { kind: "vars", items: [{ name: "level", value: '{ "()())()" }' }, { name: "seen", value: "1 string" }] },
          ],
        },
        {
          title: "()())() is invalid → expand",
          body:
            "Validity check: balance goes 1, 0, 1, 0, then `0 − 1 = −1` at index 4. Invalid - and it is the only string at level 0, so there is no answer yet.\n\nGenerate the next level by dropping one character from each string.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")", "(", ")", ")", "(", ")"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1", verdictText: "negative → invalid" },
            { kind: "vars", items: [{ name: "valid at level 0", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "7 removals → 6 unique strings",
          body:
            "Dropping one of the 7 characters gives 7 strings - but dropping index 3 or index 4 (both `)`) yields the same `()()()`, so the set keeps 6.\n\n`level = { ... } - seen`, then every new string joins `seen`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", "(", ")", ")", "(", ")"], states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "active", 6: "active" } },
            {
              kind: "hash",
              label: "level 1 (unique)",
              entries: [
                { key: ")())()", value: "?", state: "muted" },
                { key: "(())()", value: "?", state: "muted" },
                { key: "()))()", value: "?", state: "muted" },
                { key: "()()()", value: "?", state: "muted" },
                { key: "()()))", value: "?", state: "muted" },
                { key: "()())(", value: "?", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "level size", value: "6" }, { name: "seen", value: "7 strings" }] },
          ],
        },
        {
          title: ")())() starts with ) → invalid",
          body: "The first candidate begins with a closer: `0 − 1 = −1`. Rejected before the rest of the string even matters.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: [")", "(", ")", ")", "(", ")"],
              states: { 0: "compare" },
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1", verdictText: "invalid" },
          ],
        },
        {
          title: "(())() is balanced → valid",
          body:
            "Balance: 1, 2, 1, 0, 1, 0. Never negative, ends at 0 - valid! It joins the `valid` set.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "candidate",
              chars: true,
              values: ["(", "(", ")", ")", "(", ")"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", label: "final balance", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "valid" },
            {
              kind: "hash",
              label: "valid",
              entries: [{ key: "(())()", value: "✓", state: "found" }],
            },
          ],
        },
        {
          title: "()()() is valid too → stop",
          body:
            "Balance 1, 0, 1, 0, 1, 0 - valid as well. `valid` is now non-empty, so BFS stops at this level and returns both strings.\n\nBecause deeper levels only remove more characters, the first level with any valid string is guaranteed to be minimal.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "valid",
              entries: [
                { key: "(())()", value: "✓", state: "found" },
                { key: "()()()", value: "✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '["(())()","()()()"]', sub: "first non-empty level · 1 removal" },
          ],
        },
      ],
    },
    {
      id: "count-and-dfs",
      name: "Count removals, then DFS",
      tagline: "One scan tells exactly how many ( and ) must go; backtrack only over those removals, skipping duplicates.",
      time: "O(2ⁿ) worst case, much less in practice",
      space: "O(n) recursion depth",
      pseudocode: [
        "left, right = 0, 0                  # must-remove counts",
        "for ch in s:",
        '    if ch == "(": left += 1',
        '    elif ch == ")" and left: left -= 1',
        '    elif ch == ")": right += 1',
        "ans, drop = set(), set()",
        "dfs(start, left, right):",
        "    if left == 0 and right == 0:",
        "        t = s without the dropped indices",
        "        if t is balanced: ans.add(t)",
        "        return",
        "    for i from start to n - 1:",
        "        if i > start and s[i] == s[i - 1]: continue",
        '        if (s[i] == "(" and left) or (s[i] == ")" and right):',
        "            drop.add(i)",
        "            dfs(i + 1, one bracket count smaller)",
        "            drop.remove(i)",
        "dfs(0, left, right)",
        "return list(ans)",
      ],
      code: `def remove_invalid_parentheses(s):
    left, right = 0, 0                  # brackets that must be removed
    for ch in s:
        if ch == "(":
            left += 1
        elif ch == ")":
            left, right = (left - 1, right) if left else (left, right + 1)

    ans, drop = set(), set()
    def dfs(start, left, right):
        if left == right == 0:
            t = "".join(c for i, c in enumerate(s) if i not in drop)
            depth = 0
            for c in t:
                depth += 1 if c == "(" else -1 if c == ")" else 0
                if depth < 0:
                    return
            if depth == 0:
                ans.add(t)
            return
        for i in range(start, len(s)):
            if i > start and s[i] == s[i - 1]:
                continue               # removing an equal neighbour repeats
            if (s[i] == "(" and left) or (s[i] == ")" and right):
                drop.add(i)
                dfs(i + 1, left - (s[i] == "("), right - (s[i] == ")"))
                drop.remove(i)

    dfs(0, left, right)
    return list(ans)`,
      steps: [
        {
          title: "Pair brackets to count the minimum",
          body:
            "Instead of guessing how many removals are needed, count them in one scan: an unmatched `(` raises `left`, a `)` with no open `(` raises `right`.\n\nThat pair of numbers is exactly the minimum - the brute force took several levels to discover the same thing.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["(", ")", "(", ")", ")", "(", ")"], pointers: [{ name: "ch", index: 0 }] },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "right", value: "0" }] },
          ],
        },
        {
          title: "Index 4: ) with no open ( → right = 1",
          body:
            "At index 4 the character is `)` but `left = 0`: every earlier `(` is already paired. The pairing balance would go `0 − 1 = −1`, so this closer can never be matched.\n\nSo it is counted in `right`: one `)` must be removed.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")", "(", ")", ")", "(", ")"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1", verdictText: "no ( left → right += 1" },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "right", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Counts: left = 0, right = 1 → start DFS",
          body:
            "The scan ends with `left = 0` (all opens paired) and `right = 1` (one extra close). So `dfs(0, 0, 1)` will remove exactly one `)` somewhere and nothing else.\n\n`drop` records which indices are currently removed.",
          pseudoLine: 18,
          codeLine: 29,
          visual: [
            { kind: "vars", items: [{ name: "left", value: "0", state: "found" }, { name: "right", value: "1", state: "found" }, { name: "drop", value: "{}" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0, 0, 1)", args: "start=0 · left=0 · right=1", state: "active" }] },
          ],
        },
        {
          title: "i = 1 is a ) → remove it and recurse",
          body:
            "Index 0 is `(` but `left = 0`, so it cannot be removed. Index 1 is `)` and `right = 1` - remove it: `drop = {1}`, then `dfs(2, 0, 0)`.\n\nWith both counts at 0 the child call will build and check a candidate immediately.",
          pseudoLine: 16,
          codeLine: 26,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")", "(", ")", ")", "(", ")"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2, 0, 0)", args: "counts satisfied", state: "active" },
                { name: "dfs(0, 0, 1)", args: "drop = {1}", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Candidate (())() is balanced → add",
          body:
            "Both counts are 0, so build `t` = `s` without index 1 = `(())()`. Validate: depth 1, 2, 1, 0, 1, 0 - never negative, ends at 0.\n\nAdd it to `ans`.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["(", "(", ")", ")", "(", ")"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "calc", label: "depth at the end", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "balanced → keep" },
            { kind: "hash", label: "ans", entries: [{ key: "(())()", value: "✓", state: "found" }] },
          ],
        },
        {
          title: "Backtrack: i = 3 → ()()() is added",
          body:
            "The child returns; `drop` becomes `{}` again. The loop continues: index 2 is `(` with `left = 0` → skip. Index 3 is `)` and `right = 1` → remove it, `dfs(4, 0, 0)`.\n\nThe candidate `()()()` is balanced too, so it joins `ans`.",
          pseudoLine: 16,
          codeLine: 26,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")", "(", ")", ")", "(", ")"],
              states: { 1: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4, 0, 0)", args: "counts satisfied", state: "active" },
                { name: "dfs(0, 0, 1)", args: "drop = {3}", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "ans",
              entries: [
                { key: "(())()", value: "✓", state: "found" },
                { key: "()()()", value: "✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 4 skipped: same ) as i = 3",
          body:
            "Back in `dfs(0, 0, 1)`, index 4 is another `)`. Removing it would produce exactly the string we already built by removing index 3 - `i > start and s[4] == s[3]`, so the loop skips it.\n\nThis duplicate rule is what keeps the search from exploding on runs like `))))`.",
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", ")", "(", ")", ")", "(", ")"],
              states: { 3: "visited", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "s[i − 1]", value: '")"', state: "muted" }, { name: "s[i]", value: '")"', state: "muted" }, { name: "action", value: "skip" }] },
          ],
        },
        {
          title: "i = 6: ()())( is rejected",
          body:
            "Index 6 is `)` and `right = 1` → remove it, `dfs(7, 0, 0)`. The candidate is `()())(\"`.\n\nValidation: the fifth character is `)`: `0 − 1 = −1` → depth goes negative and the candidate is thrown away. No third answer.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["(", ")", "(", ")", ")", "("],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare", 5: "muted" },
            },
            { kind: "calc", left: "0", op: "−", right: "1", result: "−1", verdictText: "depth < 0 → reject" },
          ],
        },
        {
          title: "Return both",
          body:
            "The search is exhausted: `ans = {\"(())()\", \"()()()\"}`.\n\nOne counting scan plus a pruned backtrack - the same answers as the BFS, without ever materializing whole levels.",
          pseudoLine: 19,
          codeLine: 30,
          visual: [{ kind: "answer", label: "return", value: '["(())()","()()()"]', sub: "minimum removals = 1" }],
        },
      ],
    },
  ],
};
