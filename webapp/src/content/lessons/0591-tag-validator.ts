import type { Lesson } from "../../lib/types";

const TOKENS: (string | number)[] = ["<DIV>", "This is the first line ", "<![CDATA[<div>]]>", "</DIV>"];
const OFFSETS = [0, 5, 28, 45];

export const tagValidator: Lesson = {
  question: 591,
  statement:
    "Given a string `code` that looks like an XML snippet, decide whether it is valid: it must be wrapped in exactly one closed tag, tag names must be 1-9 uppercase letters, every start tag must be matched by the same end tag in the right nesting order, cdata blocks are skipped verbatim, and stray `<` or text outside the root tag make it invalid.",
  example: {
    input: 'code = "<DIV>This is the first line <![CDATA[<div>]]></DIV>"',
    output: "true",
    explanation:
      "The root is <DIV>…</DIV>. Its content is plain text plus a cdata block, whose <div> is never parsed as a tag.",
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "regex-rewrite",
      name: "Regex rewrite",
      tagline: "Erase cdata, then erase matched tag pairs until nothing changes - valid code collapses to one marker.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        'code = re.sub(r"<![CDATA[.*?]]>", "_", code)',
        "prev = None",
        "while code != prev:",
        "    prev = code",
        '    code = re.sub(r"<([A-Z]{1,9})>[^<]*</\\1>", "_", code)',
        'return code == "_"',
      ],
      code: `import re

def is_valid(code):
    code = re.sub(r"<!\\[CDATA\\[.*?\\]\\]>", "_", code)
    prev = None
    while code != prev:
        prev = code
        code = re.sub(r"<([A-Z]{1,9})>[^<]*</\\1>", "_", code)
    return code == "_"`,
      steps: [
        {
          title: "Rewrite until nothing changes",
          body:
            "Two rewrite rules are enough: a cdata block becomes `_`, and a matched tag pair whose content has no `<` becomes `_`.\n\nThe loop repeats until the string stops changing. Valid code collapses to exactly one root `_`; anything left over means invalid.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              caption: "each token with its character offset",
            },
            {
              kind: "vars",
              items: [
                { name: "cdata rule", value: "<![CDATA[ … first ]]> → _" },
                { name: "tag rule", value: "<NAME> … </NAME> → _" },
              ],
            },
          ],
        },
        {
          title: "CDATA first: <![CDATA[<div>]]> → _",
          body:
            "The cdata pattern matches from `<![CDATA[` to the **first** `]]>`, exactly as the rules define cdata. Its content `<div>` is never parsed as a tag.\n\nAfter the rewrite the code is `<DIV>This is the first line _</DIV>`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 2: "found" },
            },
            {
              kind: "vars",
              items: [{ name: "code", value: "<DIV>This is the first line _</DIV>", state: "new" }],
            },
          ],
        },
        {
          title: "prev = None, enter the loop",
          body:
            "`prev` remembers the string from the previous pass. It starts as `None`, so the first `while code != prev` is certainly true.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev", value: "None" },
                { name: "code", value: "<DIV>This is the first line _</DIV>" },
                { name: "code != prev", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Save the current string",
          body:
            "Line 4 copies the current string into `prev` before the tag rewrite. If the next rewrite changes nothing, this copy is what stops the loop.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [{ name: "prev", value: "<DIV>This is the first line _</DIV>", state: "new" }],
            },
          ],
        },
        {
          title: "The whole code is one tag pair",
          body:
            "The tag pattern matches an uppercase name of 1-9 letters, content without `<`, and a closing tag with the **same** name (a backreference).\n\nHere `<DIV>` … `</DIV>` surrounds `This is the first line _`, which has no `<` - so the whole string collapses to `_`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "DIV … /DIV", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "code", value: "_", state: "new" }] },
          ],
        },
        {
          title: "Loop again: prev ≠ code",
          body:
            "`prev` still holds the earlier, longer string while `code` is now `_` - different, so the loop runs another pass: line 4 updates `prev` to `_`, then the rewrite runs again.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "prev", value: "<DIV>This is the first line _</DIV>" },
                { name: "code", value: "_" },
                { name: "code != prev", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Second pass finds no tag pair",
          body:
            "The tag pattern needs a `<`, and `_` has none - the rewrite leaves the string unchanged. Since `code == prev`, the loop exits on the next check.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: ["_"],
              indexLabels: ["final"],
              states: { 0: "visited" },
            },
          ],
        },
        {
          title: "Return code == _ → True",
          body:
            "The final string is exactly the marker, meaning one valid root tag consumed everything. Return True.\n\nA leftover like `<A></A><B></B>` would reduce to `__` - two roots - and return False.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: '"_"',
              op: "==",
              right: '"_"',
              result: "True",
              verdict: "match",
              verdictText: "one root tag, nothing left over",
            },
            { kind: "answer", label: "return", value: "true" },
          ],
        },
      ],
    },
    {
      id: "stack-scan",
      name: "Stack scan",
      tagline: "Walk the string once with a stack of open tag names and explicit cdata skipping.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack, i = [], 0",
        "while i < len(code):",
        "    if i > 0 and not stack: return False",
        '    if code starts with "<![CDATA[":',
        '        skip to just after the next "]]>"',
        '    elif code starts with "</":',
        "        if stack is empty or stack.pop() != name: return False",
        '    elif code[i] == "<":',
        '        name = code[i + 1 : next ">"]',
        "        if name is not 1-9 uppercase letters: return False",
        "        push name",
        "    else:",
        "        i += 1",
        "return not stack",
      ],
      code: `def is_valid(code):
    stack, i = [], 0
    while i < len(code):
        if i > 0 and not stack:
            return False
        if code.startswith("<![CDATA[", i):
            j = code.find("]]>", i)
            if not stack or j < 0:
                return False
            i = j + 3
        elif code.startswith("</", i):
            j = code.find(">", i)
            if j < 0 or not stack or stack.pop() != code[i + 2:j]:
                return False
            i = j + 1
        elif code[i] == "<":
            j = code.find(">", i)
            name = code[i + 1:j]
            if j < 0 or not 1 <= len(name) <= 9 or not all("A" <= c <= "Z" for c in name):
                return False
            stack.append(name)
            i = j + 1
        else:
            i += 1
    return not stack`,
      steps: [
        {
          title: "One scan, one stack",
          body:
            "Walk the string with an index `i` and a stack of open tag names. The stack is the whole memory: a closing tag must match whatever was opened last.\n\nThe branches try cdata, then closing tags, then opening tags; anything else is plain text.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              caption: "each token with its character offset",
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "i = 0: read the name DIV",
          body:
            "`code[0] = '<'` and it is neither `</` nor cdata, so it is a start tag. Find the next `>` at offset 4 and take the text between: `name = code[1:4] = 'DIV'`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "name", value: "DIV" }] },
          ],
        },
        {
          title: "DIV passes the name check",
          body:
            "Length 3 is within 1-9 and every letter is A-Z, so the name is valid and the function does not bail out.\n\nAn invalid name such as `b` or `123` would return False right here.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "name checks",
              left: "len(DIV) in 1..9",
              op: "and",
              right: "DIV is A-Z",
              result: "True",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "name", value: "DIV", state: "found" }] },
          ],
        },
        {
          title: "Push DIV onto the stack",
          body:
            "Push the name. The stack now guards one obligation: the next closing tag must be `DIV`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "DIV", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "i", value: "5" }] },
          ],
        },
        {
          title: "Text: i += 1 until the next <",
          body:
            "`This is the first line ` is ordinary text, so the final `else` just does `i += 1` over and over. The next interesting position is the `<` of the cdata block at offset 28.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "stack", label: "stack", items: [{ value: "DIV" }] },
            { kind: "vars", items: [{ name: "i", value: "28" }] },
          ],
        },
        {
          title: "CDATA: jump past <div>",
          body:
            "The text at `i` starts with `<![CDATA[`, so its `<div>` must not be parsed. Find the first `]]>` - it starts at offset 42 - and continue right after it: `i = 45`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 2: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "DIV" }] },
            {
              kind: "vars",
              items: [
                { name: "cdata content", value: "<div> (not parsed)" },
                { name: "i", value: "45", state: "new" },
              ],
            },
          ],
        },
        {
          title: "</DIV>: pop and compare",
          body:
            "A closing tag: read its name `DIV` and pop the top of the stack. Popped `DIV` equals `DIV` - balanced. The stack is empty and `i` moves past the `>` to 51.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 3: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "DIV", state: "compare" }],
              topLabel: "top (about to pop)",
            },
            {
              kind: "calc",
              label: "popped vs closing name",
              left: "DIV",
              op: "==",
              right: "DIV",
              result: "True",
              verdict: "match",
            },
          ],
        },
        {
          title: "End: stack empty → True",
          body:
            "`i = 51` reaches the end, the loop stops, and `not stack` is True: every tag was closed in order.\n\nIf `</B>` had appeared instead, the pop comparison would fail and return False immediately.",
          pseudoLine: 14,
          codeLine: 25,
          note: {
            kind: "tip",
            title: "The guard at the top",
            text: "After the root tag closes, any further character triggers `i > 0 and not stack` and returns False - that is how trailing text or a second root is rejected.",
          },
          visual: [
            { kind: "stack", label: "stack", items: [] },
            { kind: "answer", label: "return", value: "true", sub: "every tag closed in order" },
          ],
        },
      ],
    },
    {
      id: "recursive-descent",
      name: "Recursive descent",
      tagline: "A tag parses itself: name, then content (text, cdata or nested tags), then its own closing tag.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "def tag(i):                    # parse one complete tag starting at i",
        '    name = the text between "<" and the next ">"',
        "    if name is not 1-9 uppercase letters: return -1",
        '    i = position after ">"',
        "    while i < len(code):",
        '        if cdata starts here: skip to just after "]]>"',
        "        elif closing tag starts here:",
        '            if it is not "</" + name + ">": return -1',
        "            return the index just after it",
        '        elif code[i] == "<": i = tag(i)     # nested tag',
        "        else: i += 1",
        "    return -1",
        "return tag(0) == len(code)",
      ],
      code: `def is_valid(code):
    def tag(i):
        j = code.find(">", i)
        name = code[i + 1:j]
        if j < 0 or not 1 <= len(name) <= 9 or not all("A" <= c <= "Z" for c in name):
            return -1
        i = j + 1
        while i < len(code):
            if code.startswith("<![CDATA[", i):
                i = code.find("]]>", i)
                if i < 0:
                    return -1
                i += 3
            elif code.startswith("</", i):
                end = i + len(name) + 3
                if code[i:end] != "</" + name + ">":
                    return -1
                return end
            elif code[i] == "<":
                i = tag(i)
                if i < 0:
                    return -1
            else:
                i += 1
        return -1

    return tag(0) == len(code)`,
      steps: [
        {
          title: "A tag is a self-contained unit",
          body:
            "The grammar is recursive: a tag is `<NAME>` followed by content followed by `</NAME>`, and the content may itself contain tags.\n\nSo write one function `tag(i)` that parses a complete tag starting at `i` and returns the index just after it (or -1 on failure), then call it once on the whole string.",
          pseudoLine: 13,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "tag(0)", args: "i = 0", state: "active" }],
            },
          ],
        },
        {
          title: "Read the name: code[1:4]",
          body:
            "Find the next `>` from `i = 0`: it is at offset 4. Everything between the angle brackets is the candidate name: `code[1:4] = 'DIV'`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 0: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "tag(0)", args: "i = 0 · name = DIV", state: "active" }],
            },
            { kind: "vars", items: [{ name: "name", value: "DIV" }] },
          ],
        },
        {
          title: "Validate the name",
          body:
            "Three letters, all uppercase: `1 ≤ 3 ≤ 9` and every character is A-Z. The check passes, so the function continues instead of returning -1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "name checks",
              left: "len(DIV) in 1..9",
              op: "and",
              right: "DIV is A-Z",
              result: "True",
              verdict: "match",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "tag(0)", args: "name = DIV is valid", state: "active" }],
            },
          ],
        },
        {
          title: "Move i past the >",
          body: "`i = 4 + 1 = 5` - now `i` points at the first character of the tag's content.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "name", value: "DIV" },
                { name: "i", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Text: i += 1 until the next <",
          body:
            "`This is the first line ` matches no special case, so the else branch advances `i` one character at a time until it lands on the `<` at offset 28.",
          pseudoLine: 11,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 1: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "tag(0)", args: "scanning content", state: "active" }],
            },
            { kind: "vars", items: [{ name: "i", value: "28" }] },
          ],
        },
        {
          title: "CDATA at 28: find the end",
          body:
            "`code[28:]` starts with `<![CDATA[`, so the next step is `code.find(']]>', 28)`, which returns 42 - the start of the closing `]]>`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 2: "active" },
            },
            { kind: "vars", items: [{ name: "find(']]>', 28)", value: "42" }] },
          ],
        },
        {
          title: "Skip to i = 45",
          body:
            "`i = 42 + 3 = 45` - just after the cdata terminator. The `<div>` inside was never looked at, which is exactly the point of cdata.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 2: "visited" },
            },
            { kind: "vars", items: [{ name: "i", value: "42 + 3 = 45", state: "new" }] },
          ],
        },
        {
          title: "Closing tag at 45: build end",
          body:
            "`code[45:47] == '</'` - a closing tag begins. The expected end is `i + len(name) + 3 = 45 + 3 + 3 = 51`, and `code[45:51]` is `</DIV>`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "code as tokens",
              values: TOKENS,
              indexLabels: OFFSETS,
              states: { 3: "active" },
            },
            { kind: "vars", items: [{ name: "end", value: "45 + 3 + 3 = 51" }] },
          ],
        },
        {
          title: "</DIV> matches → return 51",
          body:
            "Compare the slice with `'</' + name + '>' = '</DIV>'`: equal, so this tag is complete and `tag(0)` returns 51.\n\nA mismatch such as `</B>` would hit `return -1` instead.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              left: 'code[45:51] = "</DIV>"',
              op: "==",
              right: '"</" + "DIV" + ">"',
              result: "True",
              verdict: "match",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "tag(0)", args: "returns 51", state: "returning" }],
            },
          ],
        },
        {
          title: "51 == len(code) → True",
          body:
            "The top-level call returned exactly the length of the string: one root tag consumed everything, so the snippet is valid.\n\nIf the parse had failed, `tag(0)` would be -1 and the comparison would be false.",
          pseudoLine: 13,
          codeLine: 27,
          visual: [
            {
              kind: "calc",
              left: "tag(0)",
              op: "==",
              right: "len(code)",
              result: "51 == 51 → True",
              verdict: "match",
            },
            { kind: "answer", label: "return", value: "true" },
          ],
        },
      ],
    },
  ],
};
