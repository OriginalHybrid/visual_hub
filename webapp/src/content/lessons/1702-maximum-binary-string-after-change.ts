import type { Lesson } from "../../lib/types";

export const maximumBinaryStringAfterChange: Lesson = {
  question: 1702,
  statement:
    "You are given a binary string `binary`. In one operation you may replace `00` with `10` or `10` with `01`, as many times as you like. Return the maximum string you can obtain - `x` is greater than `y` if it is lexicographically larger.",
  example: {
    input: 'binary = "000110"',
    output: '"111011"',
    explanation:
      'One optimal sequence: "000110" → "000101" → "000011" → "100011" → "110011" → "111011".',
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "explore-all",
      name: "Explore every reachable string",
      tagline: "Brute force: apply both operations everywhere, collect every state, return the largest.",
      time: "O(n · 2ⁿ) worst case",
      space: "O(2ⁿ)",
      pseudocode: [
        "seen = {binary}",
        "frontier = [binary]",
        "while frontier:",
        "    next_round = []",
        "    for s in frontier:",
        "        for i in 0..n-2:",
        "            t = apply \"00\"->\"10\" or \"10\"->\"01\" at i (if possible)",
        "            if t is new: seen.add(t); next_round.append(t)",
        "    frontier = next_round",
        "return max(seen)",
      ],
      code: `def maximum_binary_string(binary):
    seen = {binary}
    frontier = [binary]
    while frontier:
        next_round = []
        for s in frontier:
            for i in range(len(s) - 1):
                pair = s[i:i + 2]
                if pair == "00":
                    t = s[:i] + "10" + s[i + 2:]
                elif pair == "10":
                    t = s[:i] + "01" + s[i + 2:]
                else:
                    continue
                if t not in seen:
                    seen.add(t)
                    next_round.append(t)
        frontier = next_round
    return max(seen)`,
      steps: [
        {
          title: "Collect states, start with the input",
          body:
            "Brute force: every string reachable with the two operations is a candidate, so explore them all. `seen` holds `\"000110\"` and the frontier starts with just it.\n\nThe largest string discovered so far is the input itself.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "binary",
              chars: true,
              values: ["0", "0", "0", "1", "1", "0"],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "1" },
                { name: "frontier", value: "1" },
                { name: "largest", value: "000110" },
              ],
            },
          ],
        },
        {
          title: "Round 1 · three neighbors",
          body:
            "From `\"000110\"`: `00` at 0-1 becomes `10` → `\"100110\"`; `00` at 1-2 → `\"010110\"`; `10` at 4-5 becomes `01` → `\"000101\"`.\n\nAll three are new: frontier = 3 strings, seen = 4. The largest so far is `\"100110\"`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "binary",
              chars: true,
              values: ["0", "0", "0", "1", "1", "0"],
              states: { 0: "active", 1: "active", 4: "compare", 5: "compare" },
            },
            {
              kind: "hash",
              label: "new this round",
              entries: [
                { key: "100110", value: "00 → 10 at 0", state: "new" },
                { key: "010110", value: "00 → 10 at 1", state: "new" },
                { key: "000101", value: "10 → 01 at 4", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "4" },
                { name: "largest", value: "100110", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Round 2 · five more states",
          body:
            "Expanding all three frontier strings adds 5 new states: `\"000011\"`, `\"001110\"`, `\"010101\"`, `\"100101\"`, `\"110110\"`.\n\n`seen` becomes 9 and the largest grows to `\"110110\"`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "new this round",
              entries: [
                { key: "000011", value: "new", state: "new" },
                { key: "001110", value: "new", state: "new" },
                { key: "010101", value: "new", state: "new" },
                { key: "100101", value: "new", state: "new" },
                { key: "110110", value: "largest", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "9" },
                { name: "largest", value: "110110", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Rounds 3-4 · 15, then 21 states",
          body:
            "The frontier keeps producing new strings: round 3 adds 6 (seen = 15, largest `\"110101\"`), round 4 adds 6 more (seen = 21, largest stays `\"110101\"`).\n\nGrowth is fast - this is why the search only works for short strings.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "largest discovered",
              entries: [{ key: "110101", value: "round 3", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "21" },
                { name: "round", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Round 5 · discover 111011",
          body:
            "Round 5 adds `\"010111\"`, `\"011101\"`, `\"100111\"` and `\"111011\"`. The last one - three 1s, a 0, then 1s - is now the largest string seen.\n\n`seen` = 25.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "new this round",
              entries: [
                { key: "010111", value: "new", state: "new" },
                { key: "011101", value: "new", state: "new" },
                { key: "100111", value: "new", state: "new" },
                { key: "111011", value: "largest", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "25" },
                { name: "largest", value: "111011", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Drain the rest → answer",
          body:
            "Rounds 6-8 add only `\"001111\"`, `\"110111\"`, `\"101111\"` and `\"011111\"` - 29 states in total. The frontier empties and `max(seen)` is returned.\n\nNo reachable string starts with `\"1111\"`, so `\"111011\"` is optimal.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "best reachable",
              chars: true,
              values: ["1", "1", "1", "0", "1", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "111011", sub: "29 reachable states explored" },
          ],
        },
      ],
    },
    {
      id: "two-phase-simulation",
      name: "Greedy simulation",
      tagline: "Push every 1 to the right with swaps, then fold the zeros into one with 00 → 10.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "s = list(binary)",
        "while a \"10\" exists:",
        "    swap it to \"01\"",
        "for i in 0..n-2:",
        "    if s[i] == s[i+1] == \"0\":",
        "        s[i] = \"1\"",
        "return \"\".join(s)",
      ],
      code: `def maximum_binary_string(binary):
    s = list(binary)
    n = len(s)
    swapped = True
    while swapped:
        swapped = False
        for i in range(n - 1):
            if s[i] == "1" and s[i + 1] == "0":
                s[i], s[i + 1] = "0", "1"
                swapped = True
    for i in range(n - 1):
        if s[i] == "0" and s[i + 1] == "0":
            s[i] = "1"
    return "".join(s)`,
      steps: [
        {
          title: "Phase 1 · find a 10",
          body:
            "The first phase repeatedly applies `10 → 01`. That moves 1s to the right, gathering all zeros together.\n\nScanning `\"000110\"`: index 4 holds `10` - the first pair to swap.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "0"],
              states: { 4: "active", 5: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "s[i:i+2]", value: "10", state: "found" }] },
          ],
        },
        {
          title: "Swap → 000101",
          body: "`s[4], s[5] = \"0\", \"1\"` gives `\"000101\"`. The zero moved one place right.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "0", "1"],
              states: { 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "Another pass · swap at 3",
          body:
            "Scanning `\"000101\"` finds `10` at 3-4: swap to get `\"000011\"`.\n\nNow every zero sits left of every one, so no `10` remains and phase 1 stops.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "0", "1", "1"],
              states: { 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "still a 10?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Phase 2 · fold the zeros",
          body:
            "Each `00 → 10` turns a pair of zeros into a `1` followed by a `0`: one zero disappears and the surviving zero shifts right.\n\nAt 0-1: `\"00\" → \"10\"`, giving `\"100011\"`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "0", "0", "0", "1", "1"],
              states: { 0: "found", 1: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "zeros left", value: "3" }] },
          ],
        },
        {
          title: "i = 1 · merge again",
          body: "`s[1] = s[2] = \"0\"`, so set `s[1] = \"1\"`: `\"110011\"`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "0", "1", "1"],
              states: { 1: "found", 2: "active", 3: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "zeros left", value: "2" }] },
          ],
        },
        {
          title: "i = 2 · last merge",
          body:
            "`s[2] = s[3] = \"0\"`, so set `s[2] = \"1\"`: `\"111011\"`. Only one zero remains - exactly the maximum possible.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "1", "1"],
              states: { 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "zeros left", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return 111011",
          body:
            "The operations are optional: a `10 → 01` swap still exists at 2-3, but it would move the zero left and make the string smaller, so we stop.\n\nReturn `\"111011\"`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "1", "0", "1", "1"],
              states: { 3: "found" },
            },
            { kind: "answer", label: "return", value: "111011", sub: "one zero left, as far right as possible" },
          ],
        },
      ],
    },
    {
      id: "count-and-build",
      name: "Count zeros + leading ones",
      tagline: "Every zero but one can become a 1. The survivor sits at index leadingOnes + zeros - 1.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "zeros = binary.count(\"0\")",
        "if zeros == 0: return binary",
        "leading = number of 1s before the first 0",
        "at = leading + zeros - 1",
        "return \"1\" * at + \"0\" + \"1\" * (n - at - 1)",
      ],
      code: `def maximum_binary_string(binary):
    n = len(binary)
    zeros = binary.count("0")
    if zeros == 0:
        return binary
    leading = 0
    while leading < n and binary[leading] == "1":
        leading += 1
    at = leading + zeros - 1
    return "1" * at + "0" + "1" * (n - at - 1)`,
      steps: [
        {
          title: "Count the zeros",
          body:
            "Neither operation can create a zero: `00 → 10` removes one and `10 → 01` just moves one. So the number of zeros only shrinks.\n\n`\"000110\"` has 4 zeros - at indices 0, 1, 2 and 5.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "binary",
              chars: true,
              values: ["0", "0", "0", "1", "1", "0"],
              states: { 0: "active", 1: "active", 2: "active", 5: "active" },
            },
            { kind: "vars", items: [{ name: "zeros", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Zeros exist → keep going",
          body:
            "If the string were all ones, no operation could change it and we would return it immediately. Here `zeros = 4`, so we continue.\n\n(For `\"111\"` the answer is just `\"111\"`.)",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "zeros", value: "4" },
                { name: "zeros == 0?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Count leading ones",
          body:
            "Walk from the left while characters are `1`. The very first character is `0`, so `leading = 0`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "binary",
              chars: true,
              values: ["0", "0", "0", "1", "1", "0"],
              states: { 0: "compare" },
              pointers: [{ name: "leading", index: 0 }],
            },
            { kind: "vars", items: [{ name: "leading", value: "0" }] },
          ],
        },
        {
          title: "Where does the survivor land?",
          body:
            "Each `00 → 10` merges two zeros into one, so 4 zeros can be reduced to exactly 1 - swaps let us line them up first.\n\nThat survivor ends at index `leading + zeros - 1 = 0 + 4 - 1 = 3`: one 1 per merged zero, minus one because the zero itself takes a slot.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "at = leading + zeros − 1  (leading = 0)", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "leading", value: "0" },
                { name: "zeros", value: "4" },
                { name: "at", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Start from all ones",
          body: "The maximum string is all `1`s except that one zero - build the all-ones base first: `\"1\" * 6 = \"111111\"`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["1", "1", "1", "1", "1", "1"],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }] },
          ],
        },
        {
          title: "Place the zero at index 3",
          body:
            "Setting index 3 to `0` gives `\"111011\"` - larger than the original `\"000110\"`.\n\nReturn it.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["1", "1", "1", "0", "1", "1"],
              states: { 3: "active" },
            },
            { kind: "answer", label: "return", value: "111011", sub: "leading = 0, zeros = 4 → zero at index 3" },
          ],
        },
      ],
    },
  ],
};
