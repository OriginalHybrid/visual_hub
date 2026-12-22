import type { Lesson } from "../../lib/types";

export const stringMatchingInAnArray: Lesson = {
  question: 1408,
  statement:
    "Given an array of strings `words`, return all the strings in `words` that are a substring of another word. The answer can be returned in any order.",
  example: {
    input: 'words = ["mass", "as", "hero", "superhero"]',
    output: '["as", "hero"]',
    explanation: '"as" is a substring of "mass", and "hero" is a substring of "superhero".',
  },
  tags: ["Array", "String", "String Matching"],
  approaches: [
    {
      id: "check-every-pair",
      name: "Check every pair",
      tagline: "For each word, test it against every other word with Python's substring test.",
      time: "O(n² · l²)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "for i, pattern in enumerate(words):",
        "    for j, text in enumerate(words):",
        "        if i != j and pattern in text:",
        "            result.append(pattern)",
        "            break",
        "return result",
      ],
      code: `def string_matching(words):
    result = []
    for i, pattern in enumerate(words):
        for j, text in enumerate(words):
            if i != j and pattern in text:
                result.append(pattern)
                break
    return result`,
      steps: [
        {
          title: "i = 0 · pattern = mass",
          body:
            "The outer loop picks one word as the `pattern`; the inner loop tests it against every other word. For `words[0] = \"mass\"` there are three texts to check.\n\nA first shortcut: a word can only be inside a text that is at least as long as it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pattern", value: '"mass"' },
                { name: "len(pattern)", value: "4" },
              ],
            },
          ],
        },
        {
          title: '"mass" cannot fit in "as"',
          body:
            "Compare lengths before comparing letters: `len(\"mass\") = 4` but `len(\"as\") = 2`. The pattern is longer than the text, so it cannot be inside - the check is `False` without touching a single character.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "length check",
              left: "4",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: '"mass" is longer than "as"',
            },
            {
              kind: "vars",
              items: [{ name: '"mass" in "as"', value: "False", state: "muted" }],
            },
          ],
        },
        {
          title: "Same length, different word",
          body:
            '`"mass"` and `"hero"` both have 4 characters. With equal lengths, containment would mean the strings are identical - but `"mass" != "hero"`, so this check fails too.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: 'len("mass")', value: "4" },
                { name: 'len("hero")', value: "4" },
                { name: '"mass" == "hero"', value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Long enough - scan "superhero"',
          body:
            '`10 ≥ 4`, so this text could contain the pattern. Python slides `"mass"` across every start: `"supe"`, `"uper"`, `"perh"` … and none of the 7 windows equals `"mass"`.\n\nSo all three texts failed for `"mass"` - it is not added to the result.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["s", "u", "p", "e", "r", "h", "e", "r", "o"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              window: { from: 0, to: 3 },
              caption: 'first window "supe" vs pattern "mass"',
            },
            {
              kind: "vars",
              items: [{ name: '"mass" in "superhero"', value: "False", state: "muted" }],
            },
          ],
        },
        {
          title: 'i = 1 · "as" inside "mass"',
          body:
            'Next pattern: `"as"`. Against `"mass"` the scan finds it at index 1 - the letters `a s` sit inside `m a s s`.\n\nThe condition is `True`, so the next line runs.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["m", "a", "s", "s"],
              states: { 1: "found", 2: "found" },
              window: { from: 1, to: 2 },
              caption: '"as" found at index 1',
            },
            {
              kind: "vars",
              items: [{ name: '"as" in "mass"', value: "True", state: "found" }],
            },
          ],
        },
        {
          title: 'Append "as" and break',
          body:
            'The condition is true, so `result.append("as")` runs and `break` stops testing more texts for this pattern - one match is enough.\n\n`result = ["as"]`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [{ name: "result", value: '["as"]', state: "found" }],
            },
          ],
        },
        {
          title: '"hero" vs "mass" and "as"',
          body:
            'Next pattern: `"hero"`. Against `"mass"` the lengths are equal but the words differ; against `"as"` the text is shorter. Both checks are `False` - only `"superhero"` remains.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: '"hero" in "mass"', value: "False", state: "muted" },
                { name: '"hero" in "as"', value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: '"hero" found inside "superhero"',
          body:
            "Scanning `s u p e r h e r o` reaches indexes 5-8: exactly `h e r o`. The window is highlighted and the check returns `True`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 2: "active", 3: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "array",
              label: "text",
              chars: true,
              values: ["s", "u", "p", "e", "r", "h", "e", "r", "o"],
              states: { 5: "found", 6: "found", 7: "found", 8: "found" },
              window: { from: 5, to: 8 },
              caption: '"hero" found at index 5',
            },
            {
              kind: "vars",
              items: [{ name: '"hero" in "superhero"', value: "True", state: "found" }],
            },
          ],
        },
        {
          title: 'Append "hero"',
          body: 'Append and break again: `result = ["as", "hero"]`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "visited", 1: "found", 2: "found", 3: "visited" },
            },
            {
              kind: "vars",
              items: [{ name: "result", value: '["as", "hero"]', state: "found" }],
            },
          ],
        },
        {
          title: '"superhero" fits inside nothing',
          body:
            "The last pattern is 10 characters - longer than every other word. No check can possibly succeed, so the inner loop only wastes comparisons.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "longest other word",
              left: "10",
              op: ">",
              right: "4",
              result: "True",
              verdict: "too-big",
              verdictText: "nothing can contain it",
            },
          ],
        },
        {
          title: "Return the collected words",
          body:
            "Every word was compared with every other word: about `n²` checks of up to `l` characters each. Correct, but slow when the list and the words grow.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["as", "hero"]',
              sub: "order follows the input",
            },
          ],
        },
      ],
    },
    {
      id: "kmp",
      name: "KMP (prefix table)",
      tagline: "Build the pattern's border table once, then scan every text in one pass without ever backing up.",
      time: "O(n² · l)",
      space: "O(l)",
      pseudocode: [
        "# prefix(p): pi[i] = longest border of p[:i+1]",
        "pi = [0] * len(p), j = 0",
        "for x in 1..len(p)-1:",
        "    while j and p[x] != p[j]: j = pi[j-1]",
        "    if p[x] == p[j]: j += 1",
        "    pi[x] = j",
        "# contains(t, p, pi):",
        "j = 0",
        "for c in t:",
        "    while j and c != p[j]: j = pi[j-1]",
        "    if c == p[j]: j += 1",
        "    if j == len(p): return True",
        "return False",
        "# main:",
        "for i, pat in enumerate(words):",
        "    pi = prefix(pat)",
        "    for k, text in enumerate(words):",
        "        if i != k and contains(text, pat, pi):",
        "            result.append(pat)",
        "            break",
        "return result",
      ],
      code: `def string_matching(words):
    def prefix(p):
        pi = [0] * len(p)
        j = 0
        for i in range(1, len(p)):
            while j and p[i] != p[j]:
                j = pi[j - 1]
            if p[i] == p[j]:
                j += 1
            pi[i] = j
        return pi

    def contains(text, pat, pi):
        j = 0
        for c in text:
            while j and c != pat[j]:
                j = pi[j - 1]
            if c == pat[j]:
                j += 1
            if j == len(pat):
                return True
        return False

    result = []
    for i, pat in enumerate(words):
        pi = prefix(pat)
        for k, text in enumerate(words):
            if i != k and contains(text, pat, pi):
                result.append(pat)
                break
    return result`,
      steps: [
        {
          title: 'Border table for "hero"',
          body:
            '`pi[i]` = length of the longest proper prefix of `pat[:i+1]` that is also a suffix. It is built once per pattern and reused for every text.\n\nFor `"hero"` nothing repeats: `"h"`, `"he"`, `"her"` never reappear at the end, so `pi = [0, 0, 0, 0]`.',
          pseudoLine: 2,
          codeLine: 26,
          note: {
            kind: "tip",
            title: "Where the table pays off",
            text: 'For a pattern like "aabaa", pi = [0, 1, 0, 1, 2]: after matching "aaba" and failing on the next character, j = pi[3] = 1 keeps the "a" that still matches instead of restarting from 0.',
          },
          visual: [
            {
              kind: "array",
              label: 'pat = "hero"',
              chars: true,
              values: ["h", "e", "r", "o"],
            },
            { kind: "vars", items: [{ name: "pi", value: "[0, 0, 0, 0]" }] },
          ],
        },
        {
          title: 'Check "mass": no letter matches',
          body:
            'The scan reads the text with `c` while `j` counts how many pattern characters are already matched. `j = 0`, so every character is compared with `pat[0] = "h"`.\n\n`m`, `a`, `s`, `s` - none is `h`, so `j` stays 0 and the text runs out without a match.',
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: 'text = "mass"',
              chars: true,
              values: ["m", "a", "s", "s"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
              caption: 'no "h" anywhere',
            },
            {
              kind: "array",
              label: 'pat = "hero"',
              chars: true,
              values: ["h", "e", "r", "o"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0" },
                { name: "contains", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Check "as": too short',
          body:
            '`"as"` has 2 characters while `"hero"` has 4 - even if every character matched, `j` could never reach 4. None matches `h` anyway, so the scan ends with `j = 0` and returns `False`.',
          pseudoLine: 13,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: 'text = "as"',
              chars: true,
              values: ["a", "s"],
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(text)", value: "2" },
                { name: "len(pat)", value: "4" },
                { name: "contains", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Scan "superhero": first 5 letters',
          body:
            'Now the long text. `s`, `u`, `p`, `e`, `r` are each compared with `pat[0] = "h"` - none matches, so `j` stays 0. The scan continues at the next character.',
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: 'text = "superhero"',
              chars: true,
              values: ["s", "u", "p", "e", "r", "h", "e", "r", "o"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "c", index: 5 }],
              caption: "next character: index 5",
            },
            {
              kind: "array",
              label: 'pat = "hero"',
              chars: true,
              values: ["h", "e", "r", "o"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "0" }] },
          ],
        },
        {
          title: "'h' matches → j = 1",
          body:
            'At index 5, `c = "h"` equals `pat[0] = "h"`, so `j` becomes 1. The next text character must now match `pat[1] = "e"`.',
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: 'text = "superhero"',
              chars: true,
              values: ["s", "u", "p", "e", "r", "h", "e", "r", "o"],
              states: { 5: "active" },
              pointers: [{ name: "c", index: 5 }],
            },
            {
              kind: "array",
              label: 'pat = "hero"',
              chars: true,
              values: ["h", "e", "r", "o"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "0 + 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "'e' matches → j = 2",
          body: '`c = "e"` equals `pat[1] = "e"`, so `j = 2`. Two characters of `"hero"` are matched: `"he"`.',
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: 'text = "superhero"',
              chars: true,
              values: ["s", "u", "p", "e", "r", "h", "e", "r", "o"],
              states: { 5: "found", 6: "active" },
              pointers: [{ name: "c", index: 6 }],
            },
            {
              kind: "array",
              label: 'pat = "hero"',
              chars: true,
              values: ["h", "e", "r", "o"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "2", state: "found" }] },
          ],
        },
        {
          title: "'r' matches → j = 3",
          body: '`c = "r"` equals `pat[2] = "r"`, so `j = 3`. Only the final `"o"` is missing.',
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: 'text = "superhero"',
              chars: true,
              values: ["s", "u", "p", "e", "r", "h", "e", "r", "o"],
              states: { 5: "found", 6: "found", 7: "active" },
              pointers: [{ name: "c", index: 7 }],
            },
            {
              kind: "array",
              label: 'pat = "hero"',
              chars: true,
              values: ["h", "e", "r", "o"],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "3", state: "found" }] },
          ],
        },
        {
          title: "'o' matches → j = 4",
          body:
            '`c = "o"` equals `pat[3]` → `j = 4`, which is exactly `len("hero")`. The whole pattern matched inside `"superhero"`, ending at index 8.',
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: 'text = "superhero"',
              chars: true,
              values: ["s", "u", "p", "e", "r", "h", "e", "r", "o"],
              states: { 5: "found", 6: "found", 7: "found", 8: "active" },
              pointers: [{ name: "c", index: 8 }],
            },
            {
              kind: "array",
              label: 'pat = "hero"',
              chars: true,
              values: ["h", "e", "r", "o"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "4 = len(pat)", state: "found" }] },
          ],
        },
        {
          title: "j == len(pat) → return True",
          body:
            "The check `j == len(pat)` is true (`4 == 4`), so `contains` returns `True`. The pattern fully matched inside the text - ending at index 8, starting at 5.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: 'text = "superhero"',
              chars: true,
              values: ["s", "u", "p", "e", "r", "h", "e", "r", "o"],
              states: { 5: "found", 6: "found", 7: "found", 8: "found" },
              window: { from: 5, to: 8 },
            },
            {
              kind: "calc",
              label: "pattern complete?",
              left: "j = 4",
              op: "==",
              right: "len(pat) = 4",
              result: "True",
              verdict: "match",
            },
          ],
        },
        {
          title: 'Append "hero" → answer',
          body:
            'Back in the main loop the condition is true, so `"hero"` is appended and the inner loop breaks. `"as"` was appended the same way earlier; `"mass"` and `"superhero"` are in no other word.\n\nEach pattern costs O(l) to prepare plus O(l) per text, so the whole thing is O(n² · l) - a linear scan per pair, with no character ever re-read.',
          pseudoLine: 19,
          codeLine: 29,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["as", "hero"]',
              sub: "O(n² · l) time · O(l) space",
            },
          ],
        },
      ],
    },
    {
      id: "aho-corasick",
      name: "Aho-Corasick automaton",
      tagline: "One trie of all the words plus suffix links - every word is scanned once against all patterns at the same time.",
      time: "O(total length + matches)",
      space: "O(total length)",
      pseudocode: [
        "kids, fail, out = trie of every word, {}, {}",
        "for i, w in enumerate(words):",
        "    node = root",
        "    for c in w: node = kids[node][c]",
        "    out[node].append(i)",
        "q = all children of the root",
        "while q:",
        "    node = q.popleft()",
        "    for c, child in kids[node].items():",
        "        f = fail[node]",
        "        while f and c not in kids[f]: f = fail[f]",
        "        fail[child] = kids[f].get(c, root)",
        "        out[child] += out[fail[child]]",
        "        q.append(child)",
        "found = set()",
        "for i, w in enumerate(words):",
        "    node = root",
        "    for c in w:",
        "        while node and c not in kids[node]: node = fail[node]",
        "        node = kids[node].get(c, root)",
        "        found |= {j for j in out[node] if j != i}",
        "return [words[i] for i in range(len(words)) if i in found]",
      ],
      code: `from collections import defaultdict, deque

def string_matching(words):
    kids, fail, out = defaultdict(dict), defaultdict(str), defaultdict(list)
    for i, w in enumerate(words):
        node = ""
        for c in w:
            node = kids[node].setdefault(c, node + c)
        out[node].append(i)
    q = deque(kids[""].values())
    while q:
        node = q.popleft()
        for c, child in kids[node].items():
            f = fail[node]
            while f and c not in kids[f]:
                f = fail[f]
            fail[child] = kids[f].get(c, "")
            out[child] += out[fail[child]]
            q.append(child)
    found = set()
    for i, w in enumerate(words):
        node = ""
        for c in w:
            while node and c not in kids[node]:
                node = fail[node]
            node = kids[node].get(c, "")
            found.update(j for j in out[node] if j != i)
    return [words[i] for i in range(len(words)) if i in found]`,
      steps: [
        {
          title: "One trie for all four words",
          body:
            "Insert every word character by character - each node is the prefix it spells, and the node where a word ends records that word's index in `out`.\n\nThe trie alone only knows prefixes: `\"hero\"` is a suffix of `\"superhero\"`, but no trie path connects them.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "trie · one row per depth",
              rows: [
                ["root"],
                ["m", "a", "h", "s"],
                ["ma", "as", "he", "su"],
                ["mas", "her", "sup"],
                ["mass", "hero", "supe"],
                ["super"],
                ["superh"],
                ["superhe"],
                ["superher"],
                ["superhero"],
              ],
              states: { "2,1": "found", "4,0": "found", "4,1": "found", "9,0": "found" },
              caption: "each cell is a node, labeled by the prefix it spells; green = a word ends there",
            },
            {
              kind: "hash",
              label: "out",
              entries: [
                { key: '"mass"', value: "0" },
                { key: '"as"', value: "1" },
                { key: '"hero"', value: "2" },
                { key: '"superhero"', value: "3" },
              ],
            },
          ],
        },
        {
          title: 'Suffix link: fail("mas") = "as"',
          body:
            'A BFS over the trie sets `fail[child]` = the longest proper suffix of the child\'s path that is also a node. For `"mas"`: `fail["ma"] = "a"`, and `"a"` has a child `"s"`, so `fail["mas"] = "as"`.\n\nEvery node gets such a link - `"superhero"` will point at `"hero"` for the same reason.',
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "trie · one row per depth",
              rows: [
                ["root"],
                ["m", "a", "h", "s"],
                ["ma", "as", "he", "su"],
                ["mas", "her", "sup"],
                ["mass", "hero", "supe"],
                ["super"],
                ["superh"],
                ["superhe"],
                ["superher"],
                ["superhero"],
              ],
              states: { "2,0": "active", "1,1": "active", "2,1": "found", "3,0": "compare" },
              caption: 'fail walks from "ma" to "a", then follows child "s" to "as"',
            },
            {
              kind: "vars",
              items: [
                { name: "fail[ma]", value: '"a"' },
                { name: "'s' in kids[a]", value: "yes" },
                { name: "fail[mas]", value: '"as"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Inherit outputs along the links",
          body:
            'After the links are set, every node also takes over its suffix\'s outputs: `out["mas"] += out["as"]` gives `[1]`.\n\nThat one line is the magic - reaching `"mas"` while scanning `"mass"` is enough to discover `"as"` inside it.',
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "out after inheritance",
              entries: [
                { key: '"as"', value: "[1]" },
                { key: '"mas"', value: "[] + [1] = [1]", state: "new" },
                { key: '"mass"', value: "[0]" },
                { key: '"hero"', value: "[2]" },
                { key: '"superhero"', value: "[3] + [2] = [3, 2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Scan "mass": reach "mas"',
          body:
            'Now run every word through the automaton. Reading `m`, `a`, `s` of `"mass"` lands on node `"mas"`.\n\nIts outputs are `[1]` - word 1 (`"as"`) ends here, even though we are inside word 0.',
          pseudoLine: 20,
          codeLine: 26,
          visual: [
            {
              kind: "array",
              label: 'w = "mass"',
              chars: true,
              values: ["m", "a", "s", "s"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "c", index: 2 }],
              window: { from: 1, to: 2 },
              caption: 'the matched suffix "as" is the window',
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: '"mas"' },
                { name: "out[node]", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: 'Mark "as" as found',
          body:
            "`1 != 0` (not the word itself), so word 1 is a substring of another word: `found = {1}`. Had the output been `[0]`, the filter `j != i` would drop it.",
          pseudoLine: 21,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "active", 1: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "found", value: "{1}", state: "found" }] },
          ],
        },
        {
          title: 'Finish "mass": output is itself',
          body:
            'The last `s` moves on to node `"mass"`. Its output is `[0]` - that is the very word we are scanning - so the filter drops it and nothing new is found.',
          pseudoLine: 21,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: 'w = "mass"',
              chars: true,
              values: ["m", "a", "s", "s"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "c", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: '"mass"' },
                { name: "out[node]", value: "[0]" },
                { name: "j != i", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: '"as" and "hero" only find themselves',
          body:
            'Scanning `"as"` ends on node `"as"` with output `[1]`; scanning `"hero"` ends on `"hero"` with output `[2]`. In both cases `j == i`, so the filter drops the output and `found` stays `{1}`.',
          pseudoLine: 21,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "visited", 1: "found", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: '"as" → out', value: "[1] = itself", state: "muted" },
                { name: '"hero" → out', value: "[2] = itself", state: "muted" },
                { name: "found", value: "{1}", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Scan "superhero" → node "superhero"',
          body:
            'The last word walks its own path: `s`, `u`, `p`, `e`, `r`, `h`, `e`, `r`, `o` - the final `o` lands on node `"superhero"`.\n\nIts fail link is `"hero"`, so its outputs were inherited: `out = [3] + [2] = [3, 2]`. With `i = 3`, word 2 survives the filter.',
          pseudoLine: 20,
          codeLine: 26,
          visual: [
            {
              kind: "array",
              label: 'w = "superhero"',
              chars: true,
              values: ["s", "u", "p", "e", "r", "h", "e", "r", "o"],
              states: { 5: "found", 6: "found", 7: "found", 8: "found" },
              pointers: [{ name: "c", index: 8 }],
              window: { from: 5, to: 8 },
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: '"superhero"' },
                { name: "fail[node]", value: '"hero"' },
                { name: "out[node]", value: "[3, 2]" },
                { name: "found", value: "{1, 2}", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the matched words",
          body:
            '`found = {1, 2}` - rebuild the answer in input order: `["as", "hero"]`.\n\nEach character of each word was read once, plus the outputs it produced, so the total work is linear in the input - the optimal approach for this problem.',
          pseudoLine: 22,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["mass", "as", "hero", "superhero"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["as", "hero"]',
              sub: "O(total length) time",
            },
          ],
        },
      ],
    },
  ],
};
