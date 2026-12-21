import type { Lesson } from "../../lib/types";

export const encodeAndDecodeStrings: Lesson = {
  question: 271,
  statement:
    "Design an algorithm to encode a list of strings into a single string, and decode that string back into the original list. The strings may contain any characters, so the encoding has to be self-describing.",
  example: {
    input: 'strs = ["lint", "code", "love", "you"]',
    output: '["lint", "code", "love", "you"]',
    explanation: "decode(encode(strs)) must return the exact same list - order, content and empty strings included.",
  },
  tags: ["String", "Array", "Design", "Encoding"],
  approaches: [
    {
      id: "delimiter-join",
      name: "Delimiter join",
      tagline: "Glue the strings together with a special character, then split on it. Simple - until the data contains it.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'encode: return "#".join(strs)',
        'decode: return data.split("#")',
      ],
      code: `def encode(strs):
    return "#".join(strs)
def decode(data):
    return data.split("#")`,
      steps: [
        {
          title: "Glue the strings with a separator",
          body:
            "The simplest encoding: put a special character between the strings. Decoding is then a single `split`.\n\nIt works whenever the separator never appears inside a string - the catch we examine at the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["lint", "code", "love", "you"],
            },
            { kind: "vars", items: [{ name: "separator", value: '"#"' }] },
          ],
        },
        {
          title: "Encode: lint#code#love#you",
          body:
            "`join` inserts one `#` between neighbours - no `#` before the first string or after the last.\n\nThe result is one plain string.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["lint", "code", "love", "you"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              connectors: [
                { from: 0, to: 1, label: "#", tone: "amber" },
                { from: 1, to: 2, label: "#", tone: "amber" },
                { from: 2, to: 3, label: "#", tone: "amber" },
              ],
            },
            { kind: "vars", items: [{ name: "encoded", value: '"lint#code#love#you"', state: "new" }] },
          ],
        },
        {
          title: "Decode: split on # → 4 pieces",
          body:
            "`split(\"#\")` cuts wherever the separator appears. Four strings went in, four come out - the round trip is exact for this input.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "decoded",
              values: ["lint", "code", "love", "you"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "same list as the input",
            },
          ],
        },
        {
          title: "The flaw: # inside a string",
          body:
            'Any character can appear in the input. Encode `["a#b", "c"]` and the separator is indistinguishable from data: the result is `a#b#c`.\n\nDecoding splits it into `["a", "b", "c"]` - the original `"a#b"` is lost. There is a second bug: `[]` encodes to `""` and `"".split("#")` is `[""]`, so an empty list comes back as one empty string.',
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "Ambiguous by construction",
            text: "The separator is not marked in any way, so the decoder cannot tell a separator from a character that was already in the data.",
          },
          visual: [
            {
              kind: "array",
              label: "data = a#b#c",
              chars: true,
              values: ["a", "#", "b", "#", "c"],
              states: { 1: "compare", 3: "compare" },
              caption: "which # is a separator? Both look identical",
            },
            {
              kind: "array",
              label: "decoded",
              values: ["a", "b", "c"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              caption: "3 pieces instead of the original 2",
            },
          ],
        },
        {
          title: "Empty list: one empty string",
          body:
            'There is a second bug hiding in the same two lines: `[]` encodes to `""`, and `"".split("#")` returns `[""]` - a list with one empty string.\n\nSo even without any `#` in the data, `decode(encode(strs)) != strs` for the empty list.',
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "strs", value: "[]" },
                { name: 'encode(strs)', value: '""' },
                { name: 'decode("")', value: '[""]', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Round trip for the example",
          body:
            "For the given input the naive codec returns the list unchanged - but the failure above is exactly why the real question asks for a format that cannot be confused.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "decoded",
              values: ["lint", "code", "love", "you"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["lint", "code", "love", "you"]',
              sub: "works only when # never appears",
            },
          ],
        },
      ],
    },
    {
      id: "fixed-width-prefix",
      name: "Fixed-width length prefix",
      tagline: "Put an 8-digit hex length in front of every string. The decoder reads 8 characters, then exactly that many.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "encode(strs):",
        "    parts = []",
        "    for s in strs:",
        "        parts.append(hex8(len(s)) + s)",
        '    return "".join(parts)',
        "decode(data):",
        "    strs, i = [], 0",
        "    while i < len(data):",
        "        length = int(data[i:i+8], 16)",
        "        strs.append(data[i+8 : i+8+length])",
        "        i += 8 + length",
        "    return strs",
      ],
      code: `def encode(strs):
    parts = []
    for s in strs:
        parts.append(f"{len(s):08x}" + s)
    return "".join(parts)
def decode(data):
    strs = []
    i = 0
    while i < len(data):
        length = int(data[i:i + 8], 16)
        strs.append(data[i + 8:i + 8 + length])
        i += 8 + length
    return strs`,
      steps: [
        {
          title: "A header before every payload",
          body:
            "The separator approach fails because data can look like a separator. Fix it by stating the length up front - a length is a number, and the decoder reads exactly that many characters afterwards, whatever they are.\n\nUse a fixed 8 hex digits for the header: 16^8 - 1 covers any realistic string, and a constant width means the decoder always knows where the header ends.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "strs", values: ["lint", "code", "love", "you"] },
            {
              kind: "vars",
              items: [
                { name: "header", value: "8 hex digits" },
                { name: "max length", value: "16^8 − 1" },
              ],
            },
          ],
        },
        {
          title: "len(lint) = 4 → header 00000004",
          body:
            'Compute the length first: `len("lint") = 4`. Then format it as 8 zero-padded hex digits: decimal 4 is hex 4, so `00000004`.',
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["lint", "code", "love", "you"],
              states: { 0: "active" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: 'len("lint")', value: "4" },
                { name: "header", value: '"00000004"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Append header + payload",
          body:
            '`parts.append("00000004" + "lint")` produces the record `00000004lint`.\n\nThe header is always 8 characters, so the payload starts at offset 8 - no searching needed.',
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["00000004", "lint"],
              indexLabels: ["header", "payload"],
              states: { 0: "active", 1: "visited" },
            },
          ],
        },
        {
          title: "All four records",
          body:
            'Repeat: each string contributes 8 header characters plus itself. The full encoded string is `00000004lint00000004code00000004love00000003you`, 47 characters.\n\nNotice `00000003` for `"you"` - the header tracks the actual length.',
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: ["00000004", "lint", "00000004", "code", "00000004", "love", "00000003", "you"],
              indexLabels: ["hdr", "data", "hdr", "data", "hdr", "data", "hdr", "data"],
              caption: "header, payload, header, payload, ...",
            },
            { kind: "vars", items: [{ name: "len(encoded)", value: "47" }] },
          ],
        },
        {
          title: "Decode: read the first header",
          body:
            'Start at `i = 0` and take the first 8 characters: `data[0:8] = "00000004"`.\n\nParse it as hex: `int("00000004", 16) = 4`. The length is computed before anything is sliced.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: ["00000004", "lint", "00000004", "code", "00000004", "love", "00000003", "you"],
              window: { from: 0, to: 0 },
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: 'data[0:8]', value: '"00000004"' },
                { name: "length", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Slice exactly 4 chars: lint",
          body:
            '`data[8:12]` is exactly the payload: `"lint"`. The decoder never looks for a delimiter - it trusts the length.',
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: ["00000004", "lint", "00000004", "code", "00000004", "love", "00000003", "you"],
              window: { from: 1, to: 1 },
              states: { 0: "found", 1: "found" },
            },
            { kind: "array", label: "strs", values: ["lint"], states: { 0: "active" } },
          ],
        },
        {
          title: "Advance i = 8 + 4 = 12",
          body:
            "Skip the header and the payload: `i += 8 + length` → `0 + 8 + 4 = 12`.\n\nIndex 12 is the next header, so the loop can repeat.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: ["00000004", "lint", "00000004", "code", "00000004", "love", "00000003", "you"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "8", op: "+", right: "4", result: "12" },
            { kind: "vars", items: [{ name: "i", value: "12", state: "new" }] },
          ],
        },
        {
          title: "Next: code, then love",
          body:
            'At `i = 12`: header `00000004` → `"code"` → `i = 24`. At `i = 24`: header `00000004` → `"love"` → `i = 36`.\n\nSame three moves every time: read 8, parse, slice.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: ["00000004", "lint", "00000004", "code", "00000004", "love", "00000003", "you"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "24", op: "+", right: "8 + 4", result: "36" },
            { kind: "array", label: "strs", values: ["lint", "code", "love"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Last record: you → i = 47 = end",
          body:
            'At `i = 36`: header `00000003` → length 3 → payload `"you"` → `i = 36 + 8 + 3 = 47`.\n\n`47 == len(data)`, so the while loop stops with all four strings decoded.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: ["00000004", "lint", "00000004", "code", "00000004", "love", "00000003", "you"],
              states: { 6: "found", 7: "found" },
            },
            { kind: "calc", left: "36", op: "+", right: "8 + 3", result: "47" },
            { kind: "vars", items: [{ name: "i", value: "47 = len(data)", state: "found" }] },
          ],
        },
        {
          title: "Return the original list",
          body:
            "Decoding reproduced the input exactly - and this time it would also survive `#`, digits, spaces or any other character inside the strings.\n\nThe price: 8 extra characters for every string, even tiny ones.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["lint", "code", "love", "you"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["lint", "code", "love", "you"]',
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "length-hash-prefix",
      name: "Length + # prefix",
      tagline: "Write the length in decimal, then #, then the payload. Exactly as wide as needed, and any character is safe.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'encode: return "".join(len(s) + "#" + s for s in strs)',
        "decode(data):",
        "    strs, i = [], 0",
        "    while i < len(data):",
        "        j = i",
        '        while data[j] != "#": j += 1',
        "        length = int(data[i:j])",
        "        strs.append(data[j+1 : j+1+length])",
        "        i = j + 1 + length",
        "    return strs",
      ],
      code: `def encode(strs):
    return "".join(f"{len(s)}#{s}" for s in strs)
def decode(data):
    strs = []
    i = 0
    while i < len(data):
        j = i
        while data[j] != "#":
            j += 1
        length = int(data[i:j])
        strs.append(data[j + 1:j + 1 + length])
        i = j + 1 + length
    return strs`,
      steps: [
        {
          title: "Length, marker, payload",
          body:
            'Fixed 8-digit headers work but waste 8 characters per string. Shrink the header to the number itself and use `#` only to mark where the number ends: `4#lint`.\n\nThe decoder reads digits until `#`, knows the length, and takes exactly that many characters. The prefix is decimal and only as wide as needed.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "strs", values: ["lint", "code", "love", "you"] },
            {
              kind: "vars",
              items: [
                { name: "format", value: '"len(s)#s"' },
                { name: "example", value: '"4#lint"' },
              ],
            },
          ],
        },
        {
          title: "Encode lint: 4#lint",
          body:
            '`len("lint") = 4`, so the record is `"4" + "#" + "lint"`.\n\nOne digit instead of eight characters - the marker tells the decoder where the digits stop.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "record",
              chars: true,
              values: ["4", "#", "l", "i", "n", "t"],
              states: { 0: "active", 1: "active" },
              caption: "length digits, marker, payload",
            },
          ],
        },
        {
          title: "All four: 4#lint4#code4#love3#you",
          body:
            "Concatenate the records with nothing between them - each record knows its own size.\n\nTotal 23 characters, versus 47 for the fixed-width version.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: ["4#lint", "4#code", "4#love", "3#you"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "len(encoded)", value: "23" }] },
          ],
        },
        {
          title: "Decode: scan j to the first #",
          body:
            'Set `i = 0` and `j = i = 0`. While `data[j] != "#"`, increment j: `data[0] = "4"` is not `#`, so `j = 1`; `data[1] = "#"` stops the scan.\n\n`j` now points at the marker right after the digits.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "data",
              chars: true,
              values: ["4", "#", "l", "i", "n", "t"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "length = int(4) = 4",
          body:
            'The digits are `data[i:j] = data[0:1] = "4"`, so `length = int("4") = 4`.\n\nThe `#` itself is not part of the number.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "data",
              chars: true,
              values: ["4", "#", "l", "i", "n", "t"],
              window: { from: 0, to: 0 },
              states: { 0: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "data[0:1]", value: '"4"' },
                { name: "length", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Payload = data[2:6] = lint",
          body:
            'The payload starts right after `#`, at `j + 1 = 2`, and is exactly `length = 4` characters long: `data[2:6] = "lint"`.\n\nAppend it to the result.',
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "data",
              chars: true,
              values: ["4", "#", "l", "i", "n", "t"],
              window: { from: 2, to: 5 },
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "array", label: "strs", values: ["lint"], states: { 0: "active" } },
          ],
        },
        {
          title: "Next record starts at i = 6",
          body:
            "`i = j + 1 + length = 1 + 1 + 4 = 6`, which is exactly the start of `4#code`.\n\nNo character of the payload was ever inspected while decoding.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1 + 4", result: "6" },
            { kind: "vars", items: [{ name: "i", value: "6", state: "new" }] },
          ],
        },
        {
          title: "# inside a string is just data",
          body:
            'Encode `["a#b"]` → `"3#a#b"`. The scan stops at index 1 - the first `#`, immediately after the digit - and `length = 3`.\n\nSlice `data[2:5]` = `"a#b"`: the second `#` sits inside the slice and is never treated as a marker.',
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why this cannot be fooled",
            text: "The marker is only ever read right after the length digits, and the payload is skipped by length - so a # in the payload is invisible to the parser.",
          },
          visual: [
            {
              kind: "array",
              label: "data",
              chars: true,
              values: ["3", "#", "a", "#", "b"],
              window: { from: 2, to: 4 },
              states: { 1: "compare", 3: "muted" },
              caption: "the first # is the marker; the second is payload",
            },
          ],
        },
        {
          title: "Last record: you → i = 23 = end",
          body:
            'At `i = 18`: digits `3`, marker at 19, `length = 3`, payload `data[20:23] = "you"`, and `i = 19 + 1 + 3 = 23`.\n\n`23 == len(data)` - the loop ends with all four strings decoded.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "encoded",
              values: ["4#lint", "4#code", "4#love", "3#you"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", left: "19", op: "+", right: "1 + 3", result: "23" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "23" },
                { name: "len(data)", value: "23", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the original list",
          body:
            "Both directions are a single left-to-right pass: O(n) time and O(n) space for the encoded string. The length prefix makes every character safe - no escaping needed.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["lint", "code", "love", "you"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["lint", "code", "love", "you"]',
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
