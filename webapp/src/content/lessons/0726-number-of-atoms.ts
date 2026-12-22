import type { Lesson } from "../../lib/types";

export const numberOfAtoms: Lesson = {
  question: 726,
  statement:
    "Given a chemical `formula`, count every atom and return the counts in Hill notation: elements sorted alphabetically, each followed by its count when the count is greater than 1. Parentheses group atoms, and a number right after a group multiplies everything inside it.",
  example: {
    input: 'formula = "K4(ON(SO3)2)2"',
    output: '"K4N2O14S4"',
    explanation: "K: 4 · O: (1 + 3×2) × 2 = 14 · N: 1 × 2 = 2 · S: 1 × 2 × 2 = 4.",
  },
  tags: ["Hash Table", "String", "Stack", "Sorting"],
  approaches: [
    {
      id: "expand-groups",
      name: "Expand every group",
      tagline: "Repeatedly replace the innermost (group)n by its contents written n times, then tally the flat string.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "while formula still contains '(':",
        "    i = index of the last '('            # innermost group",
        "    j = index of its matching ')'",
        "    mult = number after ')' (default 1)",
        "    pieces = element tokens inside the group",
        "    formula = formula[:i] + pieces repeated mult times + rest after the number",
        "counts = tally every element token of the flat formula",
        "return sorted Element+count text",
      ],
      code: `import re

def count_of_atoms(formula):
    while '(' in formula:
        i = formula.rindex('(')
        j = formula.index(')', i)
        m = j + 1
        while m < len(formula) and formula[m].isdigit():
            m += 1
        mult = int(formula[j+1:m] or 1)
        inner = formula[i+1:j]
        pieces = re.findall(r"[A-Z][a-z]?\\d*", inner)
        formula = formula[:i] + "".join(p * mult for p in pieces) + formula[m:]
    counts = {}
    for name, num in re.findall(r"([A-Z][a-z]?)(\\d*)", formula):
        counts[name] = counts.get(name, 0) + int(num or 1)
    return "".join(name + (str(counts[name]) if counts[name] > 1 else "")
                   for name in sorted(counts))`,
      steps: [
        {
          title: "Find the last open bracket",
          body:
            "A group can only depend on groups inside it, so the safest order is innermost first. `rindex('(')` finds the last open bracket: index 5.\n\nEverything inside `(...)` will be expanded before we touch anything around it.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              caption: "the innermost group starts at index 5",
            },
          ],
        },
        {
          title: "Match it with its closing )",
          body:
            "From `i`, the first `)` closes that group: index 9. The inner text is `formula[6:9] = SO3`.\n\nNo other bracket can sit between them - that is exactly what \"innermost\" means.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 5: "active", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [
                { name: "i", index: 5 },
                { name: "j", index: 9, tone: "mint" },
              ],
              window: { from: 5, to: 9 },
              caption: "group = (SO3)",
            },
          ],
        },
        {
          title: "Read the multiplier: 2",
          body:
            "The digits right after `)` multiply the whole group. `formula[10] = '2'`, so `mult = 2` - and when there are no digits, `or 1` makes it 1.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 9: "active", 10: "compare" },
              pointers: [{ name: "j", index: 9 }],
              caption: "digits after the closing bracket",
            },
            {
              kind: "vars",
              items: [
                { name: "formula[j+1:m]", value: '"2"' },
                { name: "mult", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Tokenize the inside: S, O3",
          body:
            "Slice out the inside and split it into element-plus-count pieces: `S` (count 1) and `O3`.\n\nKeeping the digits attached to each element makes the next step a simple text repetition.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "inner",
              chars: true,
              values: ["S", "O", "3"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "array",
              label: "pieces",
              values: ["S", "O3"],
              states: { 0: "found", 1: "found" },
              caption: "element tokens with their counts",
            },
          ],
        },
        {
          title: "Repeat each piece × 2",
          body:
            "Every piece is written `mult` times as text: `S` becomes `SS`, `O3` becomes `O3O3`. Concatenated that is `S2O6`, and `(SO3)2` is gone.\n\nWhen tallied, `O3O3` adds 3 + 3 = 6 oxygens - the same as 3 × 2.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "oxygen count", left: "3", op: "×", right: "2", result: "6" },
            {
              kind: "hash",
              label: "expanded group",
              entries: [
                { key: "S", value: "2" },
                { key: "O", value: "6", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "formula", value: "K4(ONS2O6)2" }] },
          ],
        },
        {
          title: "Round 2: innermost is (ONS2O6)",
          body:
            "The loop repeats: now the last `(` is at 2 and its `)` at 9. The inside is `ONS2O6`, which tokenizes to `O`, `N`, `S2`, `O6`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "S", "2", "O", "6", ")", "2"],
              states: { 2: "active", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 9, tone: "mint" },
              ],
              window: { from: 2, to: 9 },
            },
            {
              kind: "array",
              label: "pieces",
              values: ["O", "N", "S2", "O6"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "×2 again → O2N2S4O12",
          body:
            "Repeat every piece twice: `O`→`OO`, `N`→`NN`, `S2`→`S2S2`, `O6`→`O6O6`. The formula becomes `K4O2N2S4O12` - no brackets left.\n\n`O6O6` is 6 + 6 = 12 oxygens, so the two oxygen entries will need to be added later.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            { kind: "calc", label: "second oxygen block", left: "6", op: "×", right: "2", result: "12" },
            { kind: "vars", items: [{ name: "formula", value: "K4O2N2S4O12" }] },
          ],
        },
        {
          title: "Tally the flat formula",
          body:
            "No brackets left, so scan element tokens and add their counts: K 4, O 2, N 2, S 4, then O 12 again.\n\nOxygen appears twice: 2 + 12 = 14.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "vars", items: [{ name: "formula", value: "K4O2N2S4O12" }] },
            { kind: "calc", label: "oxygen", left: "2", op: "+", right: "12", result: "14" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "K", value: "4" },
                { key: "N", value: "2" },
                { key: "O", value: "14", state: "found" },
                { key: "S", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Sort and format",
          body:
            "Sort the element names alphabetically: K, N, O, S. Write each name followed by its count, dropping the number when it is 1.\n\nThe same rule maps `H2O` to `H2O` - hydrogen 2, oxygen 1 with the 1 omitted.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "K4N2O14S4", sub: "sorted K, N, O, S" },
          ],
        },
      ],
    },
    {
      id: "recursive-parse",
      name: "Recursive parse",
      tagline: "The formula grammar is nested, so let a function parse one group and call itself for every ( it meets.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parse(i):                              # counts of the group starting at i",
        "    counts = {}",
        "    while formula[i] is not ')':",
        "        if formula[i] == '(':",
        "            sub, i = parse(i + 1); merge sub into counts",
        "        else: name, mult = read element and number; counts[name] += mult",
        "    mult = number after ')'",
        "    return counts scaled by mult, index after the number",
        "return format(parse(0))",
      ],
      code: `import re

def count_of_atoms(formula):
    def parse(i):
        counts = {}
        while i < len(formula) and formula[i] != ')':
            if formula[i] == '(':
                sub, i = parse(i + 1)
                for name, v in sub.items():
                    counts[name] = counts.get(name, 0) + v
            else:
                name = re.match(r"[A-Z][a-z]*", formula[i:]).group()
                i += len(name)
                num = re.match(r"\\d*", formula[i:]).group()
                counts[name] = counts.get(name, 0) + int(num or 1)
                i += len(num)
        num = re.match(r"\\d*", formula[i + 1:]).group()
        mult = int(num or 1)
        return {name: v * mult for name, v in counts.items()}, i + 1 + len(num)
    counts, _ = parse(0)
    return "".join(name + (str(v) if v > 1 else "")
                   for name, v in sorted(counts.items()))`,
      steps: [
        {
          title: "parse(0): read K4",
          body:
            "A formula is a sequence of atoms and nested groups - exactly the shape recursion handles best. `parse(i)` consumes one group and returns its counts plus where it stopped.\n\nAt `i = 0` it reads element `K` and number `4`: counts become `{K: 4}` and `i` moves to 2.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "hash", label: "counts in parse(0)", entries: [{ key: "K", value: "4", state: "new" }] },
            { kind: "frames", label: "call stack", frames: [{ name: "parse", args: "i = 0", state: "active" }] },
          ],
        },
        {
          title: "formula[2] is ( → recurse",
          body:
            "An open bracket starts a nested group, so `parse` calls itself with `i + 1`. The outer call freezes at line 8 until the inner one returns.\n\nThis is the whole nesting story: the call stack mirrors the bracket stack.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i = 3", state: "active" },
                { name: "parse", args: "i = 0 · paused at the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "parse(3): O and N",
          body:
            "Inside the first group: `O` with no number (→ 1) and `N` (→ 1). The group's counts are `{O: 1, N: 1}` and `i` is now 5 - another `(`.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 3: "visited", 4: "visited" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "hash",
              label: "counts in parse(3)",
              entries: [
                { key: "O", value: "1", state: "new" },
                { key: "N", value: "1", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i = 3", state: "active" },
                { name: "parse", args: "i = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Deeper: parse(6)",
          body: "The second `(` pushes another call. Three frames are now alive, one per open group.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i = 6", state: "active" },
                { name: "parse", args: "i = 3", state: "waiting" },
                { name: "parse", args: "i = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "parse(6): S and O3",
          body:
            "Read `S` (→ 1) and `O3` (→ 3). Now `i = 9`, which holds `)` - the current group is finished.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "hash",
              label: "counts in parse(6)",
              entries: [
                { key: "S", value: "1", state: "new" },
                { key: "O", value: "3", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i = 6", state: "active" },
                { name: "parse", args: "i = 3", state: "waiting" },
                { name: "parse", args: "i = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Hit ) → multiplier is 2",
          body:
            "The while loop stops at `)`. First read the number right after it: `formula[10] = '2'`, so `mult = 2`.\n\nNothing is scaled yet - the multiplier must be known before any merge.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 9: "active", 10: "compare" },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i = 6", state: "active" },
                { name: "parse", args: "i = 3", state: "waiting" },
                { name: "parse", args: "i = 0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "mult", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Scale and return {S:2, O:6}",
          body:
            "Now apply the multiplier: S 1 × 2 = 2 and O 3 × 2 = 6. `parse(6)` returns those counts and the index after the number (11).",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "oxygen", left: "3", op: "×", right: "2", result: "6" },
            {
              kind: "hash",
              label: "returned by parse(6)",
              entries: [
                { key: "S", value: "2", state: "found" },
                { key: "O", value: "6", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "returns S:2 O:6", state: "returning" },
                { name: "parse", args: "i = 3", state: "waiting" },
                { name: "parse", args: "i = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Merge into parse(3): O 1 + 6 = 7",
          body:
            "Back at line 8, `parse(3)` receives the sub-counts and merges them: O was 1, now 1 + 6 = 7; S becomes 2. Its own counts are `{O: 7, N: 1, S: 2}`.\n\n`i` is now 11 - the next `)`, with another multiplier `2` after it.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "oxygen", left: "1", op: "+", right: "6", result: "7" },
            {
              kind: "hash",
              label: "counts in parse(3)",
              entries: [
                { key: "O", value: "7", state: "found" },
                { key: "N", value: "1" },
                { key: "S", value: "2" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i = 3", state: "active" },
                { name: "parse", args: "i = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Next ) → multiplier is 2 again",
          body:
            "The group closes at index 11 and `formula[12] = '2'`, so `mult = 2` once more. Compute it first.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 11: "active", 12: "compare" },
              pointers: [{ name: "i", index: 11 }],
            },
            { kind: "vars", items: [{ name: "mult", value: "2", state: "active" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "i = 3", state: "active" },
                { name: "parse", args: "i = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Scale → O:14, N:2, S:4",
          body:
            "Apply the multiplier to the whole group: O 7 × 2 = 14, N 1 × 2 = 2, S 2 × 2 = 4. `parse(3)` returns them and the top-level call resumes.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "oxygen", left: "7", op: "×", right: "2", result: "14" },
            {
              kind: "hash",
              label: "returned by parse(3)",
              entries: [
                { key: "O", value: "14", state: "found" },
                { key: "N", value: "2", state: "found" },
                { key: "S", value: "4", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "parse", args: "returns O:14 N:2 S:4", state: "returning" },
                { name: "parse", args: "i = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "parse(0) merges and finishes",
          body:
            "The top-level call merges the returned counts with its own `K: 4`: `{K: 4, N: 2, O: 14, S: 4}`. With `i` past the end, the loop ends and `mult = 1` leaves them unchanged.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts in parse(0)",
              entries: [
                { key: "K", value: "4" },
                { key: "N", value: "2", state: "found" },
                { key: "O", value: "14", state: "found" },
                { key: "S", value: "4", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "parse", args: "i = 0 · returns", state: "returning" }],
            },
          ],
        },
        {
          title: "Sort and format",
          body:
            "Sort the names and print `name + count` for every count above 1. For `H2O` the same code prints `H2O`: oxygen has count 1, so its number is dropped.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "K4N2O14S4", sub: "one pass, O(n) time" },
          ],
        },
      ],
    },
    {
      id: "stack-of-counters",
      name: "Stack of counters",
      tagline: "One counter per open group. Push on (, pop-merge on ), and the top counter is always the current group.",
      time: "O(n + a log a)",
      space: "O(n)",
      pseudocode: [
        "tokens = split formula into Element+number, '(', ')' + number",
        "stack = [Counter()]                    # one counter per open group",
        "for token in tokens:",
        "    if token is an element: stack[-1][element] += number (default 1)",
        "    elif token is '(': stack.append(Counter())",
        "    else:                               # ')'",
        "        group = stack.pop()",
        "        multiplier = number after ')' (default 1)",
        "        for name, v in group: stack[-1][name] += v * multiplier",
        "counts = stack[0]",
        "return sorted Element+count text",
      ],
      code: `import re
from collections import Counter

def count_of_atoms(formula):
    tokens = re.findall(r"([A-Z][a-z]*)(\\d*)|(\\()|(\\))(\\d*)", formula)
    stack = [Counter()]
    for name, num, left, right, mult in tokens:
        if name:
            stack[-1][name] += int(num or 1)
        elif left:
            stack.append(Counter())
        else:
            group = stack.pop()
            for elem, v in group.items():
                stack[-1][elem] += v * int(mult or 1)
    counts = stack[0]
    return "".join(elem + (str(counts[elem]) if counts[elem] > 1 else "")
                   for elem in sorted(counts))`,
      steps: [
        {
          title: "Tokenize, start one empty counter",
          body:
            "The regex slices the formula into 9 tokens: `K4`, `(`, `O`, `N`, `(`, `S`, `O3`, `)2`, `)2`. A token is an element with an optional number, an open bracket, or a close bracket with an optional multiplier.\n\nThe stack starts with one empty counter for the top level.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              window: { from: 0, to: 1 },
              caption: "first token: K4",
            },
            { kind: "stack", label: "stack of counters", items: [{ value: "{}" }], topLabel: "top = current group" },
          ],
        },
        {
          title: "K4 → K: 4",
          body:
            "An element token adds its number to the counter on top. The number defaults to 1 when it is missing - here it is 4, so K goes from 0 to 4.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "K", left: "0", op: "+", right: "4", result: "4" },
            { kind: "stack", label: "stack of counters", items: [{ value: "{K: 4}", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "( → push a new counter",
          body:
            "An open bracket means a new group: push a fresh counter. The K counter is now below it and will not change until this group closes.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 2: "active" },
              pointers: [{ name: "token", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack of counters",
              items: [{ value: "{K: 4}" }, { value: "{}", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "O and N → {O:1, N:1}",
          body:
            "Both elements have no number, so each adds 1 to the top counter. The bottom counter still holds `{K: 4}` untouched.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 3: "visited", 4: "visited", 5: "active" },
              window: { from: 3, to: 4 },
            },
            {
              kind: "stack",
              label: "stack of counters",
              items: [{ value: "{K: 4}" }, { value: "{O: 1, N: 1}", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Second ( → push again",
          body: "Now three counters are open: the top level, the first group, and this new inner group.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 5: "active" },
              pointers: [{ name: "token", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack of counters",
              items: [{ value: "{K: 4}" }, { value: "{O: 1, N: 1}" }, { value: "{}", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "S and O3 → {S:1, O:3}",
          body:
            "`S` adds 1 and `O3` adds 3 to the innermost counter. Next token is `)2`, so this group is about to close.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              window: { from: 6, to: 8 },
            },
            {
              kind: "stack",
              label: "stack of counters",
              items: [{ value: "{K: 4}" }, { value: "{O: 1, N: 1}" }, { value: "{S: 1, O: 3}", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: ")2 → pop the group",
          body:
            "A close bracket ends the current group, so pop it. The stack shrinks by one and the popped counter `{S: 1, O: 3}` is what we are about to merge into the parent.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 9: "active", 10: "compare" },
              window: { from: 9, to: 10 },
            },
            {
              kind: "stack",
              label: "stack of counters",
              items: [{ value: "{K: 4}" }, { value: "{O: 1, N: 1}", state: "active" }],
              topLabel: "top = parent",
            },
            {
              kind: "hash",
              label: "popped group",
              entries: [
                { key: "S", value: "1" },
                { key: "O", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Multiplier 2 → scale and merge",
          body:
            "Read the number after `)`: 2. Each count is multiplied and added to the parent: S 1 × 2 = 2, O 3 × 2 = 6. The parent's oxygen was 1, so it becomes 1 + 6 = 7.\n\nThe multiplier is computed **before** touching the parent - that ordering is what keeps nested groups correct.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "oxygen", left: "3", op: "×", right: "2", result: "6" },
            {
              kind: "stack",
              label: "stack of counters",
              items: [{ value: "{K: 4}" }, { value: "{O: 7, N: 1, S: 2}", state: "found" }],
              topLabel: "top = parent",
            },
            { kind: "vars", items: [{ name: "O", value: "1 + 6 = 7" }] },
          ],
        },
        {
          title: "Next )2 → pop again",
          body:
            "The remaining group ends too: pop `{O: 7, N: 1, S: 2}`. Only the top-level counter is left on the stack.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "formula",
              chars: true,
              values: ["K", "4", "(", "O", "N", "(", "S", "O", "3", ")", "2", ")", "2"],
              states: { 11: "active", 12: "compare" },
              window: { from: 11, to: 12 },
            },
            { kind: "stack", label: "stack of counters", items: [{ value: "{K: 4}", state: "active" }], topLabel: "top" },
            {
              kind: "hash",
              label: "popped group",
              entries: [
                { key: "O", value: "7" },
                { key: "N", value: "1" },
                { key: "S", value: "2" },
              ],
            },
          ],
        },
        {
          title: "×2 merge → O:14, N:2",
          body:
            "Multiplier 2 again: O 7 × 2 = 14, N 1 × 2 = 2 and S 2 × 2 = 4, all added into the final counter. Together with K: 4 the top level is `{K: 4, O: 14, N: 2, S: 4}`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            { kind: "calc", label: "oxygen", left: "7", op: "×", right: "2", result: "14" },
            {
              kind: "stack",
              label: "stack of counters (final)",
              items: [{ value: "{K: 4, O: 14, N: 2, S: 4}", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Sort and format",
          body:
            "The stack has one counter left. Sort its keys and write each element with its count, skipping counts of 1.\n\n`H2O` gives `H: 2, O: 1` → `H2O`, exactly the expected output.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: "K4N2O14S4", sub: "one pass over the tokens" },
          ],
        },
      ],
    },
  ],
};
