import type { Lesson } from "../../lib/types";

export const utf8Validation: Lesson = {
  question: 393,
  statement:
    "Given an integer array `data` representing the bytes of a UTF-8 encoded string, return `true` if it is a valid UTF-8 encoding, otherwise `false`. A character is 1-4 bytes: a lead byte (`0xxxxxxx`, `110xxxxx`, `1110xxxx` or `11110xxx`) followed by exactly the matching number of continuation bytes (`10xxxxxx`).",
  example: {
    input: "data = [197, 130, 1]",
    output: "true",
    explanation:
      "197 = 11000101 starts a 2-byte character, 130 = 10000010 is its continuation, and 1 = 00000001 is plain ASCII. [235, 140, 4] is invalid: 235 = 11101011 starts a 3-byte character, so the next two bytes must be continuations - but 4 = 00000100 is not.",
  },
  tags: ["Array", "Bit Manipulation"],
  approaches: [
    {
      id: "binary-strings",
      name: "Read the bits",
      tagline: "Turn every byte into its 8-bit string and match prefixes: 0, 110, 1110, 11110 or 10.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "need = 0",
        "for byte in data:",
        "    bits = 8-bit binary of byte",
        "    if need > 0:                     # a continuation must follow",
        '        bits must start with "10"; need -= 1',
        '    elif bits[0] == "0":              # ASCII: complete on its own',
        "        nothing follows",
        '    elif bits[:3] == "110": need = 1',
        '    elif bits[:4] == "1110": need = 2',
        '    elif bits[:5] == "11110": need = 3',
        '    else: return False               # "10..." or "11111..." cannot lead',
        "return need == 0",
      ],
      code: `def valid_utf8(data):
    need = 0
    for byte in data:
        bits = f"{byte:08b}"
        if need:
            if bits[:2] != "10":
                return False
            need -= 1
        elif bits[0] == "0":
            continue
        elif bits[:3] == "110":
            need = 1
        elif bits[:4] == "1110":
            need = 2
        elif bits[:5] == "11110":
            need = 3
        else:
            return False
    return need == 0`,
      steps: [
        {
          title: "need = 0 · meet the rules",
          body:
            "Every byte is either a lead or a continuation. A lead announces how many continuations must follow, and `need` counts the ones still owed.\n\nWe trace `data = [197, 130, 1]`, reading each byte as 8 bits from the left (shown under the cells).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              pointers: [{ name: "byte", index: 0 }],
              caption: "each byte as 8 bits, most significant bit first",
            },
            {
              kind: "hash",
              label: "byte patterns",
              entries: [
                { key: "0xxxxxxx", value: "ASCII · 1 byte" },
                { key: "110xxxxx", value: "2-byte lead · 1 cont." },
                { key: "1110xxxx", value: "3-byte lead · 2 cont." },
                { key: "11110xxx", value: "4-byte lead · 3 cont." },
                { key: "10xxxxxx", value: "continuation" },
              ],
            },
            { kind: "vars", items: [{ name: "need", value: "0" }] },
          ],
        },
        {
          title: "Byte 197 → 11000101",
          body:
            '`f"{byte:08b}"` pads the number to exactly 8 bits: 197 = 11000101.\n\nThe leftmost bits decide the role. Nothing is decided yet - we only have the bits.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "active" },
              pointers: [{ name: "byte", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "bits", value: "11000101" },
                { name: "need", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Prefix 110 → need = 1",
          body:
            "Compare the prefix with the lead patterns. `110...` matches the 2-byte form, so exactly one continuation is owed: `need = 1`.\n\nThe other patterns (`0`, `1110`, `11110`) do not match, and it is not a continuation either.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "active" },
              pointers: [{ name: "byte", index: 0 }],
            },
            { kind: "hash", label: "matched pattern", entries: [{ key: "110xxxxx", value: "2-byte lead", state: "found" }] },
            { kind: "vars", items: [{ name: "need", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Byte 130 → 10000010",
          body:
            "`need = 1`, so this byte can only be a continuation. Write its bits first: 130 = 10000010.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "byte", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "bits", value: "10000010" },
                { name: "need", value: "1" },
              ],
            },
          ],
        },
        {
          title: 'Starts with "10" ✓ → need = 0',
          body:
            "A continuation must begin with `10`, and `10000010` does. Consume it: `need` drops to 0, so the 2-byte character is complete.\n\nHad the prefix been different, the code would `return False` right here.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "bits[:2]", value: '"10" ✓', state: "found" },
                { name: "need", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Byte 1 → 00000001 → ASCII",
          body:
            "`need = 0`, so this byte starts a new character. Its first bit is 0: a complete 1-byte ASCII character, nothing follows.\n\n`continue` simply moves on to the next byte.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "byte", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "bits", value: "00000001" },
                { name: "need", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Contrast: [235, 140, 4] → false",
          body:
            "235 = 11101011 starts with `1110`, a 3-byte lead: `need = 2`. Then 140 = 10001100 is `10...` ✓, so `need = 1`.\n\nNow 4 = 00000100: `need` is still 1, so it must be a continuation - but its prefix is `00`, not `10`. Return False.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [235, 140, 4],
              indexLabels: ["11101011", "10001100", "00000100"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "byte", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "need", value: "1" },
                { name: "4 → prefix", value: '"00" ≠ "10"', state: "muted" },
              ],
            },
          ],
        },
        {
          title: "End: need == 0 → true",
          body:
            "All bytes consumed. The last character left nothing owed (`need = 0`), and every continuation belonged to a lead. `data` is valid UTF-8 → return True.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "[197, 130, 1] is valid UTF-8" },
          ],
        },
      ],
    },
    {
      id: "range-table",
      name: "Range table + chunk check",
      tagline: "The lead byte's numeric range tells the block length, then the whole block is validated at once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = 0",
        "while i < n:",
        "    b = data[i]",
        "    need = 0 if b < 0x80, 1 if 0xC0-0xDF, 2 if 0xE0-0xEF, 3 if 0xF0-0xF7",
        "    if no range matched: return False      # 0x80-0xBF, 0xF8-0xFF",
        "    chunk = data[i+1 : i+1+need]",
        "    if len(chunk) != need: return False",
        "    if any byte in chunk is not 10xxxxxx: return False",
        "    i += 1 + need",
        "return True",
      ],
      code: `def valid_utf8(data):
    i, n = 0, len(data)
    while i < n:
        b = data[i]
        if b < 0x80:
            need = 0
        elif 0xC0 <= b <= 0xDF:
            need = 1
        elif 0xE0 <= b <= 0xEF:
            need = 2
        elif 0xF0 <= b <= 0xF7:
            need = 3
        else:
            return False
        chunk = data[i + 1 : i + 1 + need]
        if len(chunk) != need or any((c & 0xC0) != 0x80 for c in chunk):
            return False
        i += 1 + need
    return True`,
      steps: [
        {
          title: "Walk blocks with i",
          body:
            "This version treats each character as a block: the lead byte at `i` says how long the block is, then the whole block is checked at once.\n\nRanges encode the patterns: `0x00-0x7F` ASCII, `0xC0-0xDF` 2-byte lead, `0xE0-0xEF` 3-byte lead, `0xF0-0xF7` 4-byte lead. `0x80-0xBF` and `0xF8-0xFF` can never lead.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [235, 140, 4],
              indexLabels: ["11101011", "10001100", "00000100"],
              pointers: [{ name: "i", index: 0 }],
              caption: "tracing the invalid example first",
            },
            {
              kind: "hash",
              label: "lead ranges",
              entries: [
                { key: "0x00-0x7F", value: "ASCII · 0 cont." },
                { key: "0xC0-0xDF", value: "2-byte · 1 cont." },
                { key: "0xE0-0xEF", value: "3-byte · 2 cont." },
                { key: "0xF0-0xF7", value: "4-byte · 3 cont." },
                { key: "0x80-0xBF", value: "continuation only" },
              ],
            },
          ],
        },
        {
          title: "235 = 0xEB → need = 2",
          body:
            "235 is 0xEB, which lies in `0xE0-0xEF` → a 3-byte lead, so `need = 2`. In bits, 235 = 11101011 indeed starts with `1110`.\n\nThe block is therefore 3 bytes long: lead + 2 continuations.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [235, 140, 4],
              indexLabels: ["11101011", "10001100", "00000100"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "b", value: "235 = 0xEB" },
                { name: "range", value: "0xE0-0xEF", state: "active" },
                { name: "need", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Slice the block: data[1:3]",
          body:
            "The continuation slice starts right after the lead: `data[i+1 : i+1+need]` = `data[1:3]` = `[140, 4]`.\n\nTake the slice first; validating its bytes comes next.",
          pseudoLine: 6,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [235, 140, 4],
              indexLabels: ["11101011", "10001100", "00000100"],
              states: { 0: "active", 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "chunk", value: "[140, 4]" },
                { name: "len(chunk)", value: "2 = need ✓" },
              ],
            },
          ],
        },
        {
          title: "140 & 0xC0 = 0x80 ✓",
          body:
            "A continuation matches `10xxxxxx`. The mask keeps only the top two bits: 140 = 10001100, and `10001100 & 11000000 = 10000000` = 0x80.\n\nThe first byte of the chunk passes.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [235, 140, 4],
              indexLabels: ["11101011", "10001100", "00000100"],
              states: { 0: "active", 1: "found", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              left: "140",
              op: "&",
              right: "0xC0",
              result: "0x80",
              verdict: "match",
              verdictText: "= 10xxxxxx ✓",
            },
          ],
        },
        {
          title: "4 & 0xC0 = 0x00 ✗ → false",
          body:
            "Second byte of the chunk: 4 = 00000100, and `00000100 & 11000000 = 00000000`, not 0x80. It is not a continuation.\n\n`any(...)` turns True, so the code returns False - the block was longer than its lead allowed.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [235, 140, 4],
              indexLabels: ["11101011", "10001100", "00000100"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "calc",
              left: "4",
              op: "&",
              right: "0xC0",
              result: "0x00",
              verdict: "too-small",
              verdictText: "≠ 0x80 · not a continuation",
            },
          ],
        },
        {
          title: "Same walk on [197, 130, 1] → true",
          body:
            "197 = 0xC5 is in `0xC0-0xDF` → `need = 1`; chunk `[130]` passes the mask; `i` jumps to 2. Then 1 < 0x80 → `need = 0` with an empty chunk, `i` becomes 3, and the loop ends.\n\nEvery block was exactly as long as its lead promised → return True.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "valid · the other example returns false" },
          ],
        },
      ],
    },
    {
      id: "continuation-counter",
      name: "Remaining-continuation counter",
      tagline: "One counter replaces every slice: a lead sets it, each continuation consumes it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "need = 0",
        "for byte in data:",
        "    if need == 0:",
        "        if byte >> 5 == 0b110: need = 1",
        "        elif byte >> 4 == 0b1110: need = 2",
        "        elif byte >> 3 == 0b11110: need = 3",
        "        elif byte >> 7: return False    # 10... or 11111... cannot lead",
        "    else:",
        "        if byte >> 6 != 0b10: return False",
        "        need -= 1",
        "return need == 0",
      ],
      code: `def valid_utf8(data):
    need = 0
    for byte in data:
        if need == 0:
            if byte >> 5 == 0b110:
                need = 1
            elif byte >> 4 == 0b1110:
                need = 2
            elif byte >> 3 == 0b11110:
                need = 3
            elif byte >> 7:
                return False
        else:
            if byte >> 6 != 0b10:
                return False
            need -= 1
    return need == 0`,
      steps: [
        {
          title: "need = 0 at the start",
          body:
            "The reference solution keeps one counter: how many continuations the current character still owes. `need = 0` means the next byte must begin a new character.\n\nNo slicing - each byte is consumed once, in order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
            },
            {
              kind: "hash",
              label: "lead patterns",
              entries: [
                { key: "110xxxxx", value: "need = 1" },
                { key: "1110xxxx", value: "need = 2" },
                { key: "11110xxx", value: "need = 3" },
                { key: "10xxxxxx", value: "continuation" },
              ],
            },
            { kind: "vars", items: [{ name: "need", value: "0" }] },
          ],
        },
        {
          title: "197 >> 5 = 6",
          body:
            "First the arithmetic: 197 = 11000101, and shifting right by 5 keeps the top three bits → `110` = 6.\n\nOnly after computing do we compare with 0b110.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "active" },
              pointers: [{ name: "byte", index: 0 }],
            },
            { kind: "calc", label: "top 3 bits", left: "197", op: ">>", right: "5", result: "6" },
            { kind: "vars", items: [{ name: "197", value: "11000101" }] },
          ],
        },
        {
          title: "6 == 0b110 → need = 1",
          body:
            "`0b110` is 6, so the first test matches: a 2-byte lead, one continuation owed. Set `need = 1`.\n\nIf it had failed, the code would try `>> 4` and then `>> 3` before rejecting the byte.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "197",
              op: ">>",
              right: "5",
              result: "6",
              verdict: "match",
              verdictText: "= 0b110 → 2-byte lead",
            },
            { kind: "vars", items: [{ name: "need", value: "1", state: "new" }] },
          ],
        },
        {
          title: "130 >> 6 = 2",
          body:
            "`need = 1`, so the byte must be a continuation. Compute the test: 130 = 10000010, top two bits → `10` = 2.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "byte", index: 1 }],
            },
            { kind: "calc", label: "top 2 bits", left: "130", op: ">>", right: "6", result: "2" },
          ],
        },
        {
          title: "2 == 0b10 ✓ → need = 0",
          body:
            "The continuation test passes, so consume one: `need -= 1` → 0. The 2-byte character is complete.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "130 >> 6", value: "2 = 0b10 ✓", state: "found" },
                { name: "need", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Byte 1: every shift is 0",
          body:
            "`need = 0` again, so try the lead tests on 1 = 00000001: `1 >> 5 = 0`, `1 >> 4 = 0`, `1 >> 3 = 0`, and `1 >> 7 = 0`.\n\nNo lead pattern matches and the high bit is 0 - plain ASCII, already complete. Nothing to do.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "byte", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "1 >> 5", value: "0" },
                { name: "1 >> 4", value: "0" },
                { name: "1 >> 3", value: "0" },
                { name: "1 >> 7", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Contrast: [235, 140, 4]",
          body:
            "235 >> 4 = 14 = `0b1110` → `need = 2`. Then 140 >> 6 = 2 ✓ → `need = 1`. Finally 4 >> 6 = 0 ≠ `0b10`, so the continuation check fails and the function returns False.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [235, 140, 4],
              indexLabels: ["11101011", "10001100", "00000100"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "byte", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "235 >> 4", value: "14 → need 2" },
                { name: "140 >> 6", value: "2 → need 1" },
                { name: "4 >> 6", value: "0 ≠ 0b10", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "End: need == 0 → true",
          body:
            "All bytes consumed and nothing is owed at the end, so `return need == 0` gives True.\n\nOne pass, one integer of state: O(n) time and O(1) extra space.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "data",
              values: [197, 130, 1],
              indexLabels: ["11000101", "10000010", "00000001"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
