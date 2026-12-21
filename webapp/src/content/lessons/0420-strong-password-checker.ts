import type { Lesson } from "../../lib/types";

export const strongPasswordChecker: Lesson = {
  question: 420,
  statement:
    "A password is strong when it is 6-20 characters long, contains at least one lowercase letter, one uppercase letter and one digit, and has no character repeated three times in a row. In one step you may insert, delete or replace a character. Return the minimum number of steps to make the password strong.",
  example: {
    input: 'password = "a"',
    output: "5",
    explanation: "It is missing 2 categories and is 5 characters too short - 5 inserts can fix both at once.",
  },
  tags: ["String", "Greedy", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "greedy-repair",
      name: "Greedy repair",
      tagline: "Count what is missing, then delete the smartest character until length fits, and replace what is left.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "missing = 3 - (# lowercase, # uppercase, # digit present)",
        "if len(s) < 6:",
        "    return max(missing, 6 - len(s))",
        "runs = lengths of maximal equal-character blocks",
        "deletes = max(0, len(s) - 20)",
        "while deletes > 0:",
        "    pick the run where deleting helps most",
        "    shrink it by 1; deletes -= 1",
        "reps = sum(run // 3 for run in runs)",
        "return max(0, len(s) - 20) + max(missing, reps)",
      ],
      code: `def strong_password_checker(s):
    missing = 3 - (any(c.islower() for c in s)
                   + any(c.isupper() for c in s)
                   + any(c.isdigit() for c in s))
    if len(s) < 6:
        return max(missing, 6 - len(s))
    runs, i = [], 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        runs.append(j - i)
        i = j
    deletes = max(0, len(s) - 20)
    while deletes:
        k = max((r for r in range(len(runs)) if runs[r]),
                key=lambda r: (runs[r] % 3 == 0, runs[r] % 3 == 1, runs[r]))
        runs[k] -= 1
        deletes -= 1
    reps = sum(run // 3 for run in runs)
    return max(0, len(s) - 20) + max(missing, reps)`,
      steps: [
        {
          title: "Tick the three categories",
          body:
            "Trace `aaaaabbbb111CDccccccccc` (23 characters) and mark which categories appear: lowercase (a, b, c), uppercase (C, D), digit (1).\n\nAll three are present, so `missing = 3 - 3 = 0`. Each category costs nothing extra later.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "a", "a", "b", "b", "b", "b", "1", "1", "1", "C", "D", "c", "c", "c", "c", "c", "c", "c", "c", "c"],
              states: { 0: "visited", 9: "visited", 12: "visited" },
            },
            {
              kind: "hash",
              label: "categories",
              entries: [
                { key: "lowercase", value: "a, b, c ✓", state: "found" },
                { key: "uppercase", value: "C, D ✓", state: "found" },
                { key: "digit", value: "1 ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "missing", value: "3 - 3 = 0", state: "found" }] },
          ],
        },
        {
          title: "Runs: 5, 4, 3, 2, 9",
          body:
            "Walk left to right and group equal neighbours into runs: `aaaaa` (5), `bbbb` (4), `111` (3), `CD` (2), `ccccccccc` (9).\n\nA run of length L needs L // 3 replacements to break every triple - a run of 2 needs none. The run lengths are kept in `runs`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "a", "a", "b", "b", "b", "b", "1", "1", "1", "C", "D", "c", "c", "c", "c", "c", "c", "c", "c", "c"],
              states: { 0: "active", 5: "active", 9: "active", 12: "active", 14: "active" },
              caption: "one highlighted cell per run",
            },
            {
              kind: "hash",
              label: "runs",
              entries: [
                { key: "aaaaa", value: "5" },
                { key: "bbbb", value: "4" },
                { key: "111", value: "3" },
                { key: "CD", value: "2" },
                { key: "ccccccccc", value: "9" },
              ],
            },
          ],
        },
        {
          title: "23 characters → 3 deletes",
          body:
            "The length limit is 20, so `deletes = 23 - 20 = 3` characters must go.\n\nDeletes are not just length fixes: removing a character from a run also shortens it, which can remove replacements later. That is what the greedy loop exploits.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "characters to remove", left: "23", op: "−", right: "20", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "len(s)", value: "23" },
                { name: "deletes", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Delete 1: the 9-run loses a whole triple",
          body:
            "A run's replacement count drops by one when a delete leaves its length at a multiple of 3 - i.e. when its remainder is 0. Runs with remainder 0 are 3 and 9, and the longer one wins: 9 → 8.\n\n`9 // 3 = 3` but `8 // 3 = 2`: one delete saved one replacement.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "a", "a", "b", "b", "b", "b", "1", "1", "1", "C", "D", "c", "c", "c", "c", "c", "c", "c", "c", "c"],
              states: { 14: "active", 22: "out" },
              pointers: [{ name: "delete", index: 22, tone: "muted" }],
            },
            {
              kind: "hash",
              label: "runs after 1 delete",
              entries: [
                { key: "aaaaa", value: "5" },
                { key: "bbbb", value: "4" },
                { key: "111", value: "3" },
                { key: "CD", value: "2" },
                { key: "ccccccccc", value: "9 → 8 (reps 3 → 2)", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "deletes left", value: "2" },
                { name: "replacements", value: "6 → 5" },
              ],
            },
          ],
        },
        {
          title: "Delete 2: now the 3-run",
          body:
            "The 8-run has remainder 2, so it needs 3 deletes before another saving. The only remainder-0 run left is 3 → delete it to 2.\n\n`3 // 3 = 1` becomes `2 // 3 = 0`: another replacement saved.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "a", "a", "b", "b", "b", "b", "1", "1", "1", "C", "D", "c", "c", "c", "c", "c", "c", "c", "c", "c"],
              states: { 14: "visited", 22: "out", 11: "out" },
              pointers: [{ name: "delete", index: 11, tone: "muted" }],
            },
            {
              kind: "hash",
              label: "runs after 2 deletes",
              entries: [
                { key: "aaaaa", value: "5" },
                { key: "bbbb", value: "4" },
                { key: "111", value: "3 → 2 (reps 1 → 0)", state: "found" },
                { key: "CD", value: "2" },
                { key: "ccccccccc", value: "8" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "deletes left", value: "1" },
                { name: "replacements", value: "5 → 4" },
              ],
            },
          ],
        },
        {
          title: "Delete 3: set up the cheapest future save",
          body:
            "No remainder-0 run is left. Next cheapest is remainder 1: after one delete such a run becomes a multiple of 3, ready to save on the next delete. The 4-run is the only one → 4 → 3.\n\n`4 // 3 = 1` and `3 // 3 = 1`, so nothing is saved yet - but with more deletes it would be.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "a", "a", "b", "b", "b", "b", "1", "1", "1", "C", "D", "c", "c", "c", "c", "c", "c", "c", "c", "c"],
              states: { 11: "out", 22: "out", 8: "out" },
              pointers: [{ name: "delete", index: 8, tone: "muted" }],
            },
            {
              kind: "hash",
              label: "runs after 3 deletes",
              entries: [
                { key: "aaaaa", value: "5" },
                { key: "bbbb", value: "4 → 3 (reps 1 → 1)", state: "active" },
                { key: "111", value: "2" },
                { key: "CD", value: "2" },
                { key: "ccccccccc", value: "8" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "deletes left", value: "0" },
                { name: "replacements", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Count replacements: 1 + 1 + 0 + 0 + 2",
          body:
            "After the deletes the runs are 5, 3, 2, 2, 8. Each contributes `L // 3` replacements: 1, 1, 0, 0, 2.\n\n`reps = 4`. These replacements also insert the missing categories when needed - one replacement can fix a triple and a category at the same time.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "final runs → replacements",
              entries: [
                { key: "5 (aaaaa)", value: "1" },
                { key: "3 (bbbb)", value: "1" },
                { key: "2 (111)", value: "0" },
                { key: "2 (CD)", value: "0" },
                { key: "8 (cccccccc)", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "reps", value: "4", state: "active" }] },
          ],
        },
        {
          title: "3 deletes + 4 replacements = 7",
          body:
            "The answer is `deletes + max(missing, reps) = 3 + max(0, 4) = 7`.\n\nThe max matters because one replacement can serve both a broken triple and a missing category - the two needs overlap, so we take the larger one.",
          pseudoLine: 10,
          codeLine: 21,
          visual: [
            { kind: "calc", label: "total steps", left: "3", op: "+", right: "4", result: "7", verdict: "match", verdictText: "3 deletes + 4 replacements" },
            { kind: "answer", label: "return", value: "7", sub: "3 deletes + 4 replacements" },
          ],
        },
      ],
    },
    {
      id: "case-analysis",
      name: "Case analysis",
      tagline: "Split by length - short, fitting, too long - and use the run remainders to spend deletes optimally.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "missing = 3 - (# lowercase, # uppercase, # digit present)",
        "for each run of length L:",
        "    reps += L // 3",
        "    bucket L % 3 into one / two / three",
        "if len(s) < 6:   return max(missing, 6 - len(s))",
        "if len(s) <= 20: return max(missing, reps)",
        "d = len(s) - 20",
        "spend 1 delete on `one` runs - each saves 1 replace",
        "spend 2 deletes on `two` runs - each saves 1 replace",
        "spend 3 deletes on `three` runs - each saves 1 replace",
        "leftover deletes still save 1 replace per 3",
        "return d + max(missing, reps)",
      ],
      code: `import re

def strong_password_checker(s):
    missing = 3 - (any(c.islower() for c in s)
                   + any(c.isupper() for c in s)
                   + any(c.isdigit() for c in s))
    one = two = three = reps = 0
    for m in re.finditer(r'(.)\\1*', s):
        n = len(m.group())
        reps += n // 3
        if n >= 3 and n % 3 == 0: one += 1
        if n >= 3 and n % 3 == 1: two += 1
        if n >= 3 and n % 3 == 2: three += 1
    if len(s) < 6:
        return max(missing, 6 - len(s))
    if len(s) <= 20:
        return max(missing, reps)
    d = len(s) - 20
    reps -= min(d, one)
    reps -= min(max(d - one, 0), two * 2) // 2
    reps -= min(max(d - one - 2 * two, 0), three * 3) // 3
    reps -= min(max(d - one - 2 * two - 3 * three, 0), reps * 3) // 3
    return d + max(missing, reps)`,
      steps: [
        {
          title: "Short branch: 'a' → 5",
          body:
            "`'a'` has a lowercase letter but no uppercase and no digit → `missing = 2`. It is also only 1 character long.\n\nWith fewer than 6 characters every insert can add a missing category, so the answer is `max(missing, 6 - len) = max(2, 5) = 5`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a"], states: { 0: "active" } },
            {
              kind: "hash",
              label: "categories",
              entries: [
                { key: "lowercase", value: "a ✓", state: "found" },
                { key: "uppercase", value: "missing", state: "muted" },
                { key: "digit", value: "missing", state: "muted" },
              ],
            },
            { kind: "calc", label: "characters needed", left: "6", op: "−", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "missing", value: "2" }, { name: "answer", value: "max(2, 5) = 5", state: "found" }] },
          ],
        },
        {
          title: "Middle branch: runs of 'aaa111'",
          body:
            "For a password of length 6-20 nothing is inserted or deleted. `'aaa111'` has one run of 3 and one run of 3 → `reps = 1 + 1 = 2`, and both runs are remainder 0 (`one = 2`).\n\nIt is missing an uppercase letter (`missing = 1`).",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "a", "a", "1", "1", "1"], states: { 0: "active", 3: "active" } },
            {
              kind: "hash",
              label: "runs → buckets",
              entries: [
                { key: "aaa", value: "reps +1 · one", state: "active" },
                { key: "111", value: "reps +1 · one", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "reps", value: "2" }, { name: "missing", value: "1" }, { name: "one", value: "2" }] },
          ],
        },
        {
          title: "Middle branch returns 2",
          body:
            "One replacement can break a triple *and* introduce the missing uppercase letter, so the needs overlap: `max(missing, reps) = max(1, 2) = 2`.\n\nNow the hard branch - the same 23-character password as before.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "max(missing, reps)", value: "max(1, 2) = 2", state: "found" },
                { name: "next", value: "len 23 > 20 → case 3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Long branch: bucket every run",
          body:
            "The runs of `aaaaabbbb111CDccccccccc` are 5, 4, 3, 2, 9. For each run of 3+: add `L // 3` to `reps`, then file it by `L % 3`.\n\n`one` gets 3 and 9, `two` gets 4, `three` gets 5 → `reps = 6`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "runs → bucket",
              entries: [
                { key: "5 (rem 2)", value: "three · reps +1", state: "active" },
                { key: "4 (rem 1)", value: "two · reps +1", state: "active" },
                { key: "3 (rem 0)", value: "one · reps +1", state: "active" },
                { key: "2 (rem 2)", value: "ignored · reps +0", state: "muted" },
                { key: "9 (rem 0)", value: "one · reps +3", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "reps", value: "6" },
                { name: "one", value: "2" },
                { name: "two", value: "1" },
                { name: "three", value: "1" },
              ],
            },
          ],
        },
        {
          title: "d = 23 − 20 = 3 deletes to spend",
          body:
            "Exactly `len(s) - 20 = 3` deletes are mandatory. Extra deletes never help: each one can save at most one replacement, so deleting more never lowers the total.\n\nThe question is only *where* the 3 deletes go.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "deletes", left: "23", op: "−", right: "20", result: "3" },
            { kind: "vars", items: [{ name: "d", value: "3", state: "active" }] },
          ],
        },
        {
          title: "First spend 1 delete per remainder-0 run",
          body:
            "A run with remainder 0 (length 3, 6, 9...) loses a whole replacement from a single delete. There are 2 such runs and `d = 3`, so spend `min(3, 2) = 2` deletes and save 2 replacements.\n\n`reps = 6 - 2 = 4`, and 1 delete remains.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "remainder-0 runs",
              entries: [
                { key: "9 (one)", value: "1 delete → reps −1", state: "found" },
                { key: "3 (one)", value: "1 delete → reps −1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "spent", value: "min(3, 2) = 2" }, { name: "reps", value: "6 - 2 = 4" }, { name: "d left", value: "1" }] },
          ],
        },
        {
          title: "Remainder-1 runs need 2 deletes each",
          body:
            "Only 1 delete is left, but a remainder-1 run needs 2 deletes to save one replacement: `min(max(3 - 2, 0), 1 * 2) // 2 = min(1, 2) // 2 = 0`.\n\nNo further saving - `reps` stays 4.",
          pseudoLine: 9,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "remainder-1 runs",
              entries: [{ key: "4 (two)", value: "needs 2 deletes → 1 save", state: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "d left", value: "1" },
                { name: "saves", value: "min(1, 2) // 2 = 0", state: "muted" },
                { name: "reps", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return 3 + max(0, 4) = 7",
          body:
            "`d + max(missing, reps) = 3 + max(0, 4) = 7` - the same 7 the greedy simulation found, now in O(n) with no loop over deletes.\n\nOne delete is still unspent: line 22 asks whether 3 of them could buy another replacement - with only 1 left, it cannot. The three length cases plus the remainder buckets are the whole algorithm.",
          pseudoLine: 12,
          codeLine: 23,
          note: {
            kind: "tip",
            title: "Why remainder buckets?",
            text: "Deleting from a length-3k run saves 1 replacement per delete, from 3k+1 runs 1 per 2 deletes, from 3k+2 runs 1 per 3 deletes. Spending the cheapest deletes first is optimal.",
          },
          visual: [
            { kind: "calc", label: "total steps", left: "3", op: "+", right: "4", result: "7", verdict: "match", verdictText: "deletes + max(missing, reps)" },
            { kind: "answer", label: "return", value: "7", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
