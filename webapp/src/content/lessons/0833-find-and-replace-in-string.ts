import type { Lesson } from "../../lib/types";

export const findAndReplaceInString: Lesson = {
  question: 833,
  statement:
    "Given a 0-indexed string `s` and `k` replacement operations described by parallel arrays `indices`, `sources` and `targets`: if `sources[i]` occurs at `indices[i]` in the **original** string, replace that substring with `targets[i]`. Every operation is checked against the original string, so replacements never influence each other. Return the final string.",
  example: {
    input:
      's = "abcd", indices = [0, 2], sources = ["a", "cd"], targets = ["eee", "ffff"]',
    output: '"eeebffff"',
    explanation:
      '"a" matches at index 0 and "cd" matches at index 2, so "abcd" becomes "eee" + "b" + "ffff".',
  },
  tags: ["Array", "String", "Sorting"],
  approaches: [
    {
      id: "sort-splice",
      name: "Sort + splice",
      tagline:
        "Process operations from right to left so a splice never shifts a check that is still to come.",
      time: "O(m log m + m · n)",
      space: "O(n + m)",
      pseudocode: [
        "ops = sorted(zip(indices, sources, targets), reverse=True)",
        "for i, src, tgt in ops:",
        "    if s[i:i+len(src)] == src:",
        "        s = s[:i] + tgt + s[i+len(src):]",
        "return s",
      ],
      code: `def find_replace_string(s, indices, sources, targets):
    ops = sorted(zip(indices, sources, targets), reverse=True)
    for i, src, tgt in ops:
        if s[i:i + len(src)] == src:
            s = s[:i] + tgt + s[i + len(src):]
    return s`,
      steps: [
        {
          title: "Sort right to left",
          body:
            "Every operation must be judged against the **original** string. If we process from the largest index down, a splice at `i` only touches characters after `i`, so all remaining checks still read original characters.\n\nWith `indices = [0, 2]` the order is `2`, then `0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d"] },
            {
              kind: "hash",
              label: "ops (descending)",
              entries: [
                { key: "index 2", value: '"cd" → "ffff"' },
                { key: "index 0", value: '"a" → "eee"' },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "m", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 2: slice s[2:4]",
          body:
            'First operation: `i = 2`, `src = "cd"`. Read exactly `len(src) = 2` characters from that position: `s[2:4]`.\n\nNothing is replaced yet - the slice is only lined up against the source.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 3 },
              caption: 's[2:4] = "cd"',
            },
            {
              kind: "array",
              label: "src",
              chars: true,
              values: ["c", "d"],
              states: { 0: "compare", 1: "compare" },
            },
            {
              kind: "calc",
              label: "slice end = i + len(src)",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: '"cd"' },
                { name: "src", value: '"cd"' },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Match → splice in ffff",
          body:
            'The slice equals the source, so the `if` succeeds. Build the new string from three pieces: `s[:2] + "ffff" + s[4:]` = `"ab" + "ffff" + ""`.\n\nThe result is `"abffff"` - the original `cd` is gone.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "f", "f", "f", "f"],
              states: {
                0: "muted",
                1: "muted",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
              },
              pointers: [{ name: "i", index: 2 }],
              caption: "ab + ffff",
            },
            {
              kind: "vars",
              items: [
                { name: "s[:i]", value: '"ab"' },
                { name: "tgt", value: '"ffff"', state: "new" },
                { name: "s[i+len(src):]", value: '""' },
              ],
            },
          ],
        },
        {
          title: "i = 0: slice s[0:1]",
          body:
            'Next operation: `i = 0`, `src = "a"`. Because we went right to left, index 0 still holds the original `a`: `s[0:1] = "a"`.\n\nCompare: `"a" == "a"` - match.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "f", "f", "f", "f"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
              caption: 's[0:1] = "a"',
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: '"a"' },
                { name: "src", value: '"a"' },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Match → splice in eee",
          body:
            'Replace the range again: `s[:0] + "eee" + s[1:]` = `"" + "eee" + "bffff"`.\n\nFinal string: `"eeebffff"`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "e", "e", "b", "f", "f", "f", "f"],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "eee + bffff",
            },
            {
              kind: "vars",
              items: [
                { name: "s[:i]", value: '""' },
                { name: "tgt", value: '"eee"', state: "new" },
                { name: "s[i+len(src):]", value: '"bffff"' },
              ],
            },
          ],
        },
        {
          title: "Return s",
          body:
            'All operations are done: return `"eeebffff"`.\n\nEach splice copies the whole string and there are `m` of them, so after the sort the work is O(m·n) - the next approaches avoid the repeated copying.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"eeebffff"',
              sub: "two matches spliced right to left",
            },
          ],
        },
      ],
    },
    {
      id: "sorted-pieces",
      name: "Sorted pieces",
      tagline:
        "Scan operations left to right and collect output pieces instead of rewriting the string each time.",
      time: "O(m log m + n)",
      space: "O(n + m)",
      pseudocode: [
        "ops = sorted(zip(indices, sources, targets))",
        "out, prev = [], 0",
        "for i, src, tgt in ops:",
        "    if s[i:i+len(src)] == src:",
        "        out.append(s[prev:i] + tgt)",
        "        prev = i + len(src)",
        "out.append(s[prev:])",
        'return "".join(out)',
      ],
      code: `def find_replace_string(s, indices, sources, targets):
    ops = sorted(zip(indices, sources, targets))
    out, prev = [], 0
    for i, src, tgt in ops:
        if s[i:i + len(src)] == src:
            out.append(s[prev:i] + tgt)
            prev = i + len(src)
    out.append(s[prev:])
    return "".join(out)`,
      steps: [
        {
          title: "Sort left to right",
          body:
            'Same checks, but now we build the output instead of mutating `s`: operations run in ascending index order and `prev` marks the first original character not yet copied.\n\nOps: `(0, "a" → "eee")` then `(2, "cd" → "ffff")`. Nothing emitted yet: `out = []`, `prev = 0`.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d"] },
            {
              kind: "hash",
              label: "ops (ascending)",
              entries: [
                { key: "index 0", value: '"a" → "eee"' },
                { key: "index 2", value: '"cd" → "ffff"' },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "0" },
                { name: "out", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "i = 0: slice s[0:1]",
          body:
            'First operation starts at 0 with `src = "a"` (length 1): `s[0:1] = "a"`. It equals the source, so this operation applies.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
              caption: 's[0:1] = "a"',
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: '"a"' },
                { name: "src", value: '"a"' },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Emit eee",
          body:
            'Append the untouched gap and the target: `s[prev:i] + tgt` = `s[0:0] + "eee"` = `"" + "eee"`.\n\n`out` becomes `["eee"]`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "out",
              values: ["eee"],
              states: { 0: "found" },
              caption: "one piece so far",
            },
            { kind: "vars", items: [{ name: "gap s[0:0]", value: '""' }] },
          ],
        },
        {
          title: "prev = 0 + 1 = 1",
          body:
            "The source occupied `s[0:1]`, and those characters are now represented by the target. Advance past them: `prev = i + len(src) = 0 + 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "visited" },
              pointers: [{ name: "prev", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "1", state: "found" },
                { name: "out", value: '["eee"]' },
              ],
            },
          ],
        },
        {
          title: "i = 2: slice s[2:4]",
          body:
            'Second operation: `i = 2`, `src = "cd"`. Slice `s[2:4] = "cd"` - still original characters because nothing was mutated.\n\n`"cd" == "cd"` - applies.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "muted", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 3 },
              caption: 's[2:4] = "cd"',
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: '"cd"' },
                { name: "src", value: '"cd"' },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Emit "b" + "ffff"',
          body:
            'The gap between `prev = 1` and `i = 2` is the untouched `"b"`. Append it together with the target: `s[1:2] + "ffff"`.\n\n`out` becomes `["eee", "bffff"]`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 1: "compare", 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
              caption: "gap = s[1:2] = b",
            },
            {
              kind: "array",
              label: "out",
              values: ["eee", "bffff"],
              caption: "the second piece carries the gap",
            },
          ],
        },
        {
          title: "prev = 2 + 2 = 4",
          body: "The source `cd` covered two characters, so jump `prev` to `2 + 2 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "4", state: "found" },
                { name: "out", value: '["eee", "bffff"]' },
              ],
            },
          ],
        },
        {
          title: "Append the tail and join",
          body:
            'After the loop, `s[prev:] = s[4:] = ""` is appended, so no tail is lost. Join the pieces: `"eee" + "bffff"` = `"eeebffff"`.\n\nNo repeated copying - every character is emitted once: O(m log m + n).',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "out",
              values: ["eee", "bffff"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '"eeebffff"',
              sub: "join of the collected pieces",
            },
          ],
        },
      ],
    },
    {
      id: "index-map",
      name: "Index map",
      tagline:
        "Verify each source once, store the replacement under its start index, then walk the string once.",
      time: "O(n + total source length)",
      space: "O(n + m)",
      pseudocode: [
        "at = {}",
        "for i, src, tgt in zip(indices, sources, targets):",
        "    if s[i:i+len(src)] == src:",
        "        at[i] = (len(src), tgt)",
        "out, i = [], 0",
        "while i < len(s):",
        "    if i in at:",
        "        out.append(at[i][1])",
        "        i += at[i][0]",
        "    else:",
        "        out.append(s[i])",
        "        i += 1",
        'return "".join(out)',
      ],
      code: `def find_replace_string(s, indices, sources, targets):
    at = {}
    for i, src, tgt in zip(indices, sources, targets):
        if s[i:i + len(src)] == src:
            at[i] = (len(src), tgt)
    out, i = [], 0
    while i < len(s):
        if i in at:
            out.append(at[i][1])
            i += at[i][0]
        else:
            out.append(s[i])
            i += 1
    return "".join(out)`,
      steps: [
        {
          title: "Only record real matches",
          body:
            "Idea: precompute where replacements really happen, then walk `s` once. `at` maps a start index to `(length, target)`, but only for operations whose source truly matches.\n\nStart empty: `at = {}`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "at",
              entries: [],
              emptyHint: "no verified starts yet",
            },
          ],
        },
        {
          title: 'op 0: s[0:1] = "a" → match',
          body:
            'For `(i = 0, src = "a", tgt = "eee")` slice one character: `s[0:1] = "a"`. It equals the source.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
              caption: 's[0:1] = "a"',
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: '"a"' },
                { name: "src", value: '"a"' },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "at[0] = (1, eee)",
          body:
            'The match is verified, so record it under its start index: `at[0] = (len("a"), "eee") = (1, "eee")`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "found" },
            },
            {
              kind: "hash",
              label: "at",
              entries: [{ key: "0", value: '(1, "eee")', state: "new" }],
            },
          ],
        },
        {
          title: 'op 2: s[2:4] = "cd" → match',
          body:
            'Second op: `i = 2`, `src = "cd"`. Slice two characters: `s[2:4] = "cd"` - equal again.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
              caption: 's[2:4] = "cd"',
            },
            {
              kind: "calc",
              label: "slice end",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: '"cd"' },
                { name: "src", value: '"cd"' },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "at[2] = (2, ffff)",
          body:
            'Record it too: `at[2] = (2, "ffff")`. If a source had not matched, nothing would be stored for that index.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "at",
              entries: [
                { key: "0", value: '(1, "eee")' },
                { key: "2", value: '(2, "ffff")', state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: in at → hit",
          body:
            'Now walk the string with `i`. At `i = 0`, look up `0 in at`: it is there, with length 1 and target `"eee"`.\n\nThe stored length tells us how far to jump - no re-checking of the source.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "at",
              entries: [
                { key: "0", value: '(1, "eee")', state: "found" },
                { key: "2", value: '(2, "ffff")' },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "0 in at", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Emit eee, jump to 1",
          body:
            'Append the target and skip the characters it replaced: `out.append(at[0][1])` gives `["eee"]`, then `i += at[0][0]` → `i = 0 + 1 = 1`.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "next i", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "out", value: '["eee"]' },
                { name: "i", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: miss → copy b",
          body:
            'Look up `1 in at`: no key 1, so this character is not replaced. Copy it verbatim: `out.append(s[1])` adds `b`, and `i` advances to 2.',
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "at",
              entries: [
                { key: "0", value: '(1, "eee")' },
                { key: "2", value: '(2, "ffff")' },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "1 in at", value: "False", state: "muted" },
                { name: "out", value: '["eee", "b"]' },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 2: hit → emit ffff",
          body:
            'At `i = 2`, `at[2] = (2, "ffff")`: append the target and jump by its length: `i = 2 + 2 = 4`.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "at",
              entries: [
                { key: "0", value: '(1, "eee")' },
                { key: "2", value: '(2, "ffff")', state: "found" },
              ],
            },
            { kind: "calc", label: "next i", left: "2", op: "+", right: "2", result: "4" },
            {
              kind: "vars",
              items: [{ name: "out", value: '["eee", "b", "ffff"]' }],
            },
          ],
        },
        {
          title: "i = 4 → join",
          body:
            '`i = 4` is not `< len(s)`, so the loop ends. Join: `"eee" + "b" + "ffff"` = `"eeebffff"`.\n\nEach index is visited once and each source check costs its own length - O(n + total source length) time.',
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"eeebffff"',
              sub: "index map · O(n + m)",
            },
          ],
        },
      ],
    },
  ],
};
