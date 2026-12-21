import type { Lesson } from "../../lib/types";

export const minimumUniqueWordAbbreviation: Lesson = {
  question: 411,
  statement:
    "A string can be abbreviated by replacing runs of letters with their lengths - `word` becomes `w3`, `1o2`, `4`, and so on (adjacent runs merge into one number). Given a `target` string and a `dictionary`, return the **shortest** abbreviation of `target` that does not match any word in `dictionary`. A word matches an abbreviation when it has the same length and agrees on every kept letter.",
  example: {
    input: 'target = "apple", dictionary = ["blade"]',
    output: '"a4"',
    explanation:
      '"a4" keeps only the a at index 0, and "blade" starts with b, so it cannot match. The shorter "5" would match every 5-letter word, including "blade".',
  },
  tags: ["String", "Backtracking", "Bit Manipulation"],
  approaches: [
    {
      id: "try-every-abbreviation",
      name: "Try every abbreviation",
      tagline: "One bit per letter: keep it or abbreviate it. Build all 2ⁿ abbreviations and keep the shortest unique one.",
      time: "O(d · n · 2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "best = target",
        "for mask in 0 .. 2^n - 1:",
        "    abbr = build abbreviation from mask",
        "    if len(abbr) >= len(best): skip",
        "    kept = positions where mask has a 1",
        "    if no dictionary word matches abbr:",
        "        best = abbr",
        "return best",
      ],
      code: `def min_abbreviation(target, dictionary):
    n, best = len(target), target
    for mask in range(1 << n):
        parts, run = [], 0
        for i in range(n):
            if mask >> i & 1:
                if run: parts.append(str(run)); run = 0
                parts.append(target[i])
            else:
                run += 1
        if run: parts.append(str(run))
        abbr = "".join(parts)
        if len(abbr) >= len(best):
            continue
        kept = [i for i in range(n) if mask >> i & 1]
        if all(len(w) != n or any(w[i] != target[i] for i in kept)
               for w in dictionary):
            best = abbr
    return best`,
      steps: [
        {
          title: "5 letters → 32 masks",
          body:
            "Every abbreviation of `target` is described by a bitmask: bit `i` set means **keep** letter `i`, clear means **abbreviate** it. With n = 5 there are 2⁵ = 32 masks, and `best` starts as the full word (length 5).\n\nThe loop simply tries them all and remembers the shortest one that no dictionary word matches.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["a", "p", "p", "l", "e"] },
            { kind: "vars", items: [{ name: "n", value: "5" }, { name: "masks", value: "2⁵ = 32" }, { name: "best", value: "'apple'" }] },
          ],
        },
        {
          title: "mask = 0 → build '5'",
          body:
            "All bits clear, so every letter is abbreviated: `run` grows 1 → 2 → 3 → 4 → 5 and is flushed once at the end → `\"5\"`.\n\nNo letter survives.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["a", "p", "p", "l", "e"], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" } },
            { kind: "vars", items: [{ name: "run", value: "5" }, { name: "abbr", value: "'5'", state: "found" }] },
          ],
        },
        {
          title: "'5' matches blade → reject",
          body:
            "`kept` is empty, so there is no letter where \"blade\" could disagree - and it has the right length. It **matches**, so this abbreviation is ambiguous and `best` is untouched.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["a", "p", "p", "l", "e"], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" } },
            { kind: "hash", label: "dictionary", entries: [{ key: "blade", value: "length 5 · matches '5'", state: "found" }] },
            { kind: "vars", items: [{ name: "kept", value: "[]" }, { name: "letters checked", value: "none" }, { name: "unique?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "mask = 1 → build 'a4'",
          body:
            "Bit 0 set: keep `a`, then abbreviate the remaining 4 letters → `run = 4` flushes at the end → `\"a4\"`.\n\nLength 2 is already shorter than `best` (5), so the uniqueness check runs.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["a", "p", "p", "l", "e"], states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" } },
            { kind: "vars", items: [{ name: "run", value: "4" }, { name: "abbr", value: "'a4'", state: "found" }, { name: "len(abbr) < len(best)", value: "2 < 5", state: "found" }] },
          ],
        },
        {
          title: "Compare 'a4' with blade",
          body:
            "The kept positions are `[0]`. Compare letter by letter there: `target[0] = 'a'` but `blade[0] = 'b'` - they differ.\n\nA difference on a kept position means \"blade\" cannot match `a4`, so the abbreviation is unique.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["a", "p", "p", "l", "e"], states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted", 4: "muted" } },
            {
              kind: "vars",
              label: "kept = [0]",
              items: [
                { name: "target[0]", value: "'a'" },
                { name: "blade[0]", value: "'b'" },
                { name: "differ?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unique → best = 'a4'",
          body:
            "Every dictionary word is excluded by some kept position, so `best` becomes `\"a4\"`. From now on only abbreviations shorter than 2 can beat it - and only `\"5\"` is that short.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["a", "p", "p", "l", "e"], states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "out" } },
            { kind: "vars", items: [{ name: "best", value: "'a4'", state: "found" }, { name: "best length", value: "2" }] },
          ],
        },
        {
          title: "mask = 16 → '4e' matches",
          body:
            "Keeping only the final `e` builds `\"4e\"` - also length 2. But `kept = [4]` and `blade[4] = 'e'` equals `target[4]`.\n\nNo kept position disagrees, so \"blade\" matches and `\"4e\"` is rejected.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["a", "p", "p", "l", "e"], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "compare" } },
            {
              kind: "vars",
              label: "mask = 16 · kept = [4]",
              items: [
                { name: "blade[4]", value: "'e'" },
                { name: "target[4]", value: "'e'" },
                { name: "differ?", value: "no", state: "muted" },
                { name: "abbr '4e'", value: "rejected", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 'a4'",
          body:
            "All 32 masks are scanned. The only abbreviation shorter than `\"a4\"` is `\"5\"`, which was ambiguous, so `\"a4\"` is the answer.\n\nThe work per mask is O(n + d·n) - fine for small n, but 2ⁿ grows fast.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "length 2 candidates", entries: [{ key: "a4", value: "unique", state: "found" }, { key: "4e", value: "matches blade", state: "muted" }] },
            { kind: "answer", label: "return", value: '"a4"', sub: "shortest unique abbreviation" },
          ],
        },
      ],
    },
    {
      id: "diff-masks",
      name: "Diff masks",
      tagline: "Precompute where each dictionary word differs from target - then uniqueness is one bitwise AND.",
      time: "O((d + n) · 2ⁿ)",
      space: "O(d)",
      pseudocode: [
        "diffs = [diff mask of every same-length word]",
        "if diffs is empty: return str(n)",
        "best = target",
        "for mask in 0 .. 2^n - 1:",
        "    abbr = build abbreviation from mask",
        "    if (d & mask) for every d and len(abbr) < len(best):",
        "        best = abbr",
        "return best",
      ],
      code: `def min_abbreviation(target, dictionary):
    n = len(target)
    diffs = [sum(1 << i for i, c in enumerate(w) if c != target[i])
             for w in dictionary if len(w) == n]
    if not diffs:
        return str(n)
    best = target
    for mask in range(1 << n):
        abbr, run = [], 0
        for i in range(n):
            if mask >> i & 1:
                if run: abbr.append(str(run)); run = 0
                abbr.append(target[i])
            else:
                run += 1
        if run: abbr.append(str(run))
        abbr = "".join(abbr)
        if all(d & mask for d in diffs) and len(abbr) < len(best):
            best = abbr
    return best`,
      steps: [
        {
          title: "Where does blade differ?",
          body:
            "For each dictionary word of the same length, record the positions where it differs from `target` as a bitmask.\n\n`a≠b`, `p≠l`, `p≠a`, `l≠d`, but `e=e` → bits 0, 1, 2, 3 are set and bit 4 is not: `diffs = [15]` (binary `01111`).",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "target vs blade",
              rows: [
                ["a", "p", "p", "l", "e"],
                ["b", "l", "a", "d", "e"],
                [1, 1, 1, 1, 0],
              ],
              states: { "2,0": "found", "2,1": "found", "2,2": "found", "2,3": "found", "2,4": "muted" },
              caption: "bottom row: 1 = differs → bit set",
            },
            { kind: "vars", items: [{ name: "diff", value: "0b01111 = 15", state: "found" }] },
          ],
        },
        {
          title: "diffs is not empty",
          body:
            "If no dictionary word had the same length, every abbreviation would already be unique and the answer would be `str(n)` = `\"5\"`.\n\nHere `diffs = [15]`, so we must actually search.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "diffs", value: "[15]" }, { name: "early return?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "mask = 0: 15 & 0 = 0",
          body:
            "`mask = 0` builds `\"5\"`. The validity test is `d & mask` for every diff mask: `15 & 0 = 0`.\n\nZero is falsy - the mask has no kept bit that could distinguish \"blade\", so `\"5\"` is rejected.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "validity check", left: "15", op: "&", right: "0", result: "0" },
            { kind: "vars", items: [{ name: "abbr", value: "'5'" }, { name: "non-zero?", value: "no → reject", state: "muted" }] },
          ],
        },
        {
          title: "mask = 1: 15 & 1 = 1",
          body:
            "`mask = 1` builds `\"a4\"`. Now `15 & 1 = 1`, a non-zero result: the kept bit 0 is exactly a position where \"blade\" differs.\n\nThen the second condition: `len(\"a4\") = 2 < len(\"apple\") = 5`.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "validity check", left: "15", op: "&", right: "1", result: "1", verdict: "match", verdictText: "non-zero → no word matches" },
            { kind: "vars", items: [{ name: "len('a4')", value: "2" }, { name: "len(best)", value: "5" }, { name: "shorter?", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Both conditions → best = 'a4'",
          body: "The mask hits every diff and the abbreviation is shorter, so `best = \"a4\"`.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["a", "p", "p", "l", "e"], states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "out" } },
            { kind: "vars", items: [{ name: "best", value: "'a4'", state: "found" }] },
          ],
        },
        {
          title: "mask = 16: 15 & 16 = 0",
          body:
            "Keeping only `e` builds `\"4e\"` - length 2 again. But `15 & 16 = 0`, because bit 4 is the one position where \"blade\" already agrees.\n\nThe `and` short-circuits: no length comparison is needed, the mask is invalid.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "validity check", left: "15", op: "&", right: "16", result: "0" },
            { kind: "vars", items: [{ name: "abbr", value: "'4e'" }, { name: "non-zero?", value: "no → reject", state: "muted" }] },
          ],
        },
        {
          title: "mask = 3: valid but not shorter",
          body:
            "`mask = 3` keeps `a` and `p` → `\"ap3\"`. `15 & 3 = 3` is non-zero, so it is valid - but length 3 is not less than 2, so `best` stays.\n\nBoth halves of the `and` matter.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "validity check", left: "15", op: "&", right: "3", result: "3", verdict: "match", verdictText: "non-zero → valid" },
            { kind: "vars", items: [{ name: "len('ap3')", value: "3" }, { name: "len(best)", value: "2" }, { name: "shorter?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "Return 'a4'",
          body:
            "Each dictionary word is reduced to one integer, so checking all of them is a handful of AND operations instead of letter comparisons. The enumeration is still 2ⁿ masks, giving O((d + n) · 2ⁿ).",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            { kind: "hash", label: "valid masks seen", entries: [{ key: "1 → a4", value: "unique · length 2", state: "found" }, { key: "3 → ap3", value: "valid · length 3", state: "muted" }, { key: "16 → 4e", value: "invalid", state: "muted" }] },
            { kind: "answer", label: "return", value: '"a4"', sub: "O((d + n) · 2ⁿ) time · O(d) space" },
          ],
        },
      ],
    },
  ],
};
