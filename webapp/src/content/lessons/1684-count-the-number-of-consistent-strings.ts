import type { Lesson } from "../../lib/types";

export const countTheNumberOfConsistentStrings: Lesson = {
  question: 1684,
  statement:
    "You are given a string `allowed` made of **distinct** characters and an array of strings `words`. A string is **consistent** if every one of its characters appears in `allowed`. Return the number of consistent strings in `words`.",
  example: {
    input: 'allowed = "ab", words = ["ad", "bd", "aaab", "baa", "badab"]',
    output: "2",
    explanation: 'Only "aaab" and "baa" contain nothing but a and b.',
  },
  tags: ["Array", "Hash Table", "String", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force scan",
      tagline: "For every character, walk the allowed string until it matches.",
      time: "O(total chars × |allowed|)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for word in words:",
        "    ok = True",
        "    for c in word:",
        "        if c not in allowed:      # scan allowed one char at a time",
        "            ok = False",
        "            break",
        "    if ok:",
        "        count += 1",
        "return count",
      ],
      code: `def count_consistent(allowed, words):
    count = 0
    for word in words:
        ok = True
        for c in word:
            if c not in allowed:
                ok = False
                break
        if ok:
            count += 1
    return count`,
      steps: [
        {
          title: "Start: count = 0",
          body:
            '`allowed = "ab"` and there are five words to inspect. Nothing has been counted yet.\n\nEach word is checked character by character - one bad character is enough to reject it.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            { kind: "array", label: "allowed", values: ["a", "b"], chars: true },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Enter 'ad': ok = True",
          body:
            'Take the first word `"ad"` and assume it is consistent until proven otherwise: `ok = True`.\n\nNow walk its characters from left to right.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            {
              kind: "array",
              label: "word",
              values: ["a", "d"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "c", index: 0 }],
            },
            { kind: "vars", items: [{ name: "ok", value: "True" }] },
          ],
        },
        {
          title: "'a' is in allowed",
          body:
            "The current character is `a`. Scanning `allowed` finds it at index 0, so this character is fine.\n\nAdvance to the next character, `d`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "d"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "array",
              label: "allowed",
              values: ["a", "b"],
              chars: true,
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "'a' in allowed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "'d' is not in allowed",
          body:
            "`d` never appears in `allowed`. Set `ok = False` and `break` - there is no point checking the rest of the word.\n\n`\"ad\"` is rejected, so `count` stays 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "d"],
              chars: true,
              states: { 0: "visited", 1: "out" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "array",
              label: "allowed",
              values: ["a", "b"],
              chars: true,
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "'d' in allowed", value: "False", state: "muted" },
                { name: "ok", value: "False" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "'bd' fails the same way",
          body:
            'Next word `"bd"`: `b` is allowed but `d` is not, so it is rejected too.\n\n`count` is still 0 after two words.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "word", index: 1 }],
            },
            {
              kind: "array",
              label: "word",
              values: ["b", "d"],
              chars: true,
              states: { 0: "found", 1: "out" },
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "'aaab' passes → count = 1",
          body:
            '`"aaab"` contains only `a` and `b`. Every character survives the check, so `ok` stays `True` and `count` grows by one.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "word", index: 2 }],
            },
            {
              kind: "array",
              label: "word",
              values: ["a", "a", "a", "b"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "'baa' passes → count = 2",
          body:
            'Same story for `"baa"`: all characters are allowed, so it is consistent as well.\n\nTwo words counted so far.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
              pointers: [{ name: "word", index: 3 }],
            },
            {
              kind: "array",
              label: "word",
              values: ["b", "a", "a"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "count", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "'badab' contains d → reject",
          body:
            "The last word starts fine (`b`, `a`) but then hits `d`. Break again and do not increment.\n\nThe tally is final: 2 consistent words out of 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "out" },
              pointers: [{ name: "word", index: 4 }],
            },
            {
              kind: "array",
              label: "word",
              values: ["b", "a", "d", "a", "b"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "out", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "`count` holds the number of words that never hit a bad character: **2**.\n\n`\"aaab\"` and `\"baa\"` are the only consistent strings.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "aaab and baa are consistent" },
          ],
        },
      ],
    },
    {
      id: "allowed-set",
      name: "Allowed set",
      tagline: "Put allowed in a set so each character check is one O(1) probe.",
      time: "O(total chars)",
      space: "O(|allowed|)",
      pseudocode: [
        "allowed_set = set(allowed)",
        "count = 0",
        "for word in words:",
        "    if all(c in allowed_set for c in word):",
        "        count += 1",
        "return count",
      ],
      code: `def count_consistent(allowed, words):
    allowed_set = set(allowed)
    count = 0
    for word in words:
        if all(c in allowed_set for c in word):
            count += 1
    return count`,
      steps: [
        {
          title: "Turn allowed into a set",
          body:
            '`allowed = "ab"` becomes `{"a", "b"}`. Membership in a set is a single probe, no matter how long the original string is.\n\nThat turns `c in allowed` from a scan into an O(1) lookup.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "allowed", values: ["a", "b"], chars: true },
            {
              kind: "hash",
              label: "allowed_set",
              entries: [
                { key: "a", value: "present", state: "new" },
                { key: "b", value: "present", state: "new" },
              ],
            },
          ],
        },
        {
          title: "count = 0",
          body: "Nothing counted yet. Walk the words in order.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "active" },
              pointers: [{ name: "word", index: 0 }],
            },
            {
              kind: "hash",
              label: "allowed_set",
              entries: [
                { key: "a", value: "present" },
                { key: "b", value: "present" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "ad: 'a' is in the set",
          body:
            'Check the characters of `"ad"` one by one. First `a`: a direct probe of the set finds it.\n\nOne down, one to go.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "d"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "hash",
              label: "allowed_set",
              entries: [
                { key: "a", value: "present", state: "found" },
                { key: "b", value: "present" },
              ],
            },
          ],
        },
        {
          title: "ad: 'd' is missing",
          body:
            "Probe `d`: not in the set, so `all(...)` fails immediately and the word is rejected.\n\n`count` does not change.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "d"],
              chars: true,
              states: { 0: "visited", 1: "out" },
              pointers: [{ name: "c", index: 1 }],
            },
            {
              kind: "hash",
              label: "allowed_set",
              entries: [
                { key: "a", value: "present", state: "muted" },
                { key: "b", value: "present", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "'d' in set", value: "False", state: "muted" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "bd: 'd' again → reject",
          body:
            '`"bd"` contains `b`, which is fine, and `d`, which is not.\n\nSame verdict: rejected, `count` stays 0.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "word", index: 1 }],
            },
            {
              kind: "array",
              label: "word",
              values: ["b", "d"],
              chars: true,
              states: { 0: "found", 1: "out" },
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "aaab: all four found",
          body:
            'Every character of `"aaab"` is in the set, so `all(...)` returns `True`.\n\nIncrement the counter.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "a", "a", "b"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "hash",
              label: "allowed_set",
              entries: [
                { key: "a", value: "present", state: "found" },
                { key: "b", value: "present", state: "found" },
              ],
            },
            { kind: "calc", label: "count", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "baa: count = 2",
          body:
            '`"baa"` is consistent as well - every probe hits.\n\nTwo words counted.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["b", "a", "a"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "hash", label: "allowed_set", entries: [{ key: "a", value: "present", state: "found" }, { key: "b", value: "present", state: "found" }] },
            { kind: "calc", label: "count", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "badab: d → reject",
          body:
            '`"badab"` fails on its `d`. The final count stays at 2.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["b", "a", "d", "a", "b"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "out", 3: "muted", 4: "muted" },
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Both consistent words were counted exactly once: **2**.\n\nEach character of every word was probed once, so the total work is linear in the input size.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(total chars) time" },
          ],
        },
      ],
    },
    {
      id: "boolean-lookup",
      name: "26-slot lookup",
      tagline: "A fixed boolean table indexed by letter - start at len(words) and count failures down.",
      time: "O(total chars)",
      space: "O(1)",
      pseudocode: [
        "lookup = [False] * 26",
        "for c in allowed:",
        "    lookup[ord(c) - ord('a')] = True",
        "result = len(words)",
        "for word in words:",
        "    for c in word:",
        "        if not lookup[ord(c) - ord('a')]:",
        "            result -= 1",
        "            break",
        "return result",
      ],
      code: `def count_consistent(allowed, words):
    lookup = [False] * 26
    for c in allowed:
        lookup[ord(c) - ord("a")] = True
    result = len(words)
    for word in words:
        for c in word:
            if not lookup[ord(c) - ord("a")]:
                result -= 1
                break
    return result`,
      steps: [
        {
          title: "26 slots, all False",
          body:
            "The alphabet has 26 letters, so one boolean per letter is enough. All start `False`.\n\nIndex `ord(c) - ord('a')` maps `a` to 0, `b` to 1, and so on - the table is the set, implemented as an array.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "lookup (only non-False slots shown)",
              entries: [],
              emptyHint: "26 slots, all False",
            },
          ],
        },
        {
          title: "Mark 'a' and 'b'",
          body:
            'For each character of `allowed`, flip its slot to `True`: `lookup[0]` and `lookup[1]`.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "allowed", values: ["a", "b"], chars: true, states: { 0: "found", 1: "found" } },
            {
              kind: "hash",
              label: "lookup (only non-False slots shown)",
              entries: [
                { key: "a", value: "True", state: "new" },
                { key: "b", value: "True", state: "new" },
              ],
            },
          ],
        },
        {
          title: "result starts at 5",
          body:
            "Instead of counting good words up, count bad words down from `len(words) = 5`.\n\nEvery rejected word subtracts one, so what remains is the number of consistent strings.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              pointers: [{ name: "word", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "5" }] },
          ],
        },
        {
          title: "ad: 'a' passes",
          body:
            'Check `"ad"`: `lookup[0]` (for `a`) is `True`, so keep going to `d`.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "d"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "c", index: 0 }],
            },
            {
              kind: "hash",
              label: "lookup (only non-False slots shown)",
              entries: [
                { key: "a", value: "True", state: "found" },
                { key: "b", value: "True" },
              ],
            },
          ],
        },
        {
          title: "ad: 'd' is False → result = 4",
          body:
            "`lookup[3]` (for `d`) is `False`. Subtract one from `result` and break out of this word.\n\nFive words minus one bad word leaves 4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "d"],
              chars: true,
              states: { 0: "visited", 1: "out" },
              pointers: [{ name: "c", index: 1 }],
            },
            { kind: "vars", items: [{ name: "lookup['d']", value: "False", state: "muted" }, { name: "result", value: "4" }] },
            { kind: "calc", label: "result", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "bd: 'd' → result = 3",
          body:
            '`"bd"` also dies on `d`. Same decrement: `result` goes from 4 to 3.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "word", index: 1 }],
            },
            { kind: "calc", label: "result", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "aaab passes untouched",
          body:
            'Every character of `"aaab"` maps to a `True` slot, so the `if` never fires.\n\nNo decrement - this word stays in the count.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "a", "a", "b"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "hash",
              label: "lookup (only non-False slots shown)",
              entries: [
                { key: "a", value: "True", state: "found" },
                { key: "b", value: "True", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "3" }] },
          ],
        },
        {
          title: "baa passes untouched",
          body:
            "`\"baa\"` is all `True` slots as well, so `result` stays 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["b", "a", "a"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "3" }] },
          ],
        },
        {
          title: "badab: d → result = 2",
          body:
            'The last word contains `d` again: `lookup[3]` is `False`, so subtract one final time.\n\n`result = 2`.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["b", "a", "d", "a", "b"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "out", 3: "muted", 4: "muted" },
            },
            { kind: "calc", label: "result", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Return 2",
          body:
            "Two decrements for the words with `d`, so 5 − 2 = **2** consistent strings remain.\n\nThe lookup table is fixed size, so space is O(1) - the optimal version of this idea.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["ad", "bd", "aaab", "baa", "badab"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "out" },
            },
            { kind: "answer", label: "return", value: "2", sub: "5 words − 2 rejected" },
          ],
        },
      ],
    },
  ],
};
