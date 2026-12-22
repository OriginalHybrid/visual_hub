import type { Lesson } from "../../lib/types";

export const numberOfSubstringsWithOnly1s: Lesson = {
  question: 1513,
  statement:
    "Given a binary string `s`, return the number of substrings that contain only `1`s. Because the answer can be large, return it modulo `10⁹ + 7`.",
  example: {
    input: 's = "0110111"',
    output: "9",
    explanation:
      "The runs of 1s have lengths 2 and 3: they contain 3 and 6 all-ones substrings - 9 in total.",
  },
  tags: ["String", "Math"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every start, extend the end while the characters stay 1 and count each extension.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for i in 0..n-1:",
        "    j = i",
        "    while j < n and s[j] == '1':",
        "        total += 1      # s[i..j] is all ones",
        "        j += 1",
        "return total % MOD",
      ],
      code: `def num_sub(s):
    MOD = 10**9 + 7
    total = 0
    for i in range(len(s)):
        j = i
        while j < len(s) and s[j] == '1':
            total += 1
            j += 1
    return total % MOD`,
      steps: [
        {
          title: "Try every start i",
          body:
            "A substring is fixed by its start `i` and end `j`. For each start, the inner `while` extends `j` to the right as long as the characters stay 1 - each successful extension is one more valid substring.\n\n`i = 0` is the first start.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "i = 0 starts on a 0 → nothing",
          body:
            "The while condition checks `s[0] == '1'` - it is a 0 - so the loop body never runs. No substring can start here.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "total", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "i = 1: the run '11' adds 2",
          body:
            "`j` starts at 1 and walks while cells are 1: `s[1..1] = \"1\"` adds 1, `s[1..2] = \"11\"` adds 1 more. The next cell is 0, so this start contributes 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "out" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 2 },
            },
            { kind: "calc", label: "total", left: "0", op: "+", right: "2", result: "2" },
          ],
        },
        {
          title: "i = 2: '1' adds 1 → total 3",
          body:
            "Only one 1 remains before the 0: the single substring \"1\". `total = 2 + 1 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 1: "muted", 2: "found", 3: "out" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 2 },
            },
            { kind: "calc", label: "total", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "i = 3 is another 0 → skip",
          body:
            "Same as `i = 0`: the while test fails immediately, so the total stays 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 3: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "total", value: "3", state: "muted" }] },
          ],
        },
        {
          title: "i = 4: the run '111' adds 3",
          body:
            "`j` walks 4 → 5 → 6, adding one substring per step: \"1\", \"11\", \"111\". That is 3 new substrings, so `total = 3 + 3 = 6`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 3: "muted", 4: "found", 5: "found", 6: "found" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 6 },
            },
            { kind: "calc", label: "total", left: "3", op: "+", right: "3", result: "6" },
          ],
        },
        {
          title: "i = 5: '11' adds 2 → total 8",
          body:
            "Starting at 5 the run is \"11\": two substrings. `total = 6 + 2 = 8`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 4: "muted", 5: "found", 6: "found" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 5, to: 6 },
            },
            { kind: "calc", label: "total", left: "6", op: "+", right: "2", result: "8" },
          ],
        },
        {
          title: "i = 6: 1 more → total 9",
          body:
            "The last start has just one 1, adding a single substring: `total = 8 + 1 = 9`. Every start has now been tried.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 5: "muted", 6: "found" },
              pointers: [{ name: "i", index: 6 }],
              window: { from: 6, to: 6 },
            },
            { kind: "calc", label: "total", left: "8", op: "+", right: "1", result: "9" },
          ],
        },
        {
          title: "Return total % MOD = 9",
          body:
            "The loop is done and the total is 9 (far below the modulus, so `% MOD` changes nothing).\n\nEvery start rescans its run, so an all-ones string of length n does about n²/2 additions - the next approaches fix that.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why this is slow",
            text:
              "n = 100,000 all ones gives ~5 billion additions. Runs can be counted in a single pass instead.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "9", sub: "2 + 1 + 3 + 2 + 1" },
          ],
        },
      ],
    },
    {
      id: "runs-formula",
      name: "Runs + triangle formula",
      tagline: "A run of L ones contains L·(L+1)/2 substrings - sum that over every run.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total, run = 0, 0",
        "for c in s:",
        "    if c == '1': run += 1",
        "    else:",
        "        total += run * (run + 1) // 2",
        "        run = 0",
        "total += run * (run + 1) // 2",
        "return total % MOD",
      ],
      code: `def num_sub(s):
    MOD = 10**9 + 7
    total = 0
    run = 0
    for c in s:
        if c == '1':
            run += 1
        else:
            total += run * (run + 1) // 2
            run = 0
    total += run * (run + 1) // 2
    return total % MOD`,
      steps: [
        {
          title: "Measure runs, close them on 0",
          body:
            "Inside a run of `L` ones, a substring is just a choice of start and end - there are `L·(L+1)/2` of them. So keep the current run length and, whenever a 0 appears, add that formula for the finished run.\n\n`run` counts the open run; `total` accumulates closed ones.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First 0 closes an empty run",
          body:
            "The first character is 0, so the run is closed with length 0: `0 · 1 / 2 = 0`. The total stays 0 and `run` resets.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "closed run", left: "0 * 1", op: "//", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "First 1 → run = 1",
          body: "A 1 opens (or extends) the run: `run = 0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1", state: "found" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Second 1 → run = 2",
          body: "The run keeps growing: `run = 1 + 1 = 2`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "2", state: "found" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "0 closes the run: 2·3/2 = 3",
          body:
            "The run of 2 ends here: `2 · 3 / 2 = 3` substrings (\"1\", \"1\", \"11\"). `total` becomes 3 and `run` resets to 0.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 1: "found", 2: "found", 3: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "closed run", left: "2 * 3", op: "//", right: "2", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0", state: "muted" },
                { name: "total", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Three 1s → run = 3",
          body:
            "The last run grows 1 → 2 → 3 as the final three cells are read. No 0 closes it, so it is still open when the loop ends.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 3: "muted", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "3", state: "found" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Close the last run: +3·4/2 = 6",
          body:
            "After the loop the open run of 3 must be closed too: `3 · 4 / 2 = 6`. Adding it: `total = 3 + 6 = 9`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 1: "found", 2: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "calc", label: "closed run", left: "3 * 4", op: "//", right: "2", result: "6" },
            { kind: "calc", label: "total", left: "3", op: "+", right: "6", result: "9" },
          ],
        },
        {
          title: "Return 9",
          body:
            "One pass, two counters - O(n) time and O(1) space. The modulo is applied at the end here; with huge strings it keeps the number bounded.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "9", sub: "3 + 6" }],
        },
      ],
    },
    {
      id: "one-pass-running-count",
      name: "One-pass running count",
      tagline: "The number of all-ones substrings ending at each 1 is exactly the current run length - add it every step.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10**9 + 7",
        "total, run = 0, 0",
        "for c in s:",
        "    run = run + 1 if c == '1' else 0",
        "    total = (total + run) % MOD",
        "return total",
      ],
      code: `def num_sub(s):
    MOD = 10**9 + 7
    total = 0
    run = 0
    for c in s:
        run = run + 1 if c == '1' else 0
        total = (total + run) % MOD
    return total`,
      steps: [
        {
          title: "Count substrings as they end",
          body:
            "Flip the viewpoint: instead of grouping by start, group by **end**. When the current character is the k-th consecutive 1, exactly k all-ones substrings end here - so just add the run length to the total after every character.\n\n`run` = consecutive 1s ending at the current position.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "c = 0 → run resets, total unchanged",
          body:
            "A 0 ends every open substring: `run = 0`. Adding 0 leaves the total at 0 (line 7 still runs, it just adds nothing).",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0", state: "muted" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "c = 1 → run = 1, total = 1",
          body:
            "One substring ends here: \"1\". `run = 0 + 1 = 1` and `total = 0 + 1 = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "run", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "c = 1 → run = 2, total = 3",
          body:
            "Two substrings end at index 2: \"1\" and \"11\". `run = 1 + 1 = 2`, `total = 1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "run", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "total", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "c = 0 → run = 0, total stays 3",
          body:
            "The run breaks: `run = 0`, so the step adds nothing and `total` remains 3.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 1: "muted", 2: "muted", 3: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0", state: "muted" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "c = 1 → run = 1, total = 4",
          body:
            "A new run starts: `run = 0 + 1 = 1`, so one substring ends here and `total = 3 + 1 = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 3: "muted", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "run", left: "0", op: "+", right: "1", result: "1" },
            { kind: "calc", label: "total", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "c = 1 → run = 2, total = 6",
          body:
            "Two substrings end at index 5 (\"1\", \"11\"): `run = 2`, `total = 4 + 2 = 6`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "run", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "total", left: "4", op: "+", right: "2", result: "6" },
          ],
        },
        {
          title: "c = 1 → run = 3, total = 9",
          body:
            "The last 1 closes three substrings: \"1\", \"11\", \"111\". `run = 2 + 1 = 3`, `total = 6 + 3 = 9`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", label: "run", left: "2", op: "+", right: "1", result: "3" },
            { kind: "calc", label: "total", left: "6", op: "+", right: "3", result: "9" },
          ],
        },
        {
          title: "Return 9",
          body:
            "Every substring was counted exactly once, at the moment its right end was read. One pass, two integers - O(n) time, O(1) space, the reference solution.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why adding run is correct",
            text:
              "The k-th consecutive 1 ends exactly k all-ones substrings (start anywhere inside the run). Summing 1 + 2 + ... + L over a run gives L(L+1)/2, the same formula as the previous approach.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0", "1", "1", "1"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "9", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
