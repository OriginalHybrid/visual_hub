import type { Lesson } from "../../lib/types";

export const deleteCharactersToMakeFancyString: Lesson = {
  question: 1957,
  statement:
    "A fancy string is a string where no three consecutive characters are equal. Given a string `s`, delete the minimum number of characters from `s` to make it fancy, and return the final string. The answer is unique.",
  example: {
    input: 's = "leeetcode"',
    output: '"leetcode"',
    explanation: "The run of three e's becomes a run of two: leeetcode -> leetcode.",
  },
  tags: ["String"],
  approaches: [
    {
      id: "restart-delete",
      name: "Delete a triple, restart",
      tagline: "Find any three equal neighbors, delete the third, and start the scan over.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "chars = list(s)",
        "while True:",
        "    find the first i with chars[i] == chars[i+1] == chars[i+2]",
        "    if found: delete chars[i+2] and restart the scan",
        '    else: return "".join(chars)',
      ],
      code: `def make_fancy(s):
    chars = list(s)
    while True:
        for i in range(len(chars) - 2):
            if chars[i] == chars[i+1] == chars[i+2]:
                del chars[i+2]
                break            # restart the scan
        else:
            return "".join(chars)`,
      steps: [
        {
          title: "Make the string editable",
          body:
            "Strings are immutable in Python, so the first move is copying the characters into a list we can delete from.\n\nThe scan will look at three neighboring tiles at a time - positions `i`, `i+1`, `i+2` - and the pointer starts at `i = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "len(chars)", value: "9" }] },
          ],
        },
        {
          title: "i = 0: l e e is not a triple",
          body:
            "Compare the window `chars[0..2]` = l, e, e. The chain `chars[i] == chars[i+1] == chars[i+2]` stops at the first mismatch: l ≠ e.\n\nNothing is deleted, and the loop moves `i` to the right.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "l == e", value: "false" }] },
          ],
        },
        {
          title: "i = 1: e e e is a triple",
          body:
            "Slide the window one step right: e, e, e. All three are equal, so the condition is true and the loop body runs.\n\nThis is the first triple in the string.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 1: "compare", 2: "compare", 3: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "e == e == e", value: "true" }] },
          ],
        },
        {
          title: "Delete the third e",
          body:
            "`del chars[i+2]` removes the tile at index 3. The list shrinks to 8 characters, everything to its right shifts one place left, and index 3 now holds `t`.\n\nThe surviving string is l e e t c o d e.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "len(chars)", value: "8" }] },
          ],
        },
        {
          title: "break → the scan restarts",
          body:
            "The `break` leaves the `for` loop, the `while` loop repeats, and a fresh scan starts again at `i = 0`.\n\nRestarting is what keeps this approach simple - and what makes it slow: every deletion can throw away all the scanning done so far.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "No triple left → return",
          body:
            'The second scan checks l-e-e, e-e-t, e-t-c, ... and finds nothing. When the `for` loop finishes without a `break`, the `else` branch runs and joins the list back into a string.\n\nThe result `"leetcode"` has no run longer than two, so it is fancy.',
          pseudoLine: 5,
          codeLine: 9,
          note: {
            kind: "warn",
            title: "Why this is O(n²)",
            text: "A string like aaaa...a deletes one character per full rescan: n + (n-1) + ... ≈ n²/2 comparisons in the worst case.",
          },
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            { kind: "answer", label: "return", value: '"leetcode"', sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "run-length",
      name: "Run-length groups",
      tagline: "Describe the string as runs of equal characters, then keep at most two per run.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "groups = []                    # [char, count] per run",
        "for ch in s:",
        "    if groups and groups[-1][0] == ch:",
        "        groups[-1][1] += 1      # extend the run",
        "    else:",
        "        groups.append([ch, 1]) # start a run",
        "return join of ch * min(count, 2)",
      ],
      code: `def make_fancy(s):
    groups = []
    for ch in s:
        if groups and groups[-1][0] == ch:
            groups[-1][1] += 1
        else:
            groups.append([ch, 1])
    return "".join(ch * min(cnt, 2) for ch, cnt in groups)`,
      steps: [
        {
          title: "First character starts a run",
          body:
            "A run is a maximal block of equal characters. We record one `[char, count]` entry per run, so `groups` starts empty and `l` opens the first run.\n\nThe table reads character → how many times it repeats in that run.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "l", value: "1", state: "new" }] },
          ],
        },
        {
          title: "e ≠ l → open a new run",
          body:
            "The next character is `e`. Compare it with the last run's character, `l`: they differ, so `e` cannot extend that run - append a new entry `[e, 1]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "l", value: "1" },
                { key: "e", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Second e extends the run",
          body:
            "Another `e`, and the last run is also `e` - so increment its count. Compute `1 + 1 = 2` and store it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "l", value: "1" },
                { key: "e", value: "2", state: "active" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Third e: count 3",
          body:
            "One more `e`: `2 + 1 = 3`. The run keeps its true length - it is trimmed only at the very end.\n\nThat way one rule, `min(count, 2)`, handles every run, no matter how long it grew.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "l", value: "1" },
                { key: "e", value: "3", state: "active" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "t closes the e run",
          body:
            "`t` differs from `e`, so a new run starts. Every character after this one is its own run too: c, o, d, e.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "ch", index: 4 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "l", value: "1" },
                { key: "e", value: "3" },
                { key: "t", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "All runs collected",
          body:
            "After the loop, `groups` holds l:1, e:3, t:1, c:1, o:1, d:1, e:1 (the two `e` rows are separate runs). The whole string is described by these counts.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "l", value: "1" },
                { key: "e", value: "3" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "o", value: "1" },
                { key: "d", value: "1" },
                { key: "e", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Keep at most two per run",
          body:
            "For each run emit `char * min(count, 2)`: l, ee, t, c, o, d, e. Runs of one or two pass through unchanged; the run of three becomes two.\n\nJoining gives `leetcode` - fancy, because no run is longer than two.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "kept",
              entries: [
                { key: "l", value: "1" },
                { key: "e", value: "2 of 3", state: "found" },
                { key: "t", value: "1" },
                { key: "c", value: "1" },
                { key: "o", value: "1" },
                { key: "d", value: "1" },
                { key: "e", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: '"leetcode"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "in-place-counter",
      name: "One pass, run counter (in place)",
      tagline: "Read with i, write with j, and skip a character whenever its run reaches three.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "cnt = j = 0                    # run length, write index",
        "for i, c in enumerate(s):",
        "    if i >= 1 and c == s[i-1]: cnt += 1",
        "    else: cnt = 1",
        "    if cnt < 3:",
        "        s[j] = c; j += 1",
        'return "".join(s[:j])',
      ],
      code: `def make_fancy(s):
    s = list(s)
    cnt = j = 0
    for i, c in enumerate(s):
        cnt = cnt + 1 if i >= 1 and c == s[i-1] else 1
        if cnt < 3:
            s[j] = c
            j += 1
    return "".join(s[:j])`,
      steps: [
        {
          title: "Two pointers, one counter",
          body:
            "`i` reads every character, `j` is the next slot to write, and `cnt` is the length of the current run. Because `j` never overtakes `i`, writing cannot clobber a character we still have to read.\n\nAll three start at 0.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "active" },
              pointers: [
                { name: "i (read)", index: 0 },
                { name: "j (write)", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "cnt", value: "0" }] },
          ],
        },
        {
          title: "i = 0: no previous char → cnt = 1",
          body:
            "For the first character there is no previous one, so the `else` branch sets `cnt = 1`. Since `1 < 3`, write `l` at slot `j = 0` and advance `j` to 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found" },
              pointers: [
                { name: "i (read)", index: 0 },
                { name: "j (write)", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "cnt", value: "1" }] },
          ],
        },
        {
          title: "i = 1: e differs → cnt = 1",
          body:
            "`s[1] = e` and `s[0] = l` differ, so the run restarts: `cnt = 1`. Write `e` at slot 1 and `j` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i (read)", index: 1 },
                { name: "j (write)", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "cnt", value: "1" }] },
          ],
        },
        {
          title: "i = 2: e equals e → cnt = 2",
          body:
            "Now `s[2]` equals `s[1]`, so the run grows: `cnt = 1 + 1 = 2`. Still under 3, so write `e` at slot 2.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "i (read)", index: 2 },
                { name: "j (write)", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "2 < 3 → write" },
          ],
        },
        {
          title: "i = 3: third e → cnt = 3",
          body:
            "Another `e`: `cnt = 2 + 1 = 3`. Now `cnt < 3` is false - do not write. `j` stays at 3, waiting for the next kept character.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "e", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              pointers: [
                { name: "i (read)", index: 3 },
                { name: "j (write)", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "2", op: "+", right: "1", result: "3", verdict: "too-big", verdictText: "3 < 3 is false → skip" },
          ],
        },
        {
          title: "i = 4: t overwrites the third e",
          body:
            "`t` differs from `e`, so `cnt = 1`. Write `t` at slot `j = 3` - exactly where the deleted e sat - then advance `j` to 4.\n\nThe gap between the read pointer and the write pointer is exactly the number of deleted characters.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "t", "c", "o", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              pointers: [
                { name: "i (read)", index: 4 },
                { name: "j (write)", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "cnt", value: "1" }] },
          ],
        },
        {
          title: "Done: return the first j characters",
          body:
            "The remaining characters c, o, d, e are all written, and `j` ends at 8. `s[:8]` is `leetcode` - the kept prefix of the rewritten list.\n\nOne pass and a constant number of extra variables: this is the reference solution.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["l", "e", "e", "t", "c", "o", "d", "e", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "muted" },
              pointers: [{ name: "j (end)", index: 8, tone: "mint" }],
              caption: "the trailing e at index 8 sits past j and is ignored",
            },
            { kind: "answer", label: "return", value: '"leetcode"', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
