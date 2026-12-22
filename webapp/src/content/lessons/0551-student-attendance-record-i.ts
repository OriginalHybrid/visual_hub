import type { Lesson } from "../../lib/types";

export const studentAttendanceRecordI: Lesson = {
  question: 551,
  statement:
    "You are given a string `s` where each character is `A` (absent), `L` (late) or `P` (present). Return `true` if the student is eligible for an attendance award: strictly fewer than 2 total absences **and** no 3 or more consecutive late days.",
  example: {
    input: 's = "PPALLP"',
    output: "true",
    explanation:
      'One A and at most two L\'s in a row, so the award is earned. With "PPALLL" the three consecutive L\'s would make it false.',
  },
  tags: ["String"],
  approaches: [
    {
      id: "check-every-window",
      name: "Check every window",
      tagline:
        "The most literal reading: count all A's with a loop, then inspect every run of three days.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count_a = 0",
        "for ch in s:",
        "    if ch == 'A': count_a += 1",
        "if count_a >= 2: return False",
        "for i in 0 .. len(s) - 3:",
        "    if s[i] == s[i+1] == s[i+2] == 'L':",
        "        return False",
        "return True",
      ],
      code: `def check_record(s):
    count_a = 0
    for ch in s:
        if ch == 'A':
            count_a += 1
    if count_a >= 2:
        return False
    for i in range(len(s) - 2):
        if s[i] == s[i + 1] == s[i + 2] == 'L':
            return False
    return True`,
      steps: [
        {
          title: "Count the absences first",
          body:
            "Do the cheap check first: walk the whole string and count `'A'`. Nothing is decided until the count is complete.\n\nStart the scan at index 0 with `count_a = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count_a", value: "0" }] },
          ],
        },
        {
          title: "A at index 2 → count_a = 1",
          body:
            "The only `'A'` is at index 2. Each hit adds one: `count_a = 0 + 1 = 1`.\n\nThe P's and L's leave the counter alone.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "on 'A'", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "count_a", value: "1", state: "found" }] },
          ],
        },
        {
          title: "1 >= 2 is false → keep going",
          body:
            "Now the first condition is decided: is the count at least 2? Compute 1 >= 2 - it is false, so this record is still eligible on absences and the function does not return yet.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 2: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: ">=",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "fewer than two absences",
            },
            { kind: "vars", items: [{ name: "count_a", value: "1" }] },
          ],
        },
        {
          title: "Window 0-2 is P P A",
          body:
            "Second condition: look at every run of three consecutive days. The window starting at 0 holds P, P, A.\n\nCompare it with L, L, L - it is not equal, so this window is safe. Move the window one step right.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "P P A",
              op: "==",
              right: "L L L",
              result: "False",
              verdictText: "not three late days",
            },
          ],
        },
        {
          title: "Window 2-4 is A L L",
          body:
            "At `i = 2` the window is A, L, L - the first window with two L's.\n\nStill not L, L, L: only two late days here. (The skipped window at `i = 1` is P, A, L - also safe.)",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 2: "compare", 3: "compare", 4: "compare" },
              window: { from: 2, to: 4 },
            },
            {
              kind: "calc",
              left: "A L L",
              op: "==",
              right: "L L L",
              result: "False",
              verdictText: "only two L's",
            },
          ],
        },
        {
          title: "Window 3-5 is L L P",
          body:
            "The last window: L, L, P. Two late days in a row, then a present day breaks the run.\n\nEvery window has been checked and none was L, L, L.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 3: "compare", 4: "compare", 5: "compare" },
              window: { from: 3, to: 5 },
            },
            {
              kind: "calc",
              left: "L L P",
              op: "==",
              right: "L L L",
              result: "False",
              verdictText: "P breaks the run",
            },
          ],
        },
        {
          title: "No window was LLL → True",
          body:
            "Neither condition failed: 1 absence is under the limit and no three late days are consecutive. Return True.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "1 absence · longest L run 2" },
          ],
        },
      ],
    },
    {
      id: "built-in-checks",
      name: "Built-in checks",
      tagline:
        "Python already knows how to count and search substrings - say both conditions in one line each.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if s.count('A') >= 2: return False",
        "if 'LLL' in s: return False",
        "return True",
      ],
      code: `def check_record(s):
    if s.count('A') >= 2:
        return False
    return 'LLL' not in s`,
      steps: [
        {
          title: "Count the A's: start at 0",
          body:
            "`s.count('A')` scans the string and returns how many absences there are. Same idea as the manual loop, just written for us.\n\nWe are about to count on \"PPALLP\".",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "s.count('A')", value: "counting..." }] },
          ],
        },
        {
          title: "The only A → count = 1",
          body:
            "Index 2 is the single `'A'`, so the count is 1. The built-in returns the total, not a running number we can watch - the highlighted cell is what it found.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 2: "found" },
            },
            { kind: "vars", items: [{ name: "s.count('A')", value: "1", state: "found" }] },
          ],
        },
        {
          title: "1 >= 2 is False → no early exit",
          body:
            "Decision time for the first condition: 1 >= 2 is false, so the `if` body is skipped. With two A's this line would return False immediately.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 2: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: ">=",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "keep checking",
            },
          ],
        },
        {
          title: "Look for 'LLL': A L L",
          body:
            "`'LLL' in s` checks every length-3 substring for three late days. Window at index 2: A, L, L.\n\nNot a match - only two L's.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 2: "compare", 3: "compare", 4: "compare" },
              window: { from: 2, to: 4 },
            },
            {
              kind: "calc",
              left: "A L L",
              op: "==",
              right: "L L L",
              result: "False",
            },
          ],
        },
        {
          title: "Look for 'LLL': L L P",
          body:
            "Window at index 3: L, L, P. The P ends the late streak, so again no match.\n\nNo window contains three L's in a row.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "P"],
              states: { 3: "compare", 4: "compare", 5: "compare" },
              window: { from: 3, to: 5 },
            },
            {
              kind: "calc",
              left: "L L P",
              op: "==",
              right: "L L L",
              result: "False",
            },
          ],
        },
        {
          title: "'LLL' not in s → True",
          body:
            "`'LLL' in s` is False, so `'LLL' not in s` is True. Both conditions hold, and that boolean is returned directly.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "vars", items: [{ name: "'LLL' in s", value: "False", state: "muted" }] },
            { kind: "answer", label: "return", value: "true", sub: "1 absence · no triple L" },
          ],
        },
      ],
    },
    {
      id: "single-scan",
      name: "Single scan with counters",
      tagline:
        "Walk the string once, tracking total A's and the current L run - stop the moment either limit is broken.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count_a = late = 0",
        "for ch in s:",
        "    if ch == 'A':",
        "        count_a += 1",
        "        if count_a == 2: return False",
        "        late = 0",
        "    elif ch == 'L':",
        "        late += 1",
        "        if late == 3: return False",
        "    else:",
        "        late = 0",
        "return True",
      ],
      code: `def check_record(s):
    count_a = 0
    late = 0
    for ch in s:
        if ch == 'A':
            count_a += 1
            if count_a == 2:
                return False
            late = 0
        elif ch == 'L':
            late += 1
            if late == 3:
                return False
        else:
            late = 0
    return True`,
      steps: [
        {
          title: "Start: count_a = 0, late = 0",
          body:
            "One pass, two counters: total absences and the **current** run of late days. We trace \"PPALLL\" - the record that fails - so both checks get exercised.\n\nNothing has been read yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "L"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "0" },
                { name: "late", value: "0" },
              ],
            },
          ],
        },
        {
          title: "ch = P → reset late to 0",
          body:
            "A present day is neither absence nor lateness, so it falls into the `else` branch: `late = 0`.\n\nThe L run can only be consecutive, so any non-L day resets it.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "L"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "late", value: "0" }] },
          ],
        },
        {
          title: "ch = A → count_a = 1",
          body:
            "At index 2 the character is `'A'`: add one to the absence counter: 0 + 1 = 1.\n\nAn absence also breaks any late streak, so `late` is reset to 0 right after.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "L"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "count_a", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "count_a", value: "1", state: "found" },
                { name: "late", value: "0" },
              ],
            },
          ],
        },
        {
          title: "1 == 2? No → keep going",
          body:
            "Now the decision: is this the second absence? Compute 1 == 2 - false, so we do not return.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "L"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "2",
              result: "False",
              verdict: "too-small",
              verdictText: "one absence is allowed",
            },
          ],
        },
        {
          title: "ch = L → late = 1",
          body:
            "First late day at index 3: `late = 0 + 1 = 1`. The run is counted, not yet judged.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "L"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "late", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "late", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Second L → late = 2",
          body:
            "Index 4 is late again: `late = 1 + 1 = 2`. Two in a row - still allowed, since the limit is three.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "L"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "late", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "late", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Third L → late = 3",
          body:
            "Index 5 is late once more: `late = 2 + 1 = 3`. The run has reached the limit - but first we just record the count.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["P", "P", "A", "L", "L", "L"],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "late", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "late", value: "3", state: "found" }] },
          ],
        },
        {
          title: "3 == 3 → return False",
          body:
            "Now the check: `late == 3` is true, so the student is not eligible and the function returns immediately - the rest of the string is never read.\n\nFor \"PPALLP\" the run would never reach 3, `late` would reset at the final P, and the loop would return True.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "three late days in a row",
            },
            { kind: "answer", label: "return", value: "false", sub: "LLL at indices 3-5" },
          ],
        },
      ],
    },
  ],
};
