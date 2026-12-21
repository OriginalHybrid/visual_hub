import type { Lesson } from "../../lib/types";

export const generalizedAbbreviation: Lesson = {
  question: 320,
  statement:
    "A generalized abbreviation replaces any number of non-overlapping substrings of `word` with their lengths. Adjacent substrings must be merged - `w11d` is invalid, it should be `w2d` - and every letter is either kept or covered by exactly one number. Return every possible abbreviation, in any order.",
  example: {
    input: 'word = "word"',
    output:
      '["4", "3d", "2r1", "2rd", "1o2", "1o1d", "1or1", "1ord", "w3", "w2d", "w1r1", "w1rd", "wo2", "wo1d", "wor1", "word"]',
    explanation:
      'There are 2⁴ = 16 abbreviations. For example "w1rd" keeps w, abbreviates o, and keeps r and d; "2rd" abbreviates wo as 2 and keeps rd.',
  },
  tags: ["String", "Backtracking", "Bit Manipulation"],
  approaches: [
    {
      id: "bitmask",
      name: "Bitmask enumeration",
      tagline: "One bit per letter: 1 keeps it, 0 abbreviates it. Enumerate all 2ⁿ masks and build each string.",
      time: "O(n · 2ⁿ)",
      space: "O(n) per string",
      pseudocode: [
        "for mask in 0 .. (1 << n) - 1:",
        "    abbr, run = [], 0",
        "    for i in 0 .. n - 1:",
        "        if bit i of mask is set:",
        "            if run > 0: abbr.append(str(run)); run = 0",
        "            abbr.append(word[i])",
        "        else:",
        "            run += 1",
        "    if run > 0: abbr.append(str(run))",
        "    res.append(''.join(abbr))",
        "return res",
      ],
      code: `def generate_abbreviations(word):
    n, res = len(word), []
    for mask in range(1 << n):
        abbr, run = [], 0
        for i in range(n):
            if mask >> i & 1:              # keep word[i]
                if run:
                    abbr.append(str(run))
                    run = 0
                abbr.append(word[i])
            else:                         # abbreviate word[i]
                run += 1
        if run:
            abbr.append(str(run))
        res.append(''.join(abbr))
    return res`,
      steps: [
        {
          title: "n = 4 → 16 masks",
          body:
            "Each letter has a binary choice: **keep** it (bit 1) or **abbreviate** it (bit 0). With n = 4 letters there are 2⁴ = 16 masks, and each mask produces exactly one abbreviation.\n\nA running counter `run` collects consecutive abbreviated letters. It is flushed as a number before the next kept letter, and once more at the end.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "masks", value: "2⁴ = 16" },
                { name: "run", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mask = 0 → '4'",
          body:
            "All four bits are 0, so every letter is abbreviated. `run` grows 1 → 2 → 3 → 4 and nothing is ever kept, so the single flush at the end writes `'4'`.\n\nNo letter survives - the abbreviation is just the length of the whole word.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "mask = 0",
              rows: [
                ["w", "o", "r", "d"],
                [0, 0, 0, 0],
              ],
              caption: "second row = bit per letter (b0..b3) · all clear",
            },
            { kind: "array", label: "abbr", values: ["4"], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "run after i = 3", value: "4" },
                { name: "flush", value: "'4'", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask = 1 → 'w3'",
          body:
            "Bit 0 is set: at i = 0 the letter `w` is kept. `run` is still 0, so nothing is flushed first. Bits 1..3 are clear, so the run grows to 3 and flushes at the end: `'w' + '3' = 'w3'`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mask = 1",
              rows: [
                ["w", "o", "r", "d"],
                [1, 0, 0, 0],
              ],
              states: { "0,0": "found", "1,0": "found" },
              caption: "bit 0 set → keep w",
            },
            { kind: "array", label: "abbr", values: ["w", "3"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "mask = 2 → '1o2'",
          body:
            "Only bit 1 is set. i = 0 abbreviates, so `run = 1`. At i = 1 the kept `o` forces a flush first: write `'1'`, append `'o'`, reset run to 0. Then i = 2, 3 abbreviate again and the final flush writes `'2'` → `'1o2'`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mask = 2",
              rows: [
                ["w", "o", "r", "d"],
                [0, 1, 0, 0],
              ],
              states: { "0,1": "found", "1,1": "found" },
              caption: "bit 1 set → keep o",
            },
            { kind: "array", label: "abbr", values: ["1", "o", "2"], states: { 1: "found" } },
            {
              kind: "vars",
              items: [
                { name: "run before keep", value: "1" },
                { name: "flushed", value: "'1'", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mask = 5 → 'w1r1'",
          body:
            "Bits 0 and 2 are set. Keep `w`; then one abbreviated letter is flushed before the kept `r` (write `'1'`, then `'r'`); the last letter abbreviates and flushes as `'1'` → `'w1r1'`.\n\nEvery kept letter splits the runs around it into separate numbers.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "mask = 5",
              rows: [
                ["w", "o", "r", "d"],
                [1, 0, 1, 0],
              ],
              states: { "0,0": "found", "0,2": "found", "1,0": "found", "1,2": "found" },
              caption: "bits 0 and 2 set → keep w and r",
            },
            { kind: "array", label: "abbr", values: ["w", "1", "r", "1"], states: { 0: "found", 1: "active", 2: "found", 3: "active" } },
          ],
        },
        {
          title: "mask = 15 → 'word'",
          body:
            "All bits set: every letter is kept, `run` never grows above 0, and no number is ever written. The abbreviation is the word itself.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "mask = 15",
              rows: [
                ["w", "o", "r", "d"],
                [1, 1, 1, 1],
              ],
              states: { "0,0": "found", "0,1": "found", "0,2": "found", "0,3": "found", "1,0": "found", "1,1": "found", "1,2": "found", "1,3": "found" },
            },
            { kind: "array", label: "abbr", values: ["w", "o", "r", "d"] },
          ],
        },
        {
          title: "16 masks, 16 strings",
          body:
            "Every mask produces one string and different masks produce different strings, so the result has exactly 16 entries. Building each string costs O(n), giving O(n · 2ⁿ) time - and that is optimal, because the output itself contains 2ⁿ strings.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "res · one entry per mask",
              entries: [
                { key: "0", value: "4" },
                { key: "1", value: "w3" },
                { key: "2", value: "1o2" },
                { key: "3", value: "wo2" },
                { key: "4", value: "2r1" },
                { key: "5", value: "w1r1" },
                { key: "6", value: "1or1" },
                { key: "7", value: "wor1" },
                { key: "8", value: "3d" },
                { key: "9", value: "w2d" },
                { key: "10", value: "1o1d" },
                { key: "11", value: "wo1d" },
                { key: "12", value: "2rd" },
                { key: "13", value: "w1rd" },
                { key: "14", value: "1ord" },
                { key: "15", value: "word" },
              ],
            },
            { kind: "answer", label: "return", value: "16 abbreviations", sub: "2ⁿ strings · n = 4" },
          ],
        },
      ],
    },
    {
      id: "run-length-backtracking",
      name: "Backtracking over runs",
      tagline: "At each index either keep the letter or abbreviate 1..n-i letters - but never two numbers in a row.",
      time: "O(n · 2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "helper(i, cur):",
        "    if i == n:",
        "        res.append(''.join(cur)); return",
        "    cur.append(word[i])                  # choice 1: keep",
        "    helper(i + 1, cur)",
        "    cur.pop()",
        "    if cur is empty or cur[-1] is not a number:",
        "        for l in 1 .. n - i:              # choice 2: abbreviate l letters",
        "            cur.append(str(l))",
        "            helper(i + l, cur)",
        "            cur.pop()",
        "return res",
      ],
      code: `def generate_abbreviations(word):
    n, res = len(word), []

    def helper(i, cur):
        if i == n:
            res.append(''.join(cur))
            return
        cur.append(word[i])              # keep word[i]
        helper(i + 1, cur)
        cur.pop()
        if not cur or not cur[-1][-1].isdigit():
            for l in range(1, n - i + 1):  # abbreviate l letters
                cur.append(str(l))
                helper(i + l, cur)
                cur.pop()

    helper(0, [])
    return res`,
      steps: [
        {
          title: "helper(0, []) - two choices",
          body:
            "At index 0 the algorithm computes both branches before recursing: **keep** `word[0] = 'w'`, or **abbreviate** a run of `l` letters for `l = 1..4` → `'1'`, `'2'`, `'3'`, `'4'`.\n\nIt explores keeping first, and only then the runs.",
          pseudoLine: 1,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "choices at i = 0",
              entries: [
                { key: "keep w", value: "'w'", state: "active" },
                { key: "l = 1", value: "'1'" },
                { key: "l = 2", value: "'2'" },
                { key: "l = 3", value: "'3'" },
                { key: "l = 4", value: "'4'" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "helper(0, [])", args: "i = 0 · cur = []", state: "active" }],
            },
          ],
        },
        {
          title: "Keep w → helper(1, ['w'])",
          body:
            "The first branch appends `w` and recurses. At i = 1 the last token is a letter, so abbreviating is still allowed: keep `o`, or runs `l = 1..3`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "choices at i = 1",
              entries: [
                { key: "keep o", value: "'o'", state: "active" },
                { key: "l = 1", value: "'1'" },
                { key: "l = 2", value: "'2'" },
                { key: "l = 3", value: "'3'" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(1, ['w'])", args: "i = 1 · cur = ['w']", state: "active" },
                { name: "helper(0, [])", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Keep o → helper(2, ['w','o'])",
          body:
            "Same computation one level deeper: keep `r`, or abbreviate `l = 1..2` letters.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "choices at i = 2",
              entries: [
                { key: "keep r", value: "'r'", state: "active" },
                { key: "l = 1", value: "'1'" },
                { key: "l = 2", value: "'2'" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(2, ['w','o'])", args: "i = 2", state: "active" },
                { name: "helper(1, ['w'])", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, [])", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Keep r → helper(3, ['w','o','r'])",
          body:
            "At i = 3 only one letter is left: keep `d`, or abbreviate `l = 1` letter. Both options are computed, keeping goes first.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "choices at i = 3",
              entries: [
                { key: "keep d", value: "'d'", state: "active" },
                { key: "l = 1", value: "'1'" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(3, ['w','o','r'])", args: "i = 3", state: "active" },
                { name: "helper(2, ['w','o'])", args: "waiting on the call", state: "waiting" },
                { name: "helper(1, ['w'])", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, [])", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Keep d → append 'word'",
          body:
            "i = 4 = n: the base case joins `cur` into `'word'` and appends it to `res`. The call returns and the stack unwinds to `helper(3, ['w','o','r'])`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "array", label: "res", values: ["word"], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, ['w','o','r','d'])", args: "i = n → append and return", state: "returning" },
                { name: "helper(3, ['w','o','r'])", args: "waiting on the call", state: "waiting" },
                { name: "helper(2, ['w','o'])", args: "waiting on the call", state: "waiting" },
                { name: "helper(1, ['w'])", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, [])", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: pop, then l = 1",
          body:
            "Back at i = 3, `cur` is popped back to `['w','o','r']`. The guard checks the last token: `r` is not a number, so runs are allowed. `l = 1` appends `'1'` and recurses to i = 4, where the base case appends `'wor1'`.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "muted" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "array", label: "res", values: ["word", "wor1"], states: { 1: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, ['w','o','r','1'])", args: "i = n → append and return", state: "returning" },
                { name: "helper(3, ['w','o','r'])", args: "l = 1 recurse", state: "waiting" },
                { name: "helper(2, ['w','o'])", args: "waiting on the call", state: "waiting" },
                { name: "helper(1, ['w'])", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, [])", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At i = 2: l = 1 → guard blocks another number",
          body:
            "`helper(2, ['w','o'])` has finished keeping `r` and everything below it. Next it tries `l = 1`: `cur` becomes `['w','o','1']` and it recurses to i = 3.\n\nThere the guard checks `cur[-1] = '1'`: it is a number, so abbreviating is skipped. Only keeping `d` is allowed → `'wo1d'`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              label: "guard at i = 3",
              items: [
                { name: "cur[-1]", value: "'1'" },
                { name: "isdigit", value: "True", state: "found" },
                { name: "effect", value: "skip abbreviate", state: "muted" },
              ],
            },
            { kind: "array", label: "res", values: ["word", "wor1", "wo1d"], states: { 2: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(3, ['w','o','1'])", args: "i = 3 · last token is a number", state: "active" },
                { name: "helper(2, ['w','o'])", args: "l = 1 recurse", state: "waiting" },
                { name: "helper(1, ['w'])", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, [])", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "l = 2 → 'wo2'",
          body:
            "Back at i = 2 again: the next run length is `l = 2`, so `cur = ['w','o','2']` and `i` jumps to 2 + 2 = 4. The base case appends `'wo2'`.\n\nThis is why run lengths are tried in a loop: one choice covers 1..n-i letters at once.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              window: { from: 2, to: 3 },
            },
            { kind: "array", label: "res", values: ["word", "wor1", "wo1d", "wo2"], states: { 3: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, ['w','o','2'])", args: "i = n → append and return", state: "returning" },
                { name: "helper(2, ['w','o'])", args: "l = 2 recurse", state: "waiting" },
                { name: "helper(1, ['w'])", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, [])", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At i = 1: l = 1 → 'w1…'",
          body:
            "`helper(1, ['w'])` moves past its keep branch. `l = 1` gives `['w','1']`, so at i = 2 the guard forces keeping `r`; at i = 3 the two branches produce `'w1rd'` (keep d) and `'w1r1'` (run 1).\n\nNotice there is never a pair of adjacent numbers in `cur`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "res so far",
              values: ["word", "wor1", "wo1d", "wo2", "w1rd", "w1r1"],
              states: { 4: "found", 5: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(3, ['w','1','r'])", args: "i = 3", state: "active" },
                { name: "helper(2, ['w','1'])", args: "guard forces keep", state: "waiting" },
                { name: "helper(1, ['w'])", args: "l = 1 recurse", state: "waiting" },
                { name: "helper(0, [])", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "l = 2 and l = 3 → 'w2d', 'w3'",
          body:
            "The remaining runs at i = 1: `l = 2` gives `['w','2']` and at i = 3 the guard leaves only keeping `d` → `'w2d'`. `l = 3` gives `['w','3']` and i jumps straight to n → `'w3'`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "array",
              label: "res so far",
              values: ["word", "wor1", "wo1d", "wo2", "w1rd", "w1r1", "w2d", "w3"],
              states: { 6: "found", 7: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, ['w','3'])", args: "i = n → append and return", state: "returning" },
                { name: "helper(1, ['w'])", args: "l = 3 recurse", state: "waiting" },
                { name: "helper(0, [])", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At i = 0: l = 1..4 closes the set",
          body:
            "The top-level call finally tries abbreviating first: `l = 1` → `'1ord'`, `'1or1'`, `'1o1d'`, `'1o2'`; `l = 2` → `'2rd'`, `'2r1'`; `l = 3` → `'3d'`; `l = 4` → `'4'`.\n\nTogether with the 8 strings from the keep-w subtree that is 16 = 2⁴.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(1, ['1'])", args: "i = 1", state: "active" },
                { name: "helper(0, [])", args: "l = 1 recurse", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "remaining 8 strings",
              entries: [
                { key: "l = 1", value: "1ord · 1or1 · 1o1d · 1o2" },
                { key: "l = 2", value: "2rd · 2r1" },
                { key: "l = 3", value: "3d" },
                { key: "l = 4", value: "4" },
              ],
            },
          ],
        },
        {
          title: "16 abbreviations",
          body:
            "All branches have been explored. Each index is either kept or folded into exactly one run, and the guard keeps numbers from touching - so the 16 strings are exactly the valid abbreviations.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "res",
              values: ["word", "wor1", "wo1d", "wo2", "w1rd", "w1r1", "w2d", "w3", "1ord", "1or1", "1o1d", "1o2", "2rd", "2r1", "3d", "4"],
              states: { 0: "found", 15: "found" },
            },
            { kind: "answer", label: "return", value: "16 abbreviations", sub: "O(n · 2ⁿ) time · O(n) recursion depth" },
          ],
        },
      ],
    },
    {
      id: "count-merging-recursion",
      name: "Recursion with a running count",
      tagline: "Carry one counter instead of writing runs: keep a letter flushes the count, abbreviating just increments it.",
      time: "O(n · 2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "helper(i, cur, count):",
        "    if i == n:",
        "        res.append(cur + (str(count) if count else '')); return",
        "    flush = str(count) if count else ''",
        "    helper(i + 1, cur + flush + word[i], 0)     # keep word[i]",
        "    helper(i + 1, cur, count + 1)               # abbreviate word[i]",
        "helper(0, '', 0)",
        "return res",
      ],
      code: `def generate_abbreviations(word):
    res = []

    def helper(i, cur, count):
        if i == len(word):
            res.append(cur + (str(count) if count else ''))
            return
        flush = str(count) if count else ''
        helper(i + 1, cur + flush + word[i], 0)     # keep word[i]
        helper(i + 1, cur, count + 1)               # abbreviate word[i]

    helper(0, '', 0)
    return res`,
      steps: [
        {
          title: "helper(0, '', 0)",
          body:
            "No letters consumed, nothing written yet, `count = 0`. Before recursing, the algorithm computes the flush string: count is 0, so `flush = ''`.\n\nThen both branches are available: **keep** `w` → `helper(1, 'w', 0)`, or **abbreviate** → `helper(1, '', 1)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "''" },
                { name: "count", value: "0" },
                { name: "flush", value: "''", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "helper(0, '', 0)", args: "i = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Keep w → helper(1, 'w', 0)",
          body:
            "Keeping a letter writes `flush + word[i]` and resets count to 0. `flush` is empty, so `cur` becomes `'w'`.\n\nAt i = 1 the same two-way computation happens: keep `o` → `'wo'`, or abbreviate → count 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "'w'" },
                { name: "count", value: "0" },
                { name: "next keep", value: "'wo'", state: "active" },
                { name: "next abbr", value: "count 1" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(1, 'w', 0)", args: "i = 1", state: "active" },
                { name: "helper(0, '', 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Keep o → helper(2, 'wo', 0)",
          body:
            "Again keep: `cur = 'wo'`, count stays 0. At i = 2 the choices are keep `r` → `'wor'`, or abbreviate → count 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "'wo'" },
                { name: "count", value: "0" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(2, 'wo', 0)", args: "i = 2", state: "active" },
                { name: "helper(1, 'w', 0)", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, '', 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Keep d → base appends 'word'",
          body:
            "i = 4 = n. `count` is 0, so nothing is appended after `cur`: `res` gets `'word'` and the call returns.\n\nThis is the leftmost leaf of the recursion tree.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "array", label: "res", values: ["word"], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, 'word', 0)", args: "i = n → append 'word'", state: "returning" },
                { name: "helper(3, 'wor', 0)", args: "waiting on the call", state: "waiting" },
                { name: "helper(2, 'wo', 0)", args: "waiting on the call", state: "waiting" },
                { name: "helper(1, 'w', 0)", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, '', 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back at i = 3: abbreviate",
          body:
            "The keep branch is done, so `helper(3, 'wor', 0)` tries the other branch: `helper(4, 'wor', 1)`. The base case appends `cur + str(count) = 'wor' + '1' = 'wor1'`.\n\nUnlike the run-length version, the count is carried along and written once - adjacent abbreviated letters merge automatically.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "muted" },
            },
            {
              kind: "calc",
              label: "base case output",
              left: "'wor'",
              op: "+",
              right: "'1'",
              result: "'wor1'",
              verdict: "match",
            },
            { kind: "array", label: "res", values: ["word", "wor1"], states: { 1: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, 'wor', 1)", args: "i = n → append 'wor1'", state: "returning" },
                { name: "helper(3, 'wor', 0)", args: "abbreviate recurse", state: "waiting" },
                { name: "helper(2, 'wo', 0)", args: "waiting on the call", state: "waiting" },
                { name: "helper(1, 'w', 0)", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, '', 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At i = 3 with count 1: flush",
          body:
            "Back up to `helper(2, 'wo', 0)`, the next branch abbreviates `r` → `helper(3, 'wo', 1)`. There `flush = '1'`.\n\nKeeping `d` writes `'1' + 'd'` → `'wo1d'`; abbreviating `d` raises count to 2 → base appends `'wo2'`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "'wo'" },
                { name: "count", value: "1" },
                { name: "flush", value: "'1'", state: "active" },
              ],
            },
            { kind: "array", label: "res", values: ["word", "wor1", "wo1d", "wo2"], states: { 2: "found", 3: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(3, 'wo', 1)", args: "flush = '1'", state: "active" },
                { name: "helper(2, 'wo', 0)", args: "abbreviate recurse", state: "waiting" },
                { name: "helper(1, 'w', 0)", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, '', 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "At i = 2 with prefix 'w': keep r",
          body:
            "`helper(2, 'w', 1)`: flush is `'1'`. Keeping `r` writes `'1' + 'r'` → `'w1r'`, and at i = 3 the two branches yield `'w1rd'` (keep d) and `'w1r1'` (abbreviate d).",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "muted", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "'w1r'" },
                { name: "count", value: "0" },
                { name: "flush used", value: "'1'" },
              ],
            },
            { kind: "array", label: "res", values: ["word", "wor1", "wo1d", "wo2", "w1rd", "w1r1"], states: { 4: "found", 5: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(3, 'w1r', 0)", args: "i = 3", state: "active" },
                { name: "helper(2, 'w', 1)", args: "keep recurse", state: "waiting" },
                { name: "helper(1, 'w', 0)", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, '', 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Abbreviate instead: 'w2d' and 'w3'",
          body:
            "The other branch at i = 2: `helper(3, 'w', 2)`. At i = 3, keeping `d` writes `'2' + 'd'` → `'w2d'`; abbreviating raises count to 3 → base appends `'w3'`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "cur", value: "'w'" },
                { name: "count", value: "2 → 3" },
              ],
            },
            { kind: "array", label: "res", values: ["word", "wor1", "wo1d", "wo2", "w1rd", "w1r1", "w2d", "w3"], states: { 6: "found", 7: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, 'w', 3)", args: "i = n → append 'w3'", state: "returning" },
                { name: "helper(3, 'w', 2)", args: "keep d first", state: "waiting" },
                { name: "helper(2, 'w', 1)", args: "abbreviate recurse", state: "waiting" },
                { name: "helper(1, 'w', 0)", args: "waiting on the call", state: "waiting" },
                { name: "helper(0, '', 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Keep o at i = 1: the '1o…' family",
          body:
            "`helper(1, '', 1)`: flush `'1'`. Keeping `o` gives `'1o'`, and its subtree produces `'1ord'`, `'1or1'`, `'1o1d'`, `'1o2'`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "visited" },
              window: { from: 1, to: 3 },
            },
            { kind: "array", label: "new res", values: ["1ord", "1or1", "1o1d", "1o2"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(3, '1or', 0)", args: "i = 3", state: "active" },
                { name: "helper(2, '1o', 0)", args: "keep recurse", state: "waiting" },
                { name: "helper(1, '', 1)", args: "keep recurse", state: "waiting" },
                { name: "helper(0, '', 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Abbreviate at i = 1: '2rd' … '4'",
          body:
            "The last branch: `helper(2, '', 2)`. Keeping `r` yields `'2rd'` / `'2r1'`, and abbreviating again yields `'3d'` / `'4'`.\n\nAll 16 strings are now in `res` - exactly 2⁴.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["w", "o", "r", "d"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            { kind: "array", label: "new res", values: ["2rd", "2r1", "3d", "4"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper(4, '', 4)", args: "i = n → append '4'", state: "returning" },
                { name: "helper(3, '', 3)", args: "abbreviate recurse", state: "waiting" },
                { name: "helper(2, '', 2)", args: "abbreviate recurse", state: "waiting" },
                { name: "helper(1, '', 1)", args: "abbreviate recurse", state: "waiting" },
                { name: "helper(0, '', 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "16 abbreviations",
          body:
            "Every leaf writes one string and there are 2⁴ leaves. The same O(n · 2ⁿ) work as the other approaches, but with a single counter instead of a list of tokens - the cleanest formulation.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "res grouped by prefix",
              entries: [
                { key: "word", value: "word" },
                { key: "wor…", value: "wor1" },
                { key: "wo…", value: "wo1d · wo2" },
                { key: "w1r…", value: "w1rd · w1r1" },
                { key: "w2…", value: "w2d" },
                { key: "w3", value: "w3" },
                { key: "1…", value: "1ord · 1or1 · 1o1d · 1o2" },
                { key: "2…", value: "2rd · 2r1" },
                { key: "3…", value: "3d" },
                { key: "4", value: "4" },
              ],
            },
            { kind: "answer", label: "return", value: "16 abbreviations", sub: "O(n · 2ⁿ) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
