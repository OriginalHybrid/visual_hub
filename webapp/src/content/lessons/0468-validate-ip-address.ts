import type { Lesson } from "../../lib/types";

export const validateIPAddress: Lesson = {
  question: 468,
  statement:
    'Given a string `queryIP`, return `"IPv4"` if it is a valid IPv4 address, `"IPv6"` if it is a valid IPv6 address, or `"Neither"` otherwise. IPv4 is four decimal parts 0-255 with no leading zeros; IPv6 is eight colon-separated groups of 1-4 hex digits.',
  example: {
    input: 'queryIP = "172.16.254.1"',
    output: '"IPv4"',
    explanation: "Four dot-separated blocks: all digits, each 0-255, and none has a leading zero.",
  },
  tags: ["String"],
  approaches: [
    {
      id: "split-and-check",
      name: "Split and check",
      tagline: "Split on dots; if there are four blocks, test each one. Otherwise split on colons and test eight hex groups.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "blocks = queryIP.split('.')",
        "if len(blocks) == 4:",
        "    for b in blocks:",
        "        if not b.isdigit() or not 0 <= int(b) <= 255: return \"Neither\"",
        "        if b[0] == '0' and len(b) > 1: return \"Neither\"",
        "    return \"IPv4\"",
        "blocks = queryIP.split(':')",
        "if len(blocks) == 8:",
        "    for b in blocks:",
        "        if not 1 <= len(b) <= 4 or not all hex: return \"Neither\"",
        "    return \"IPv6\"",
        "return \"Neither\"",
      ],
      code: `def valid_ip_address(query_ip):
    blocks = query_ip.split(".")
    if len(blocks) == 4:
        for b in blocks:
            if not b.isdigit() or not 0 <= int(b) <= 255:
                return "Neither"
            if b[0] == "0" and len(b) > 1:
                return "Neither"
        return "IPv4"
    blocks = query_ip.split(":")
    if len(blocks) == 8:
        for b in blocks:
            if not 1 <= len(b) <= 4 or not all(c in "0123456789abcdefABCDEF" for c in b):
                return "Neither"
        return "IPv6"
    return "Neither"`,
      steps: [
        {
          title: "Split on dots: 4 blocks",
          body:
            '`"172.16.254.1".split(\'.\')` gives `["172", "16", "254", "1"]`. Exactly 4 blocks means the string could be IPv4 - now every block must pass two tests.\n\nIf the split did not produce 4 blocks, the code would fall through to the colon branch instead.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "blocks", values: ["172", "16", "254", "1"] },
            {
              kind: "vars",
              items: [
                { name: "blocks", value: "4" },
                { name: "family", value: "IPv4 candidate" },
              ],
            },
          ],
        },
        {
          title: "Block 172: value in range",
          body:
            '`"172".isdigit()` is True, so the second half of the test runs: `0 <= 172 <= 255`.\n\n172 is inside - this block is fine so far.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "blocks",
              values: ["172", "16", "254", "1"],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "172",
              op: "≤",
              right: "255",
              result: "True",
              verdict: "match",
              verdictText: "inside 0..255",
            },
            {
              kind: "vars",
              items: [
                { name: "b", value: '"172"' },
                { name: "isdigit()", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Block 172: no leading zero",
          body:
            '`b[0] == \'0\'` is False, so the leading-zero rule does not fire. It only rejects blocks like `"0172"` - a single `"0"` is allowed.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "blocks",
              values: ["172", "16", "254", "1"],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              left: "'1'",
              op: "==",
              right: "'0'",
              result: "False",
              verdictText: "first char is not 0 → keep",
            },
          ],
        },
        {
          title: "Block 16 passes",
          body:
            "Next block: `16` is all digits and `16 ≤ 255`, and its first character is `'1'`, not `'0'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "blocks",
              values: ["172", "16", "254", "1"],
              states: { 0: "found", 1: "active" },
            },
            { kind: "calc", left: "16", op: "≤", right: "255", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Block 254 passes",
          body: "`254` is the largest block here - still `≤ 255`, and no leading zero.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "blocks",
              values: ["172", "16", "254", "1"],
              states: { 0: "found", 1: "found", 2: "active" },
            },
            { kind: "calc", left: "254", op: "≤", right: "255", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Block 1 passes",
          body: "Single digit `1`: in range, no leading-zero issue. All four blocks survived.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "blocks",
              values: ["172", "16", "254", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
            },
            { kind: "calc", left: "1", op: "≤", right: "255", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Return IPv4",
          body:
            'The loop ended without any block returning `"Neither"`, so the IPv4 branch returns `"IPv4"` - the colon code never runs.\n\nA block like `256` would fail here: `256 > 255` → `"Neither"`.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "blocks",
              values: ["172", "16", "254", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "IPv4",
              sub: "4 blocks · digits only · 0-255 · no leading zeros",
            },
          ],
        },
      ],
    },
    {
      id: "regex",
      name: "Regex",
      tagline: "Describe each family with one anchored pattern and let fullmatch do the counting.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "import re",
        "OCTET = 25[0-5] | 2[0-4][0-9] | 1[0-9][0-9] | [1-9]?[0-9]",
        "IPV4 = OCTET (\\. OCTET){3}",
        "IPV6 = [0-9a-fA-F]{1,4} (:[0-9a-fA-F]{1,4}){7}",
        "if IPV4.fullmatch(queryIP): return \"IPv4\"",
        "if IPV6.fullmatch(queryIP): return \"IPv6\"",
        "return \"Neither\"",
      ],
      code: `import re
OCTET = r"(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9]?[0-9])"
IPV4 = re.compile(rf"{OCTET}(\\.{OCTET}){{3}}")
IPV6 = re.compile(r"[0-9a-fA-F]{1,4}(:[0-9a-fA-F]{1,4}){7}")
def valid_ip_address(query_ip):
    if IPV4.fullmatch(query_ip):
        return "IPv4"
    if IPV6.fullmatch(query_ip):
        return "IPv6"
    return "Neither"`,
      steps: [
        {
          title: "One octet, four shapes",
          body:
            "`OCTET` matches 0-255 in four alternatives, tried left to right: `25[0-5]` (250-255), `2[0-4][0-9]` (200-249), `1[0-9][0-9]` (100-199), `[1-9]?[0-9]` (0-99).\n\nIPv4 is four of them joined by dots; IPv6 is eight 1-4 digit hex groups joined by colons.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "octet alternatives",
              entries: [
                { key: "25[0-5]", value: "250-255" },
                { key: "2[0-4][0-9]", value: "200-249" },
                { key: "1[0-9][0-9]", value: "100-199" },
                { key: "[1-9]?[0-9]", value: "0-99" },
              ],
            },
            { kind: "array", label: "queryIP blocks", values: ["256", "256", "256", "256"] },
          ],
        },
        {
          title: "Try 25[0-5] on 256",
          body:
            "The first alternative matches `25`, then needs one more digit in `[0-5]` - but the last character is `6`.\n\n`6 > 5`, so this alternative fails and the engine backtracks to the next one.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "first block",
              chars: true,
              values: ["2", "5", "6"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "5",
              result: "True",
              verdict: "too-big",
              verdictText: "25[0-5] cannot match 256",
            },
          ],
        },
        {
          title: "Try 2[0-4][0-9] on 256",
          body:
            "Matches `2`, then the middle digit must be `0-4` - but it is `5`.\n\n`5 > 4` → this alternative fails too.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "first block",
              chars: true,
              values: ["2", "5", "6"],
              states: { 0: "visited", 1: "compare", 2: "muted" },
            },
            {
              kind: "calc",
              left: "5",
              op: ">",
              right: "4",
              result: "True",
              verdict: "too-big",
              verdictText: "2[0-4][0-9] cannot match 256",
            },
          ],
        },
        {
          title: "The last two alternatives",
          body:
            "`1[0-9][0-9]` requires the first digit to be `1`, not `2`. `[1-9]?[0-9]` matches at most two digits - `25` - leaving `6` before the expected dot.\n\nAll four shapes are exhausted: the first octet cannot match, so the whole IPv4 pattern fails.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "octet alternatives",
              entries: [
                { key: "25[0-5]", value: "fails: 6 > 5", state: "muted" },
                { key: "2[0-4][0-9]", value: "fails: 5 > 4", state: "muted" },
                { key: "1[0-9][0-9]", value: "needs leading 1", state: "muted" },
                { key: "[1-9]?[0-9]", value: "max 2 digits", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "256 fits", value: "none" },
                { name: "IPv4 match", value: "failed", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Now the IPv6 pattern",
          body:
            '`[0-9a-fA-F]{1,4}(:[0-9a-fA-F]{1,4}){7}` needs one hex group followed by seven colon+group pairs - seven colons in total.\n\nCount them in `"256.256.256.256"`: 0. `0 ≠ 7` → no match.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "queryIP",
              values: ["256", "256", "256", "256"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              caption: "no colon anywhere → one single group at best",
            },
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "7",
              result: "True",
              verdict: "too-small",
              verdictText: "not enough groups for IPv6",
            },
          ],
        },
        {
          title: "Return Neither",
          body:
            'Neither `fullmatch` succeeded, so the function returns `"Neither"`. The dot-only string never even reaches a valid IPv6 shape - the separator alone already rules it out.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "Neither",
              sub: "IPv4 failed at 256 · IPv6 needs 7 colons, found 0",
            },
          ],
        },
      ],
    },
    {
      id: "separator-first",
      name: "Separator-first strict check",
      tagline: "Decide the family from the separator, then validate every part with explicit rules - no fallthrough, no int() surprises.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if '.' in queryIP:",
        "    if ':' in queryIP: return \"Neither\"",
        "    parts = queryIP.split('.')",
        "    if len(parts) != 4: return \"Neither\"",
        "    for part in parts:",
        "        if not part or len(part) > 3: return \"Neither\"",
        "        if not all digit or int(part) > 255: return \"Neither\"",
        "        if len(part) > 1 and part[0] == '0': return \"Neither\"",
        "    return \"IPv4\"",
        "parts = queryIP.split(':')",
        "if len(parts) == 8 and all(1 <= len <= 4 and all hex): return \"IPv6\"",
        "return \"Neither\"",
      ],
      code: `def valid_ip_address(query_ip):
    if "." in query_ip:
        if ":" in query_ip:
            return "Neither"
        parts = query_ip.split(".")
        if len(parts) != 4:
            return "Neither"
        for part in parts:
            if not part or len(part) > 3:
                return "Neither"
            if not all(c in "0123456789" for c in part) or int(part) > 255:
                return "Neither"
            if len(part) > 1 and part[0] == "0":
                return "Neither"
        return "IPv4"
    parts = query_ip.split(":")
    if len(parts) == 8 and all(1 <= len(p) <= 4 and all(c in "0123456789abcdefABCDEF" for c in p) for p in parts):
        return "IPv6"
    return "Neither"`,
      steps: [
        {
          title: "No dot → try IPv6",
          body:
            'The family is decided first: `"." in queryIP` is False, so the whole IPv4 block is skipped and the string is headed for the colon branch.\n\nThis is stricter than trying IPv4 and falling back: a mixed string like `"1.2.3.4:5"` contains a dot, so it can only ever be judged as IPv4.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has '.'", value: "no" },
                { name: "has ':'", value: "yes" },
                { name: "family", value: "IPv6 candidate" },
              ],
            },
          ],
        },
        {
          title: "Eight colon-separated groups",
          body:
            '`split(\':\')` gives `2001`, `0db8`, `85a3`, `0`, `0`, `8A2E`, `0370`, `7334`. The `len(parts) == 8` check passes, so the `all(...)` test runs on every group.',
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["2001", "0db8", "85a3", "0", "0", "8A2E", "0370", "7334"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "parts", value: "8" },
                { name: "required", value: "8" },
              ],
            },
          ],
        },
        {
          title: "Group 2001: length 4, all hex",
          body:
            "Rules for an IPv6 group: 1-4 characters, every character a hex digit. `\"2001\"` has length 4 and only digits.\n\n`4 ≤ 4` → pass.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["2001", "0db8", "85a3", "0", "0", "8A2E", "0370", "7334"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "4", op: "≤", right: "4", result: "True", verdict: "match" },
            {
              kind: "vars",
              items: [
                { name: "group", value: '"2001"' },
                { name: "hex", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Group 0db8: leading zero is fine",
          body:
            "`\"0db8\"` starts with `0` and is longer than one character - but IPv6 has no leading-zero restriction, unlike IPv4. Length 4, and `d`, `b` are hex letters.\n\nPass.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["2001", "0db8", "85a3", "0", "0", "8A2E", "0370", "7334"],
              states: { 0: "found", 1: "active" },
            },
            { kind: "calc", left: "4", op: "≤", right: "4", result: "True", verdict: "match" },
            {
              kind: "vars",
              items: [
                { name: "group", value: '"0db8"' },
                { name: "hex letters", value: "d, b" },
              ],
            },
          ],
        },
        {
          title: "85a3, 0, 0 all pass",
          body:
            '`"85a3"` is 4 hex characters; `"0"` is the shortest legal group (length 1). Both zero groups pass the same two tests.\n\nNothing here demands 4 digits - only 1 to 4.',
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["2001", "0db8", "85a3", "0", "0", "8A2E", "0370", "7334"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "active" },
            },
            {
              kind: "calc",
              left: "1",
              op: "≥",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "shortest legal group",
            },
          ],
        },
        {
          title: "8A2E, 0370, 7334 - mixed case hex",
          body:
            "Hex digits include `A-F` and `a-f`; `[0-9a-fA-F]` accepts both cases. Lengths 4, 4 and 4.\n\nEvery one of the eight groups passed.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["2001", "0db8", "85a3", "0", "0", "8A2E", "0370", "7334"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "active", 6: "active", 7: "active" },
            },
            { kind: "calc", left: "4", op: "≤", right: "4", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Return IPv6",
          body:
            '`len(parts) == 8` and every group is valid, so the function returns `"IPv6"`.\n\nContrast with IPv4: `"0370"` would be rejected as an IPv4 block because of its leading zero, but leading zeros are legal inside IPv6 groups.',
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["2001", "0db8", "85a3", "0", "0", "8A2E", "0370", "7334"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "IPv6",
              sub: "8 groups · each 1-4 hex digits",
            },
          ],
        },
      ],
    },
  ],
};
