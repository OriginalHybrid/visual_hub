import type { Lesson } from "../../lib/types";

export const restoreIPAddresses: Lesson = {
  question: 93,
  statement:
    "A valid IP address is exactly four integers 0-255 separated by dots, with no leading zeros. Given a string `s` of digits, return every valid IP address that can be formed by inserting three dots into `s` - without reordering or removing any digit.",
  example: {
    input: 's = "25525511135"',
    output: '["255.255.11.135", "255.255.111.35"]',
    explanation: "The 11 digits split as 3+3+2+3 or 3+3+3+2; every other split has a part over 255 or with the wrong length.",
  },
  tags: ["String", "Backtracking"],
  approaches: [
    {
      id: "three-cuts",
      name: "Try every triple of cuts",
      tagline: "Place the three dots in all C(n-1, 3) gaps and keep the splits whose four parts are all valid.",
      time: "O(n³) splits · O(n) per check",
      space: "O(1) besides the output",
      pseudocode: [
        "def valid(part):",
        "    if not part or len(part) > 3: return False",
        "    if part[0] == '0' and len(part) > 1: return False",
        "    return int(part) <= 255",
        "result = []",
        "for i in 1..n-3:",
        "    for j in i+1..n-2:",
        "        for k in j+1..n-1:",
        "            parts = s[:i], s[i:j], s[j:k], s[k:]",
        "            if all(valid(p) for p in parts):",
        "                result.append('.'.join(parts))",
        "return result",
      ],
      code: `def restore_ip_addresses(s):
    def valid(part):
        if not part or len(part) > 3:
            return False
        if part[0] == "0" and len(part) > 1:
            return False
        return int(part) <= 255
    result = []
    for i in range(1, len(s) - 2):
        for j in range(i + 1, len(s) - 1):
            for k in range(j + 1, len(s)):
                parts = [s[:i], s[i:j], s[j:k], s[k:]]
                if all(valid(p) for p in parts):
                    result.append(".".join(parts))
    return result`,
      steps: [
        {
          title: "Three cuts → four parts",
          body:
            "A dot can go into any gap between two digits, and we need exactly three dots. With 11 digits there are 10 gaps, so `C(10, 3) = 120` splits to test.\n\nThe three loops walk `i < j < k`, and each split produces four non-empty parts: `s[:i]`, `s[i:j]`, `s[j:k]`, `s[k:]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "5", "5", "2", "5", "5", "1", "1", "1", "3", "5"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "11" },
                { name: "dots", value: "3" },
                { name: "candidates", value: "C(10, 3) = 120" },
              ],
            },
          ],
        },
        {
          title: "First split: 2 | 5 | 5 | 25511135",
          body:
            "The smallest cuts are `i = 1, j = 2, k = 3`, giving parts `2`, `5`, `5` and `25511135`.\n\nThe last part has 8 digits - a part may have at most 3 - so this split dies immediately.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["2", "5", "5", "25511135"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out" },
            },
            {
              kind: "calc",
              label: "len(last part)",
              left: "8",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "a part has at most 3 digits → reject",
            },
          ],
        },
        {
          title: "Another cut: 255 | 25 | 511 | 135",
          body:
            "Jump to `i = 3, j = 5, k = 8`. All four parts have 1-3 digits, so length alone no longer rejects it - now the value check matters: `511 > 255`.\n\nOne invalid part is enough to discard the whole split.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["255", "25", "511", "135"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "visited" },
            },
            {
              kind: "calc",
              left: "511",
              op: ">",
              right: "255",
              result: "True",
              verdict: "too-big",
              verdictText: "not a byte value → reject",
            },
          ],
        },
        {
          title: "255 | 255 | 11 | 135 → valid",
          body:
            "With `i = 3, j = 6, k = 8` every part passes: no leading zeros (a part starting with `0` is rejected unless it is exactly `0`) and each value is at most 255 - `135 ≤ 255`.\n\nJoin the parts with dots and append.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["255", "255", "11", "135"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "135",
              op: "≤",
              right: "255",
              result: "True",
              verdict: "match",
              verdictText: "all four parts valid → append",
            },
            { kind: "hash", label: "result", entries: [{ key: "255.255.11.135", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "255 | 255 | 111 | 35 → valid",
          body:
            "The next cut `k = 9` also works: `255 | 255 | 111 | 35`.\n\nEvery part fits, so the second address is appended.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["255", "255", "111", "35"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: "111",
              op: "≤",
              right: "255",
              result: "True",
              verdict: "match",
              verdictText: "all four parts valid → append",
            },
            { kind: "hash", label: "result", entries: [{ key: "255.255.11.135", value: "✓" }, { key: "255.255.111.35", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Return both addresses",
          body:
            "Every remaining split is rejected - a part too long, a value over 255, or a leading zero - so the result holds exactly two strings.\n\nBrute force is honest but wasteful: 120 splits tested for 2 answers.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "result (final)",
              entries: [
                { key: "255.255.11.135", value: "✓" },
                { key: "255.255.111.35", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: '["255.255.11.135", "255.255.111.35"]', sub: "2 of 120 splits survive" },
          ],
        },
      ],
    },
    {
      id: "backtracking",
      name: "Backtracking",
      tagline: "Build the address segment by segment: push a valid part, recurse, pop it, try the next length.",
      time: "O(3⁴ · n)",
      space: "O(4) recursion depth",
      pseudocode: [
        "result = []",
        "def valid(seg):",
        "    return len(seg) <= 3 and no leading zero and int(seg) <= 255",
        "def dfs(start, chosen):",
        "    if len(chosen) == 4:",
        "        if start == len(s):",
        "            result.append('.'.join(chosen))",
        "        return",
        "    for end in start+1 .. min(start+3, len(s)):",
        "        seg = s[start:end]",
        "        if valid(seg):",
        "            chosen.append(seg)",
        "            dfs(end, chosen)",
        "            chosen.pop()",
        "dfs(0, [])",
        "return result",
      ],
      code: `def restore_ip_addresses(s):
    result = []
    def valid(seg):
        return (len(seg) <= 3 and (seg[0] != "0" or len(seg) == 1)
                and int(seg) <= 255)
    def dfs(start, chosen):
        if len(chosen) == 4:
            if start == len(s):
                result.append(".".join(chosen))
            return
        for end in range(start + 1, min(start + 3, len(s)) + 1):
            seg = s[start:end]
            if valid(seg):
                chosen.append(seg)
                dfs(end, chosen)
                chosen.pop()
    dfs(0, [])
    return result`,
      steps: [
        {
          title: "dfs(0, []) - no segments yet",
          body:
            "The recursive view: build the address left to right. `start` is the first digit not used yet and `chosen` holds the segments already picked.\n\nStop when four segments are chosen - then the only remaining question is whether the digits are used up exactly.",
          pseudoLine: 15,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "5", "5", "2", "5", "5", "1", "1", "1", "3", "5"],
            },
            { kind: "array", label: "chosen", values: [] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(0)", args: "chosen = []", state: "active" }],
            },
          ],
        },
        {
          title: "Take '2' (end = 1)",
          body:
            "The loop tries segment lengths 1, 2, 3 from `start`. First candidate: `s[0:1] = '2'`.\n\nCheck it: 1 digit, no leading zero, `2 ≤ 255` → valid. Push it and recurse from index 1.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "5", "5", "2", "5", "5", "1", "1", "1", "3", "5"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "2", op: "≤", right: "255", result: "True", verdict: "match", verdictText: "valid → push and recurse" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: 'chosen = ["2"]', state: "active" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take '5' → dfs(2)",
          body: "At `start = 1` the first candidate `'5'` is valid too, so `chosen = ['2', '5']` and the next call starts at index 2.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "5", "5", "2", "5", "5", "1", "1", "1", "3", "5"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(2)", args: 'chosen = ["2", "5"]', state: "active" },
                { name: "dfs(1)", args: 'chosen = ["2"]', state: "waiting" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take '5' → dfs(3)",
          body: "Again `'5'` passes: three segments chosen, `start = 3`.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "5", "5", "2", "5", "5", "1", "1", "1", "3", "5"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: 'chosen = ["2", "5", "5"]', state: "active" },
                { name: "dfs(2)", args: 'chosen = ["2", "5"]', state: "waiting" },
                { name: "dfs(1)", args: 'chosen = ["2"]', state: "waiting" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Take '255' → four segments",
          body:
            "At `start = 3` the earlier candidates `'2'` and `'25'` already produced four segments that stranded digits - this is the third try. `s[3:6] = '255'` is valid, so it becomes the fourth segment: `chosen = ['2', '5', '5', '255']` at `start = 6`.\n\nNow the base-case check runs.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: ["2", "5", "5", "255"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: 'chosen = ["2", "5", "5", "255"]', state: "active" },
                { name: "dfs(3)", args: 'chosen = ["2", "5", "5"]', state: "waiting" },
                { name: "dfs(2)", args: 'chosen = ["2", "5"]', state: "waiting" },
                { name: "dfs(1)", args: 'chosen = ["2"]', state: "waiting" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Four segments but 5 digits left → drop",
          body:
            "`len(chosen) == 4` is true, but `start == len(s)` compares `6 == 11` → false. Five digits are still unused, so nothing is recorded and the call returns.\n\nThis is the cost of not looking ahead: the branch was built one segment at a time just to be thrown away.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "6", op: "=", right: "11", result: "False", verdict: "too-small", verdictText: "5 digits left over → no record" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: "4 segments · returning", state: "returning" },
                { name: "dfs(3)", args: 'chosen = ["2", "5", "5"]', state: "active" },
              ],
            },
          ],
        },
        {
          title: "255 | 255 | 1 | 1 dead-ends too",
          body:
            "The pops unwind and other branches run: `chosen = ['255', '255', '1', '1']` reaches four segments at `start = 8` - three digits still unused, another dead end.\n\nEvery one of these branches is fully built before it dies.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "8", op: "=", right: "11", result: "False", verdict: "too-small", verdictText: "3 digits left over → no record" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(8)", args: 'chosen = ["255", "255", "1", "1"]', state: "returning" },
                { name: "dfs(7)", args: 'chosen = ["255", "255", "1"]', state: "active" },
                { name: "dfs(6)", args: 'chosen = ["255", "255"]', state: "waiting" },
                { name: "dfs(3)", args: 'chosen = ["255"]', state: "waiting" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "255 | 255 | 11 | 135 → record",
          body:
            "After the `'1'` subtree, the call at `start = 6` picks `'11'` → `start = 8`, then `'135'` → `start = 11`.\n\nFour segments and `11 == 11` - append `255.255.11.135`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: ["255", "255", "11", "135"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            { kind: "calc", left: "135", op: "≤", right: "255", result: "True", verdict: "match", verdictText: "valid part · start = 11 = len(s)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(11)", args: "4 segments · appending", state: "returning" },
                { name: "dfs(8)", args: 'chosen = ["255", "255", "11"]', state: "active" },
                { name: "dfs(6)", args: 'chosen = ["255", "255"]', state: "waiting" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "255.255.11.135", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "255 | 255 | 111 | 35 → record",
          body:
            "The last branch from `start = 6` is `'111'` → `start = 9`, then `'35'` → `start = 11` - the second address is recorded.\n\nAfter that every frame unwinds.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: ["255", "255", "111", "35"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            { kind: "calc", left: "35", op: "≤", right: "255", result: "True", verdict: "match", verdictText: "valid part · start = 11 = len(s)" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(11)", args: "4 segments · appending", state: "returning" },
                { name: "dfs(9)", args: 'chosen = ["255", "255", "111"]', state: "active" },
                { name: "dfs(6)", args: 'chosen = ["255", "255"]', state: "waiting" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "255.255.11.135", value: "✓" }, { key: "255.255.111.35", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Return both",
          body:
            "The recursion explored every combination of up to four valid segments and kept the two that consume exactly 11 digits.\n\nOnly 2 leaves were useful - the next approach prunes hopeless branches before descending.",
          pseudoLine: 16,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: '["255.255.11.135", "255.255.111.35"]', sub: "every valid split explored" },
          ],
        },
      ],
    },
    {
      id: "pruned-backtracking",
      name: "Pruned backtracking",
      tagline: "Before descending, check that the digits left can still fill the parts left: parts ≤ remaining ≤ 3 × parts.",
      time: "O(3⁴)",
      space: "O(4) recursion depth",
      pseudocode: [
        "result = []",
        "def valid(seg):",
        "    return len(seg) <= 3 and no leading zero and int(seg) <= 255",
        "def dfs(start, chosen):",
        "    remaining = len(s) - start",
        "    parts_left = 4 - len(chosen)",
        "    if remaining > parts_left * 3 or remaining < parts_left:",
        "        return",
        "    if parts_left == 0:",
        "        result.append('.'.join(chosen))",
        "        return",
        "    for end in start+1 .. min(start+3, len(s)):",
        "        seg = s[start:end]",
        "        if valid(seg):",
        "            chosen.append(seg)",
        "            dfs(end, chosen)",
        "            chosen.pop()",
        "dfs(0, [])",
        "return result",
      ],
      code: `def restore_ip_addresses(s):
    result = []
    def valid(seg):
        return (len(seg) <= 3 and (seg[0] != "0" or len(seg) == 1)
                and int(seg) <= 255)
    def dfs(start, chosen):
        remaining, parts_left = len(s) - start, 4 - len(chosen)
        if remaining > parts_left * 3 or remaining < parts_left:
            return
        if parts_left == 0:
            result.append(".".join(chosen))
            return
        for end in range(start + 1, min(start + 3, len(s)) + 1):
            seg = s[start:end]
            if valid(seg):
                chosen.append(seg)
                dfs(end, chosen)
                chosen.pop()
    dfs(0, [])
    return result`,
      steps: [
        {
          title: "Root: 11 digits for 4 parts",
          body:
            "Before choosing anything, check the budget. `remaining = len(s) - start = 11` digits must be shared by `parts_left = 4 - len(chosen) = 4` parts, and each part has 1-3 digits.\n\nSo the feasible range is `[4, 12]` - 11 fits, keep going.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "5", "5", "2", "5", "5", "1", "1", "1", "3", "5"],
            },
            {
              kind: "calc",
              label: "parts ≤ remaining ≤ 3 × parts",
              left: "11",
              op: "in",
              right: "[4, 12]",
              result: "yes",
              verdict: "match",
              verdictText: "4 parts can cover 4-12 digits",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "dfs(0)", args: "chosen = [] · remaining 11 · parts 4", state: "active" }] },
          ],
        },
        {
          title: "Try '2': 10 digits for 3 parts → prune",
          body:
            "After `'2'`, the child call has `remaining = 10` and `parts_left = 3`. Three parts hold at most `3 × 3 = 9` digits - 10 cannot fit.\n\nReturn immediately: no segment is pushed, no deeper frame is opened. The unpruned version would happily build this whole subtree.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "5", "5", "2", "5", "5", "1", "1", "1", "3", "5"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "muted" },
            },
            {
              kind: "calc",
              label: "remaining > parts_left × 3",
              left: "10",
              op: ">",
              right: "9",
              result: "True",
              verdict: "too-big",
              verdictText: "cannot fit → prune",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(1)", args: 'chosen = ["2"] · returning', state: "returning" },
                { name: "dfs(0)", args: "chosen = []", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Try '255': 8 digits for 3 parts → OK",
          body:
            "`'25'` passes the same bound exactly (`9 ≤ 9`) but its only completions contain `525 > 255`, so it dies later. Next candidate: `'255'`.\n\nChild call: `remaining = 8`, `parts_left = 3` → `[3, 9]` contains 8. Descend with `chosen = ['255']`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["2", "5", "5", "2", "5", "5", "1", "1", "1", "3", "5"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
            },
            {
              kind: "calc",
              left: "8",
              op: "in",
              right: "[3, 9]",
              result: "yes",
              verdict: "match",
              verdictText: "3 parts can cover 8 digits",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(3)", args: 'chosen = ["255"] · remaining 8 · parts 3', state: "active" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At start 3: '2' → 7 digits for 2 parts → prune",
          body:
            "Inside `dfs(3)`, the first candidate is `'2'`: `remaining = 7`, `parts_left = 2`, and two parts hold at most 6 digits.\n\nPruned on arrival - the branch never gets a second segment.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "7", op: ">", right: "6", result: "True", verdict: "too-big", verdictText: "cannot fit → prune" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(4)", args: 'chosen = ["255", "2"] · returning', state: "returning" },
                { name: "dfs(3)", args: 'chosen = ["255"]', state: "active" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At start 3: '255' → 5 digits for 2 parts → OK",
          body:
            "`'255'` is valid and the child budget is `remaining = 5`, `parts_left = 2` → `[2, 6]` contains 5.\n\nDescend with `255 | 255`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "5", op: "in", right: "[2, 6]", result: "yes", verdict: "match", verdictText: "2 parts can cover 5 digits" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(6)", args: 'chosen = ["255", "255"] · remaining 5 · parts 2', state: "active" },
                { name: "dfs(3)", args: 'chosen = ["255"]', state: "waiting" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At start 6: '1' → 4 digits for 1 part → prune",
          body:
            "`'1'` is a valid segment, but then only one part is left for 4 digits - at most 3 fit.\n\nAnother whole subtree skipped with one comparison.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdict: "too-big", verdictText: "cannot fit → prune" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(7)", args: 'chosen = ["255", "255", "1"] · returning', state: "returning" },
                { name: "dfs(6)", args: 'chosen = ["255", "255"]', state: "active" },
              ],
            },
          ],
        },
        {
          title: "At start 6: '11' → 3 digits for 1 part → OK",
          body: "`'11'` leaves `remaining = 3`, `parts_left = 1` → exactly enough. Descend to `start = 8`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: "in", right: "[1, 3]", result: "yes", verdict: "match", verdictText: "exactly enough digits" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(8)", args: 'chosen = ["255", "255", "11"] · remaining 3 · parts 1', state: "active" },
                { name: "dfs(6)", args: 'chosen = ["255", "255"]', state: "waiting" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "135 is valid → record 255.255.11.135",
          body:
            "At `start = 8` the candidates are `'1'`, `'13'`, `'135'`; the first two leave 0 parts for 2 and 1 digits, both pruned. `'135'` is valid and leaves `remaining = 0`, `parts_left = 0`.\n\nZero digits, zero parts → the address is complete: append it.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: ["255", "255", "11", "135"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            { kind: "calc", left: "135", op: "≤", right: "255", result: "True", verdict: "match", verdictText: "valid part · 0 digits and 0 parts left" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(11)", args: "remaining 0 · parts 0 · appending", state: "returning" },
                { name: "dfs(8)", args: 'chosen = ["255", "255", "11"]', state: "active" },
                { name: "dfs(6)", args: 'chosen = ["255", "255"]', state: "waiting" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "255.255.11.135", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "111 | 35 → record the second",
          body:
            "Back at `start = 6`, the last candidate `'111'` → `start = 9` with 2 digits and 1 part left (feasible), then `'35'` → `start = 11`.\n\nSecond address recorded: `255.255.111.35`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chosen",
              values: ["255", "255", "111", "35"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
            },
            { kind: "calc", left: "35", op: "≤", right: "255", result: "True", verdict: "match", verdictText: "valid part · 0 digits and 0 parts left" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(11)", args: "remaining 0 · parts 0 · appending", state: "returning" },
                { name: "dfs(9)", args: 'chosen = ["255", "255", "111"]', state: "active" },
                { name: "dfs(6)", args: 'chosen = ["255", "255"]', state: "waiting" },
                { name: "dfs(0)", args: "chosen = []", state: "waiting" },
              ],
            },
            { kind: "hash", label: "result", entries: [{ key: "255.255.11.135", value: "✓" }, { key: "255.255.111.35", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "Return both addresses",
          body:
            "Same two answers as before, but every dead branch was cut at the top of its call before descending. The bound `parts_left ≤ remaining ≤ 3 × parts_left` is what makes the difference.\n\nEach part has at most 3 lengths, so the search stays within 3⁴ = 81 segment choices.",
          pseudoLine: 19,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "result (final)",
              entries: [
                { key: "255.255.11.135", value: "✓" },
                { key: "255.255.111.35", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: '["255.255.11.135", "255.255.111.35"]', sub: "hopeless branches pruned before descending" },
          ],
        },
      ],
    },
  ],
};
