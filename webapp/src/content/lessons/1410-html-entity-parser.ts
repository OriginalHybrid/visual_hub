import type { Lesson } from "../../lib/types";

export const htmlEntityParser: Lesson = {
  question: 1410,
  statement:
    "Given a string `text`, replace every HTML character entity with the character it represents: `&quot;` → `\"`, `&apos;` → `'`, `&amp;` → `&`, `&gt;` → `>`, `&lt;` → `<`, `&frasl;` → `/`. Replacements happen once, left to right: text produced by a replacement is never parsed again.",
  example: {
    input: 'text = "and I quote: &quot;...&quot;"',
    output: 'and I quote: "..."',
    explanation: 'Each `&quot;` becomes `"`; the three dots are ordinary characters and stay untouched.',
  },
  tags: ["String", "Hash Table"],
  approaches: [
    {
      id: "chained-replace",
      name: "Chained replace",
      tagline: 'Call replace() once per entity - and save &amp; for last.',
      time: "O(n · k)",
      space: "O(n)",
      pseudocode: [
        "pairs = every entity except &amp;, mapped to its character",
        "for entity, char in pairs:",
        "    text = text.replace(entity, char)",
        'return text.replace("&amp;", "&")     # &amp; LAST',
      ],
      code: `def entity_parser(text):
    pairs = [("&quot;", '"'), ("&apos;", "'"),
             ("&gt;", ">"), ("&lt;", "<"), ("&frasl;", "/")]
    for entity, char in pairs:
        text = text.replace(entity, char)
    return text.replace("&amp;", "&")`,
      steps: [
        {
          title: "The trap: &amp;gt;",
          body:
            "One left-to-right pass should turn `&amp;` into `&` and leave `gt;` alone, so `&amp;gt;` must become `&gt;` - not `>`. Whether that holds depends only on the order of the replace calls.\n\nThe plan: every other entity first, then `&amp;` last. We trace the whole thing on the 8-character string `&amp;gt;`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "text", values: ["&", "a", "m", "p", ";", "g", "t", ";"], chars: true },
            {
              kind: "hash",
              label: "entities",
              entries: [
                { key: "&quot;", value: '"' },
                { key: "&apos;", value: "'" },
                { key: "&gt;", value: ">" },
                { key: "&lt;", value: "<" },
                { key: "&frasl;", value: "/" },
                { key: "&amp;", value: "&" },
              ],
            },
          ],
        },
        {
          title: "&quot; and &apos;: no match",
          body:
            '`text.replace("&quot;", \'"\')` looks for the exact six characters `&quot;`. Cell 0 is `&`, but the next character is `a`, not `q` - the match dies immediately. `&apos;` needs `&apo...` and also fails.\n\nNeither call changes the text.',
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["&", "a", "m", "p", ";", "g", "t", ";"],
              chars: true,
              states: { 0: "active", 1: "compare" },
              caption: "&quot; needs 'q' after '&' - we have 'a'",
            },
            {
              kind: "hash",
              label: "entities",
              entries: [
                { key: "&quot;", value: '"', state: "muted" },
                { key: "&apos;", value: "'", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "&gt;: gt; exists, but no &gt;",
          body:
            "This is the interesting pass. The text really does contain `gt;` at indexes 5-7 - but `replace` needs the whole four characters `&gt;`, and the character in front of `g` is `;`, not `&`.\n\nSo this call changes nothing either. The `&` in the text is glued to `amp;`, not to `gt;`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["&", "a", "m", "p", ";", "g", "t", ";"],
              chars: true,
              states: { 0: "muted", 4: "active", 5: "compare", 6: "compare", 7: "compare" },
              caption: "'gt;' is there, but the char before it is ';'",
            },
          ],
        },
        {
          title: "&lt; and &frasl;: no match",
          body:
            "`&lt;` and `&frasl;` do not occur in `&amp;gt;` either, so those two passes also leave the string untouched.\n\nAfter all five passes the text is still exactly `&amp;gt;` - every `&` inside it is still intact.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "text", values: ["&", "a", "m", "p", ";", "g", "t", ";"], chars: true, states: { 0: "active" } },
            {
              kind: "hash",
              label: "entities",
              entries: [
                { key: "&lt;", value: "<", state: "muted" },
                { key: "&frasl;", value: "/", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "&amp; last: & → &gt;",
          body:
            'Now `text.replace("&amp;", "&")` matches cells 0-4 and rewrites them as one `&`. The text becomes `&gt;`.\n\nBecause this is the final pass, the `&` it just produced is never examined again.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text before",
              values: ["&", "a", "m", "p", ";", "g", "t", ";"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "visited", 6: "visited", 7: "visited" },
            },
            { kind: "array", label: "text after", values: ["&", "g", "t", ";"], chars: true, states: { 0: "found" } },
            { kind: "calc", left: "&amp;", op: "+", right: "gt;", result: "&gt;", verdictText: "&amp; replaced by &" },
          ],
        },
        {
          title: "Return &gt;",
          body:
            "The function returns `&gt;`.\n\nHad `&amp;` been replaced first, the later `&gt;` pass would have turned `&gt;` into `>` - double parsing, which the problem forbids. Order is the whole solution.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Order matters",
            text: "&amp; must be replaced last: it is the only entity that produces a '&', and nothing may re-read that '&' afterwards.",
          },
          visual: [
            { kind: "array", label: "result", values: ["&", "g", "t", ";"], chars: true },
            { kind: "answer", label: "return", value: "&gt;", sub: "not '>' - no double parsing" },
          ],
        },
      ],
    },
    {
      id: "split-rebuild",
      name: "Split on &",
      tagline: "Cut the text at every '&', then decode each piece by its first ';'.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "table = entity name -> character",
        'parts = text.split("&")',
        "out = [parts[0]]",
        "for part in parts[1:]:",
        '    name, sep, rest = part.partition(";")',
        "    if sep and name in table:",
        "        out.append(table[name] + rest)",
        "    else:",
        '        out.append("&" + part)',
        'return "".join(out)',
      ],
      code: `def entity_parser(text):
    table = {"quot": '"', "apos": "'", "amp": "&", "gt": ">", "lt": "<", "frasl": "/"}
    parts = text.split("&")
    out = [parts[0]]
    for part in parts[1:]:
        name, sep, rest = part.partition(";")
        if sep and name in table:
            out.append(table[name] + rest)
        else:
            out.append("&" + part)
    return "".join(out)`,
      steps: [
        {
          title: "Every entity starts with &",
          body:
            "An entity always has the shape `&name;`. If we cut the text at each `&`, every piece after the first begins right after an ampersand - so its `name` is simply everything up to the first `;` in that piece.\n\nThe head before the first `&` is plain text and is copied as-is.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "text", values: ["&", "a", "m", "p", ";", "g", "t", ";"], chars: true },
            {
              kind: "hash",
              label: "table",
              entries: [
                { key: "quot", value: '"' },
                { key: "apos", value: "'" },
                { key: "amp", value: "&" },
                { key: "gt", value: ">" },
                { key: "lt", value: "<" },
                { key: "frasl", value: "/" },
              ],
            },
          ],
        },
        {
          title: "Split at the ampersand",
          body:
            '`"&amp;gt;".split("&")` cuts at cell 0 and yields two pieces: an empty head and `"amp;gt;"`.\n\nThe `&` itself is gone from every piece - it is re-added only when a piece fails to decode.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["&", "a", "m", "p", ";", "g", "t", ";"],
              chars: true,
              states: { 0: "active" },
              caption: "the cut point",
            },
            {
              kind: "hash",
              label: "parts",
              entries: [
                { key: "parts[0]", value: '""', state: "new" },
                { key: "parts[1]", value: '"amp;gt;"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "The head goes straight out",
          body:
            "`out = [parts[0]]` starts the output with the head `\"\"` - nothing was before the first `&`, so it contributes an empty string.\n\nFrom here on each piece is either decoded or re-prefixed with `&`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "parts[0]", value: '""' },
                { name: "out", value: '[""]', state: "new" },
              ],
            },
          ],
        },
        {
          title: "amp;gt; → name = amp",
          body:
            'For the piece `"amp;gt;"`, `partition(";")` splits at the first semicolon: `name = "amp"`, `sep = ";"`, `rest = "gt;"`.\n\nThe rest is kept verbatim - it is ordinary text that must not be decoded again.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "part = amp;gt;",
              values: ["a", "m", "p", ";", "g", "t", ";"],
              chars: true,
              indexLabels: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare", 6: "compare" },
              caption: "name = cells 1-3 · rest = cells 5-7",
            },
            {
              kind: "vars",
              items: [
                { name: "name", value: '"amp"', state: "new" },
                { name: "sep", value: '";"' },
                { name: "rest", value: '"gt;"' },
              ],
            },
          ],
        },
        {
          title: "amp is known → & + gt;",
          body:
            '`"amp"` is in the table, so the piece is decoded as `table["amp"] + rest = "&" + "gt;" = "&gt;"` and appended to `out`.\n\nIf the name were unknown we would append `"&" + part` instead, which restores the original text exactly.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "table", entries: [{ key: "amp", value: "&", state: "found" }] },
            { kind: "array", label: "out", values: ["&gt;"], chars: true, states: { 0: "found" } },
          ],
        },
        {
          title: "Join → &gt;",
          body:
            '`"".join(out)` concatenates the head and the decoded pieces: `"" + "&gt;" = "&gt;"`.\n\nOne linear pass, no ordering tricks - the `&` that a decode produces is only ever part of a piece\'s `rest`, which is copied, never parsed.',
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "out", entries: [{ key: "out[0]", value: '""' }, { key: "out[1]", value: '"&gt;"' }] },
            { kind: "answer", label: "return", value: "&gt;", sub: "head + decoded pieces" },
          ],
        },
      ],
    },
    {
      id: "scan",
      name: "Single scan with a table",
      tagline: "Walk the text once; at each '&' read the short name and copy the decoded character.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "table = entity name -> character",
        "out, i = [], 0",
        "while i < len(text):",
        '    if text[i] == "&":',
        '        j = text.find(";", i, i + 8)   # entities are <= 7 chars',
        "        name = text[i + 1:j]",
        "        if name in table:",
        "            out.append(table[name])",
        "            i = j + 1                 # skip past the entity",
        "            continue",
        "    out.append(text[i])",
        "    i += 1",
        'return "".join(out)',
      ],
      code: `def entity_parser(text):
    table = {"quot": '"', "apos": "'", "amp": "&", "gt": ">", "lt": "<", "frasl": "/"}
    out, i = [], 0
    while i < len(text):
        if text[i] == "&":
            j = text.find(";", i, i + 8)
            name = text[i + 1:j] if j != -1 else ""
            if name in table:
                out.append(table[name])
                i = j + 1
                continue
        out.append(text[i])
        i += 1
    return "".join(out)`,
      steps: [
        {
          title: "One cursor, one output buffer",
          body:
            "The scan keeps two pieces of state: `i`, the cell being read, and `out`, the characters already decided. `text` is never modified.\n\nEvery iteration copies one character to `out` - or, when an entity is recognised, copies its decoded character and jumps over the whole entity.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "text", values: ["&", "a", "m", "p", ";", "g", "t", ";"], chars: true },
            {
              kind: "hash",
              label: "table",
              entries: [
                { key: "quot", value: '"' },
                { key: "apos", value: "'" },
                { key: "amp", value: "&" },
                { key: "gt", value: ">" },
                { key: "lt", value: "<" },
                { key: "frasl", value: "/" },
              ],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "out", value: '""' }] },
          ],
        },
        {
          title: "i = 0: the cell is &",
          body:
            "`text[0] == \"&\"`, so this is the only place where decoding can happen. Anything else is copied and `i` simply advances.\n\nEnter the branch.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["&", "a", "m", "p", ";", "g", "t", ";"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "Find the ; → j = 4",
          body:
            "`text.find(\";\", 0, 8)` searches only the next 8 characters. The longest entity is 7 characters (`&frasl;`), so a semicolon further away cannot belong to an entity - and the bound keeps the scan O(n) even for a text full of stray `&`.\n\nThe first `;` is at index 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["&", "a", "m", "p", ";", "g", "t", ";"],
              chars: true,
              states: { 4: "found", 5: "muted", 6: "muted", 7: "muted" },
              pointers: [{ name: "i", index: 0 }],
              caption: "search window: indexes 0..7 → first ';' is at 4",
            },
            { kind: "vars", items: [{ name: "j", value: "4", state: "found" }] },
          ],
        },
        {
          title: "name = text[1:4] = amp",
          body:
            "Slice between the ampersand and the semicolon: cells 1, 2 and 3 spell `amp`.\n\nThe `&` and `;` themselves are not part of the name - they are the delimiters.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["&", "a", "m", "p", ";", "g", "t", ";"],
              chars: true,
              states: { 1: "active", 2: "active", 3: "active", 0: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "name", value: '"amp"', state: "new" }] },
          ],
        },
        {
          title: "amp is known → emit & and jump",
          body:
            '`"amp"` is in the table, so append `"&"` to `out` and set `i = j + 1 = 5`, skipping the whole entity. The `continue` starts the next iteration without copying anything else.\n\nNote: the `&` just written goes to `out` - it is never read again.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "table", entries: [{ key: "amp", value: "&", state: "found" }] },
            { kind: "array", label: "out", values: ["&"], chars: true, states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0 → 5", state: "new" },
                { name: "j + 1", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Copy g, t, ; one by one",
          body:
            "Cells 5, 6 and 7 are not `&`, so each is copied to `out` and `i` advances: `g`, `t`, `;`. After index 7, `i = 8 = len(text)` and the loop stops.\n\nThe output is now `&gt;` - the `&` from the decode plus the three copied characters.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["&", "a", "m", "p", ";", "g", "t", ";"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "array",
              label: "out",
              values: ["&", "g", "t", ";"],
              chars: true,
              states: { 0: "found", 1: "visited", 2: "visited", 3: "visited" },
            },
          ],
        },
        {
          title: "Join → &gt;",
          body:
            '`"".join(out)` returns `&gt;`. Every character was read once and appended at most once, so the scan is O(n) with a single pass.\n\nThe decoded `&` is written to the output and never re-examined - which is exactly the rule the chained-replace approach had to enforce by ordering.',
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            { kind: "array", label: "out", values: ["&", "g", "t", ";"], chars: true },
            { kind: "answer", label: "return", value: "&gt;", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
