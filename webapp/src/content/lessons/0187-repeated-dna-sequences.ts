import type { Lesson } from "../../lib/types";

const DNA = "AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT".split("");

export const repeatedDNASequences: Lesson = {
  question: 187,
  statement:
    "The DNA sequence is given as a string `s` made of `'A'`, `'C'`, `'G'` and `'T'`. Return every 10-letter-long substring that occurs more than once. The answer may be in any order.",
  example: {
    input: 's = "AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"',
    output: '["AAAAACCCCC", "CCCCCAAAAA"]',
    explanation:
      '"AAAAACCCCC" starts at index 0 and again at index 10; "CCCCCAAAAA" starts at index 5 and again at index 16.',
  },
  tags: ["Hash Table", "String", "Sliding Window", "Bit Manipulation"],
  approaches: [
    {
      id: "brute-force-scan",
      name: "Brute force",
      tagline: "Cut every window, then linearly search all earlier windows for a duplicate.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "windows, res = [], []",
        "for i in 0..n-10:",
        "    sub = s[i:i+10]",
        "    if sub in windows and sub not in res:",
        "        res.append(sub)",
        "    windows.append(sub)",
        "return res",
      ],
      code: `def find_repeated_dna_sequences(s):
    windows, res = [], []
    for i in range(len(s) - 9):
        sub = s[i:i + 10]
        if sub in windows and sub not in res:
            res.append(sub)
        windows.append(sub)
    return res`,
      steps: [
        {
          title: "i = 0: cut the first window",
          body:
            "Every candidate is a 10-letter slice starting at some index: `s[i:i + 10]`. At `i = 0` that is `AAAAACCCCC`.\n\n`windows` will keep every slice already cut, so a later slice can be compared against all of them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 0, to: 9 },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "sub", value: '"AAAAACCCCC"' }] },
            { kind: "hash", label: "windows", entries: [], emptyHint: "no windows cut yet" },
          ],
        },
        {
          title: "Not in windows → append",
          body:
            "`sub in windows` scans the empty list and returns False, so this slice is not a repeat. It is simply stored for later comparisons.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 0, to: 9 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "sub in windows", value: "False", state: "muted" },
                { name: "res", value: "[]" },
              ],
            },
            { kind: "hash", label: "windows", entries: [{ key: "0", value: "AAAAACCCCC", state: "new" }] },
          ],
        },
        {
          title: "i = 1: compare with windows[0]",
          body:
            "The next slice is `s[1:11] = AAAACCCCCA`. The membership test compares it with every stored window - here only `windows[0] = AAAAACCCCC` - character by character.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 1, to: 10 },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "windows", entries: [{ key: "0", value: "AAAAACCCCC", state: "active" }] },
            {
              kind: "calc",
              left: '"AAAACCCCCA"',
              op: "==",
              right: '"AAAAACCCCC"',
              result: "False",
              verdictText: "different - not a repeat",
            },
          ],
        },
        {
          title: "Different → append",
          body: "No match, so the second window is stored too: `windows = [AAAAACCCCC, AAAACCCCCA]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 1, to: 10 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "windows",
              entries: [
                { key: "0", value: "AAAAACCCCC" },
                { key: "1", value: "AAAACCCCCA", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2..9: ten windows stored",
          body:
            "Each new slice is compared with all earlier ones and none match yet, so `windows` grows to 10 entries. At `i = 9` the slice is `CAAAAACCCC`.\n\nFrom here on every membership test is a scan over a growing list - that is where the quadratic cost comes from.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 9, to: 18 },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "hash",
              label: "windows",
              entries: [
                { key: "0", value: "AAAAACCCCC" },
                { key: "1", value: "AAAACCCCCA" },
                { key: "2", value: "AAACCCCCAA" },
                { key: "3", value: "AACCCCCAAA" },
                { key: "4", value: "ACCCCCAAAA" },
                { key: "5", value: "CCCCCAAAAA" },
                { key: "6", value: "CCCCAAAAAC" },
                { key: "7", value: "CCCAAAAACC" },
                { key: "8", value: "CCAAAAACCC" },
                { key: "9", value: "CAAAAACCCC", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 10: the scan finds a match",
          body:
            "`s[10:20]` spells `AAAAACCCCC` again. The membership test walks the list from index 0: `windows[0]` is exactly the same 10 letters, so the scan stops with True.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 10, to: 19 },
              pointers: [{ name: "i", index: 10 }],
            },
            {
              kind: "hash",
              label: "windows",
              entries: [
                { key: "0", value: "AAAAACCCCC", state: "found" },
                { key: "1", value: "AAAACCCCCA" },
                { key: "2", value: "AAACCCCCAA" },
                { key: "3", value: "AACCCCCAAA" },
                { key: "4", value: "ACCCCCAAAA" },
                { key: "5", value: "CCCCCAAAAA" },
                { key: "6", value: "CCCCAAAAAC" },
                { key: "7", value: "CCCAAAAACC" },
                { key: "8", value: "CCAAAAACCC" },
                { key: "9", value: "CAAAAACCCC" },
              ],
            },
            {
              kind: "calc",
              left: '"AAAAACCCCC"',
              op: "==",
              right: "windows[0]",
              result: "True",
              verdict: "match",
              verdictText: "same 10 letters as i = 0",
            },
          ],
        },
        {
          title: "And not in res → record it",
          body:
            "The second half of the condition also holds: `res` is still empty, so `AAAAACCCCC` is appended.\n\nThat guard matters - if the same window appeared a third time, `sub not in res` would be False and it would not be added twice.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 10, to: 19 },
              pointers: [{ name: "i", index: 10 }],
            },
            {
              kind: "vars",
              items: [
                { name: "sub not in res", value: "True", state: "found" },
                { name: "res", value: "1 entry" },
              ],
            },
            { kind: "array", label: "res", values: ["AAAAACCCCC"], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 16: CCCCCAAAAA repeats",
          body:
            "Fast-forward: at `i = 16` the slice is `CCCCCAAAAA`, and the scan hits `windows[5]` - the same letters were stored at `i = 5`. `res` does not contain it yet, so it is appended as well.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 16, to: 25 },
              pointers: [{ name: "i", index: 16 }],
            },
            {
              kind: "calc",
              left: '"CCCCCAAAAA"',
              op: "==",
              right: "windows[5]",
              result: "True",
              verdict: "match",
              verdictText: "same 10 letters as i = 5",
            },
            { kind: "array", label: "res", values: ["AAAAACCCCC", "CCCCCAAAAA"], states: { 1: "found" } },
          ],
        },
        {
          title: "Return res",
          body:
            "The loop stops at `i = 22`, the last window. `res` holds exactly the two repeated sequences, in the order they were first duplicated.\n\nEvery window scans up to n stored strings - O(n²) comparisons of 10 characters each.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "res", values: ["AAAAACCCCC", "CCCCCAAAAA"], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: '["AAAAACCCCC", "CCCCCAAAAA"]', sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "seen-set",
      name: "Seen set",
      tagline: "One pass with a set: a window is a repeat exactly when the set already contains it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "seen, repeated = set(), set()",
        "for i in 0..n-10:",
        "    sub = s[i:i+10]",
        "    if sub in seen:",
        "        repeated.add(sub)",
        "    seen.add(sub)",
        "return list(repeated)",
      ],
      code: `def find_repeated_dna_sequences(s):
    seen, repeated = set(), set()
    for i in range(len(s) - 9):
        sub = s[i:i + 10]
        if sub in seen:
            repeated.add(sub)
        seen.add(sub)
    return list(repeated)`,
      steps: [
        {
          title: "i = 0: first window",
          body:
            "`sub = s[0:10] = AAAAACCCCC`. `seen` remembers every window met so far; it starts empty, and `repeated` collects the ones that come back.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 0, to: 9 },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "sub", value: '"AAAAACCCCC"' }] },
            { kind: "hash", label: "seen", entries: [], emptyHint: "empty" },
          ],
        },
        {
          title: "New → add to seen",
          body:
            "`sub in seen` is False, so nothing is repeated. The set grows to `{AAAAACCCCC}` - set lookups are O(1) on average, unlike the brute-force list scan.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 0, to: 9 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "sub in seen", value: "False", state: "muted" },
                { name: "repeated", value: "{}" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "AAAAACCCCC", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "i = 1..9: ten windows in seen",
          body:
            "The same two lines repeat: each window is looked up, missed, and stored. By `i = 9` the set holds all ten distinct windows from indices 0-9.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 9, to: 18 },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "AAAAACCCCC", value: "✓" },
                { key: "AAAACCCCCA", value: "✓" },
                { key: "AAACCCCCAA", value: "✓" },
                { key: "AACCCCCAAA", value: "✓" },
                { key: "ACCCCCAAAA", value: "✓" },
                { key: "CCCCCAAAAA", value: "✓" },
                { key: "CCCCAAAAAC", value: "✓" },
                { key: "CCCAAAAACC", value: "✓" },
                { key: "CCAAAAACCC", value: "✓" },
                { key: "CAAAAACCCC", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 10: cut AAAAACCCCC again",
          body:
            "Now `s[10:20]` spells `AAAAACCCCC` - the exact letters of window 0. The slice is computed first; the lookup comes next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 10, to: 19 },
              pointers: [{ name: "i", index: 10 }],
            },
            { kind: "vars", items: [{ name: "sub", value: '"AAAAACCCCC"' }, { name: "len", value: "10" }] },
          ],
        },
        {
          title: "Lookup hits → repeated.add",
          body:
            "`sub in seen` is True this time, so the window is recorded in `repeated`. The set row that matched is highlighted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 10, to: 19 },
              pointers: [{ name: "i", index: 10 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "AAAAACCCCC", value: "✓", state: "found" },
                { key: "AAAACCCCCA", value: "✓" },
                { key: "AAACCCCCAA", value: "✓" },
                { key: "AACCCCCAAA", value: "✓" },
                { key: "ACCCCCAAAA", value: "✓" },
                { key: "CCCCCAAAAA", value: "✓" },
                { key: "CCCCAAAAAC", value: "✓" },
                { key: "CCCAAAAACC", value: "✓" },
                { key: "CCAAAAACCC", value: "✓" },
                { key: "CAAAAACCCC", value: "✓" },
              ],
            },
            { kind: "hash", label: "repeated", entries: [{ key: "AAAAACCCCC", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "i = 16: CCCCCAAAAA hits too",
          body:
            "At `i = 16` the window is `CCCCCAAAAA`, stored back at `i = 5`. It joins `repeated` as well.\n\nAfter this, `seen.add(sub)` runs again for every window - a no-op for duplicates, which is exactly why the set stays small.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 16, to: 25 },
              pointers: [{ name: "i", index: 16 }],
            },
            {
              kind: "vars",
              items: [
                { name: "sub", value: '"CCCCCAAAAA"' },
                { name: "first seen at", value: "i = 5" },
              ],
            },
            {
              kind: "hash",
              label: "repeated",
              entries: [
                { key: "AAAAACCCCC", value: "✓" },
                { key: "CCCCCAAAAA", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the repeated set",
          body:
            "`list(repeated)` gives the two sequences (a set has no order, so the output order is arbitrary).\n\nEach of the n windows is cut once and looked up once - O(n) time, O(n) space for the stored windows.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "repeated",
              entries: [
                { key: "AAAAACCCCC", value: "✓", state: "found" },
                { key: "CCCCCAAAAA", value: "✓", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '["AAAAACCCCC", "CCCCCAAAAA"]', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "rolling-bitmask",
      name: "Rolling 2-bit window",
      tagline: "Encode each base as 2 bits and slide a single 20-bit integer instead of slicing strings.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "code = {A: 0, C: 1, G: 2, T: 3}",
        "mask = (1 << 20) - 1          # keeps the last 10 bases",
        "seen, repeated = set(), set()",
        "rolling = 0",
        "for i, ch in enumerate(s):",
        "    rolling = (rolling << 2 | code[ch]) & mask",
        "    if i >= 9:",
        "        if rolling in seen: repeated.add(s[i-9:i+1])",
        "        seen.add(rolling)",
        "return list(repeated)",
      ],
      code: `def find_repeated_dna_sequences(s):
    code = {"A": 0, "C": 1, "G": 2, "T": 3}
    mask = (1 << 20) - 1
    seen, repeated = set(), set()
    rolling = 0
    for i, ch in enumerate(s):
        rolling = ((rolling << 2) | code[ch]) & mask
        if i >= 9:
            if rolling in seen:
                repeated.add(s[i - 9:i + 1])
            seen.add(rolling)
    return list(repeated)`,
      steps: [
        {
          title: "Two bits per base",
          body:
            "There are only four letters, so each one fits in two bits: `A = 00`, `C = 01`, `G = 10`, `T = 11`.\n\nTen bases then need exactly 20 bits - the whole window can live in one integer instead of a string.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 0, to: 9 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              label: "code",
              items: [
                { name: "A", value: "00" },
                { name: "C", value: "01" },
                { name: "G", value: "10" },
                { name: "T", value: "11" },
              ],
            },
          ],
        },
        {
          title: "Ten bases → rolling = 341",
          body:
            "Each base shifts the number left by 2 and ORs its code. After the first ten letters of `AAAAACCCCC`: five A (`00`) then five C (`01`), so the bits are `00 00 00 00 00 01 01 01 01 01` = 341.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 0, to: 9 },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "vars",
              items: [
                { name: "rolling", value: "341" },
                { name: "bits", value: "00 00 00 00 00 01 01 01 01 01" },
              ],
            },
          ],
        },
        {
          title: "i = 9: store the first window",
          body:
            "`i >= 9` means the integer now holds a full 10-base window. 341 is not in `seen`, so it is added. `seen` stores integers - the window is shown next to each one for readability.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 0, to: 9 },
              pointers: [{ name: "i", index: 9 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "341", value: "AAAAACCCCC", state: "new" }] },
          ],
        },
        {
          title: "i = 10: shift in the next A",
          body:
            "The update is `(rolling << 2 | code[ch]) & mask`. For `ch = A`: `341 × 4 + 0 = 1364`, bits `00 00 00 00 01 01 01 01 01 00` - the window slid to `AAAACCCCCA` and the old first A fell off the left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 1, to: 10 },
              states: { 0: "out" },
              pointers: [{ name: "i", index: 10 }],
            },
            { kind: "calc", left: "341", op: "×4 +", right: "0", result: "1364" },
            { kind: "vars", items: [{ name: "rolling", value: "1364" }] },
          ],
        },
        {
          title: "i = 19: the mask drops the oldest base",
          body:
            "Fast-forward to `i = 19`. Just before it, `rolling` encoded `s[9:19] = CAAAAACCCC` = 262229. Slide in `s[19] = C` (`01`): `262229 × 4 + 1 = 1048917`, which needs 21 bits.\n\nThe mask `(1 << 20) - 1` keeps only the low 20 bits: `1048917 & 0xFFFFF = 341`. Those bits are exactly `AAAAACCCCC` again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 10, to: 19 },
              pointers: [{ name: "i", index: 19 }],
            },
            { kind: "calc", left: "262229", op: "×4 +", right: "1", result: "1048917" },
            {
              kind: "vars",
              items: [
                { name: "& mask", value: "341", state: "found" },
                { name: "bits", value: "00 00 00 00 00 01 01 01 01 01" },
              ],
            },
          ],
        },
        {
          title: "341 is already in seen",
          body:
            "The set lookup finds 341, stored at `i = 9`. No string comparison was needed - one integer probe answers \"have I seen this 10-mer?\".",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 10, to: 19 },
              pointers: [{ name: "i", index: 19 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "341", value: "AAAAACCCCC", state: "found" },
                { key: "1364", value: "AAAACCCCCA" },
                { key: "5456", value: "AAACCCCCAA" },
                { key: "21824", value: "AACCCCCAAA" },
                { key: "87296", value: "ACCCCCAAAA" },
                { key: "349184", value: "CCCCCAAAAA" },
                { key: "348161", value: "CCCCAAAAAC" },
                { key: "344069", value: "CCCAAAAACC" },
                { key: "327701", value: "CCAAAAACCC" },
                { key: "262229", value: "CAAAAACCCC" },
              ],
            },
            { kind: "vars", items: [{ name: "341 in seen", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Record AAAAACCCCC",
          body: "`repeated.add(s[10:20])` records the window. The slice is only built for the answer - the detection itself used the integer.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "repeated", entries: [{ key: "AAAAACCCCC", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "i = 25: CCCCCAAAAA repeats",
          body:
            "The same story later: `rolling` becomes 349184, which was stored at `i = 14` for `CCCCCAAAAA`. It is added to `repeated` too.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: DNA,
              window: { from: 16, to: 25 },
              pointers: [{ name: "i", index: 25 }],
            },
            {
              kind: "vars",
              items: [
                { name: "rolling", value: "349184" },
                { name: "first seen at", value: "i = 14" },
              ],
            },
            {
              kind: "hash",
              label: "repeated",
              entries: [
                { key: "AAAAACCCCC", value: "✓" },
                { key: "CCCCCAAAAA", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the answer",
          body:
            "`list(repeated)` gives the two sequences. Compared with slicing, the rolling version never builds a 10-character string per index - it updates one integer with a shift, an OR and a mask.\n\nThe key space is bounded by 2^20 possible windows, and each update is constant time: O(n) overall.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: '["AAAAACCCCC", "CCCCCAAAAA"]', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
