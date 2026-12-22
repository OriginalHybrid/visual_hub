import type { Lesson } from "../../lib/types";

export const maskingPersonalInformation: Lesson = {
  question: 831,
  statement:
    "You are given a personal information string `s` - either an email address or a phone number, possibly containing spaces, parentheses, dashes and a country code. For an email, mask the name: keep its first and last character with exactly five asterisks between them, and lowercase everything. For a phone number, remove every non-digit character and keep the last 4 digits as `***-***-XXXX`, prefixed with `+` and a masked country code when more than 10 digits remain.",
  example: {
    input: 's = "LeetCode@LeetCode.com"',
    output: '"l*****e@leetcode.com"',
    explanation: "Email: the name LeetCode keeps L and e, becoming l*****e, and the domain is lowercased.",
  },
  tags: ["String"],
  approaches: [
    {
      id: "manual-parse",
      name: "Manual parse",
      tagline: "The literal plan: branch on the '@', split the email by hand, and collect phone digits with a loop.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if '@' in s:                        # email",
        "    name, domain = s.split('@')",
        "    return (name[0] + '*****' + name[-1] + '@' + domain).lower()",
        "digits = ''                         # phone",
        "for ch in s:",
        "    if ch is a digit: digits += ch",
        "local = '***-***-' + digits[-4:]",
        "if len(digits) == 10: return local",
        "return '+' + '*' * (len(digits) - 10) + '-' + local",
      ],
      code: `def mask_pii(s):
    if '@' in s:
        name, domain = s.split('@')
        return (name[0] + '*****' + name[-1] + '@' + domain).lower()
    digits = ''
    for ch in s:
        if ch.isdigit():
            digits += ch
    local = '***-***-' + digits[-4:]
    if len(digits) == 10:
        return local
    return '+' + '*' * (len(digits) - 10) + '-' + local`,
      steps: [
        {
          title: "Is there an @?",
          body:
            "The whole problem hinges on one character: an `@` means email, anything else is a phone number.\n\nScanning `s = 'LeetCode@LeetCode.com'` left to right, the `@` sits at index 8 - so this input takes the email branch.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e", "@", "L", "e", "e", "t", "C", "o", "d", "e", ".", "c", "o", "m"],
              states: { 8: "found" },
              caption: "'@' at index 8 → email",
            },
            { kind: "vars", items: [{ name: "branch", value: "email", state: "found" }] },
          ],
        },
        {
          title: "Split at @",
          body:
            "`s.split('@')` cuts exactly at index 8: `name = 'LeetCode'` (indices 0-7) and `domain = 'LeetCode.com'` (indices 9-20).\n\nNothing is masked yet - we just hold the two pieces.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e"],
              states: { 0: "active", 7: "active" },
              caption: "indices 0-7 of s",
            },
            {
              kind: "array",
              label: "domain",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e", ".", "c", "o", "m"],
              caption: "indices 9-20 of s",
            },
          ],
        },
        {
          title: "Keep first and last of the name",
          body:
            "Only the outer letters survive: `name[0] = 'L'` and `name[-1] = 'e'`. Everything between them is replaced by exactly five asterisks - always five, however long the name is.\n\nSo `LeetCode` becomes `L*****e`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e"],
              states: { 0: "active", 7: "compare", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted" },
              pointers: [{ name: "first", index: 0 }, { name: "last", index: 7, tone: "mint" }],
              caption: "middle letters are dropped",
            },
            {
              kind: "vars",
              items: [
                { name: "name[0]", value: "L" },
                { name: "name[-1]", value: "e" },
                { name: "mask", value: "*****", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Lowercase and assemble",
          body:
            "`.lower()` applies to the whole assembled string, so `L`, `e` and the domain all become lowercase: `l*****e@leetcode.com`.\n\nThe email branch is done - one split, one format, one lowercase.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "returned string",
              chars: true,
              values: ["l", "*", "*", "*", "*", "*", "e", "@", "l", "e", "e", "t", "c", "o", "d", "e", ".", "c", "o", "m"],
              states: { 7: "found" },
              caption: "same shape as the input, all lowercase",
            },
            { kind: "vars", items: [{ name: "return", value: "l*****e@leetcode.com", state: "found" }] },
          ],
        },
        {
          title: "No @ → scan for digits",
          body:
            "Now `s = '1(234)567-890'`: there is no `@`, so the phone branch starts by walking the string character by character.\n\nDigits are kept; punctuation like `(`, `)` and `-` is skipped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "(", "2", "3", "4", ")", "5", "6", "7", "-", "8", "9", "0"],
              states: { 0: "active", 2: "active", 3: "active", 4: "active", 6: "active", 7: "active", 8: "active", 10: "active", 11: "active", 12: "active", 1: "muted", 5: "muted", 9: "muted" },
              caption: "punctuation is not a digit",
            },
          ],
        },
        {
          title: "Digits collected: 1234567890",
          body:
            "After the loop `digits` holds every digit in order: `1234567890`. The parentheses and dash are simply gone.\n\nThis sanitized string is what every later line works on.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
            },
            { kind: "vars", items: [{ name: "len(digits)", value: "10" }] },
          ],
        },
        {
          title: "Keep the last four: 7890",
          body:
            "`digits[-4:]` takes the final four digits - the only part a human may see. The prefix is fixed: `***-***-`.\n\nSo `local = '***-***-7890'`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "found", 7: "found", 8: "found", 9: "found" },
              caption: "only the last 4 survive",
            },
            { kind: "vars", items: [{ name: "local", value: "***-***-7890", state: "active" }] },
          ],
        },
        {
          title: "Count decides: 10 digits",
          body:
            "`len(digits) = 10` - exactly a domestic number - so the comparison `== 10` is true and no country code is needed.\n\nWith 11 or more digits this check would fail and the last line would run instead.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(digits)", value: "10" },
                { name: "== 10", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return the local mask",
          body:
            "The true branch returns `***-***-7890` directly - the country code and all earlier digits are dropped.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "***-***-7890", sub: "10 digits · no country code" }],
        },
        {
          title: "12 digits → prefix a country code",
          body:
            "For `s = '86-(10)12345678'` the same loop collects `861012345678` - 12 digits. `len(digits) - 10 = 2`, so the prefix is `+` followed by two asterisks, then `-` and the local mask.\n\nFinal string: `+**-***-***-5678`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["8", "6", "1", "0", "1", "2", "3", "4", "5", "6", "7", "8"],
              states: { 0: "compare", 1: "compare", 8: "found", 9: "found", 10: "found", 11: "found" },
              caption: "country code = first 2 digits · last 4 kept",
            },
            { kind: "calc", label: "country code length", left: "12", op: "−", right: "10", result: "2" },
            { kind: "answer", label: "return", value: "+**-***-***-5678", sub: "2-digit country code" },
          ],
        },
      ],
    },
    {
      id: "regex",
      name: "Regex",
      tagline: "Let one pattern decide email versus phone, and let re.sub scrub the phone punctuation.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "email = re.match(r'^([A-Za-z])[^@]*([A-Za-z])@(.+)$', s)",
        "if email:",
        "    first, last, domain = email.groups()",
        "    return f\"{first}*****{last}@{domain}\".lower()",
        "digits = re.sub(r'\\D', '', s)",
        "local = f\"***-***-{digits[-4:]}\"",
        "country = len(digits) - 10",
        "return f\"+{'*' * country}-{local}\" if country else local",
      ],
      code: `import re

def mask_pii(s):
    email = re.match(r'^([A-Za-z])[^@]*([A-Za-z])@(.+)$', s)
    if email:
        first, last, domain = email.groups()
        return f"{first}*****{last}@{domain}".lower()
    digits = re.sub(r'\\D', '', s)
    local = f"***-***-{digits[-4:]}"
    country = len(digits) - 10
    return f"+{'*' * country}-{local}" if country else local`,
      steps: [
        {
          title: "One pattern describes the email",
          body:
            "Instead of `'@' in s` plus a split, a regular expression describes the shape: one letter, anything that is not `@`, one letter, `@`, then the domain.\n\n`[^@]*` greedily eats the middle, so the second letter group lands on the last letter before `@`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["L", "e", "e", "t", "C", "o", "d", "e", "@", "L", "e", "e", "t", "C", "o", "d", "e", ".", "c", "o", "m"],
              states: { 0: "active", 7: "compare", 8: "found" },
              caption: "group 1 = L · group 2 = e · group 3 = domain",
            },
            { kind: "vars", items: [{ name: "re.match", value: "matched", state: "found" }] },
          ],
        },
        {
          title: "Groups: L, e, LeetCode.com",
          body:
            "`email.groups()` returns the three captured pieces: `first = 'L'`, `last = 'e'`, `domain = 'LeetCode.com'`.\n\nThe middle `eetCode` was matched by `[^@]*` but never captured - we do not need it.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "first", value: "L" },
                { name: "last", value: "e" },
                { name: "domain", value: "LeetCode.com" },
              ],
            },
          ],
        },
        {
          title: "Format and lowercase",
          body:
            "The f-string glues `first + '*****' + last + '@' + domain`, and `.lower()` finishes the job: `l*****e@leetcode.com`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "return", value: "l*****e@leetcode.com", state: "found" }] },
          ],
        },
        {
          title: "Phone: re.sub strips non-digits",
          body:
            "`s = '86-(10)12345678'` does not match the pattern (there is no `@`), so `re.sub(r'\\D', '', s)` deletes every non-digit in one sweep - `\\D` means “not a digit”.\n\nWhat remains is `861012345678`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["8", "6", "-", "(", "1", "0", ")", "1", "2", "3", "4", "5", "6", "7", "8"],
              states: { 0: "active", 1: "active", 4: "active", 5: "active", 7: "active", 8: "active", 9: "active", 10: "active", 11: "active", 12: "active", 13: "active", 14: "active", 2: "muted", 3: "muted", 6: "muted" },
            },
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["8", "6", "1", "0", "1", "2", "3", "4", "5", "6", "7", "8"],
            },
          ],
        },
        {
          title: "Slice the last four: 5678",
          body:
            "`digits[-4:]` is `5678` (indices 8-11), so `local = '***-***-5678'`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["8", "6", "1", "0", "1", "2", "3", "4", "5", "6", "7", "8"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "found", 9: "found", 10: "found", 11: "found" },
            },
            { kind: "vars", items: [{ name: "local", value: "***-***-5678", state: "active" }] },
          ],
        },
        {
          title: "Country code length: 12 − 10 = 2",
          body:
            "`country = len(digits) - 10 = 2`. Zero would mean a plain domestic number and the ternary would return `local`; two means a `+**` prefix.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "country = len(digits) − 10", left: "12", op: "−", right: "10", result: "2" },
            { kind: "vars", items: [{ name: "country", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Return +**-***-***-5678",
          body:
            "`f\"+{'*' * country}-{local}\"` repeats `*` twice and appends the local mask: `+**-***-***-5678`.\n\nThe whole solution is one pattern, one substitution and two f-strings.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "+**-***-***-5678", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "digits-slice",
      name: "Digits + slicing",
      tagline: "The canonical solution: one join over a digit generator, then slice the last four and branch on the length.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if '@' in s:",
        "    name, domain = s.split('@')",
        "    return f\"{name[0]}*****{name[-1]}@{domain}\".lower()",
        "digits = ''.join(ch for ch in s if ch.isdigit())",
        "local = f\"***-***-{digits[-4:]}\"",
        "if len(digits) == 10:",
        "    return local",
        "return f\"+{'*' * (len(digits) - 10)}-{local}\"",
      ],
      code: `def mask_pii(s):
    if '@' in s:
        name, domain = s.split('@')
        return f"{name[0]}*****{name[-1]}@{domain}".lower()
    digits = ''.join(ch for ch in s if ch.isdigit())
    local = f"***-***-{digits[-4:]}"
    if len(digits) == 10:
        return local
    return f"+{'*' * (len(digits) - 10)}-{local}"`,
      steps: [
        {
          title: "Email: split and keep the edges",
          body:
            "This final version says the same thing in a few expressions. For an email, `split('@')` gives name and domain, and the f-string keeps `name[0]` and `name[-1]` with five stars between.\n\nOn `s = 'AB@qq.com'`: name `AB`, domain `qq.com`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "B", "@", "q", "q", ".", "c", "o", "m"],
              states: { 0: "active", 1: "compare", 2: "found" },
              caption: "split at index 2",
            },
            {
              kind: "vars",
              items: [
                { name: "name", value: "AB" },
                { name: "domain", value: "qq.com" },
              ],
            },
          ],
        },
        {
          title: "Assemble, then lowercase",
          body:
            "`f'{name[0]}*****{name[-1]}@{domain}'` builds `A*****B@qq.com`; `.lower()` turns it into `a*****b@qq.com`.\n\nOnly two letters survive from the name - the mask is always five stars.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "returned string",
              chars: true,
              values: ["a", "*", "*", "*", "*", "*", "b", "@", "q", "q", ".", "c", "o", "m"],
              states: { 7: "found" },
            },
            { kind: "vars", items: [{ name: "return", value: "a*****b@qq.com", state: "found" }] },
          ],
        },
        {
          title: "Phone: a generator keeps digits",
          body:
            "No `@` → `''.join(ch for ch in s if ch.isdigit())`. The generator yields only digits and `join` glues them together: `1234567890`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "(", "2", "3", "4", ")", "5", "6", "7", "-", "8", "9", "0"],
              states: { 0: "active", 2: "active", 3: "active", 4: "active", 6: "active", 7: "active", 8: "active", 10: "active", 11: "active", 12: "active", 1: "muted", 5: "muted", 9: "muted" },
            },
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
            },
          ],
        },
        {
          title: "local = ***-***-7890",
          body:
            "The last four digits are `7890`, and the prefix is fixed: `local = '***-***-7890'`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            { kind: "vars", items: [{ name: "local", value: "***-***-7890", state: "active" }] },
          ],
        },
        {
          title: "Compare with 10",
          body:
            "`len(digits) == 10` is true for this input, so the next line returns `local` immediately.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(digits)", value: "10" },
                { name: "== 10", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return local",
          body: "No country code - the domestic mask is the answer.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "***-***-7890", sub: "10 digits" }],
        },
        {
          title: "Else: prefix the country code",
          body:
            "For a 12-digit number the comparison is false and the last line runs instead: `12 - 10 = 2` masked country-code digits, then the same local mask: `+**-***-***-5678`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["8", "6", "1", "0", "1", "2", "3", "4", "5", "6", "7", "8"],
              states: { 0: "compare", 1: "compare", 8: "found", 9: "found", 10: "found", 11: "found" },
            },
            { kind: "calc", left: "12", op: "−", right: "10", result: "2" },
            { kind: "answer", label: "return", value: "+**-***-***-5678", sub: "12 digits · 2-digit country code" },
          ],
        },
      ],
    },
  ],
};
