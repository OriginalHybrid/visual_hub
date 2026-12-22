import type { Lesson } from "../../lib/types";

export const uniqueEmailAddresses: Lesson = {
  question: 929,
  statement:
    "Every email address has a local name and a domain, separated by `@`. In the local name, dots `.` are ignored and everything from the first `+` onward is ignored; the domain is kept exactly as written. Given a list of `emails`, return how many distinct addresses actually receive mail.",
  example: {
    input:
      'emails = ["test.email+alex@leetcode.com","test.e.mail+bob.cathy@leetcode.com","testemail+david@lee.tcode.com"]',
    output: "2",
    explanation:
      '"test.email+alex@..." and "test.e.mail+bob.cathy@..." both become "testemail@leetcode.com", while "testemail+david@lee.tcode.com" becomes "testemail@lee.tcode.com" - a different domain, so 2 addresses remain.',
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "scan-and-list",
      name: "Scan characters, dedupe with a list",
      tagline: "Walk each local name by hand, then check the result against a plain list.",
      time: "O(n² · l)",
      space: "O(n · l)",
      pseudocode: [
        "unique = []",
        "for email in emails:",
        "    local, domain = email.split('@')",
        '    clean = ""',
        "    for ch in local:",
        "        if ch == '+': break",
        "        if ch != '.': clean += ch",
        "    candidate = clean + '@' + domain",
        "    if candidate not in unique:",
        "        unique.append(candidate)",
        "return len(unique)",
      ],
      code: `def num_unique_emails(emails):
    unique = []
    for email in emails:
        local, domain = email.split('@')
        clean = ""
        for ch in local:
            if ch == "+":
                break
            if ch != ".":
                clean += ch
        candidate = clean + "@" + domain
        if candidate not in unique:
            unique.append(candidate)
    return len(unique)`,
      steps: [
        {
          title: "Split email 1 at @",
          body:
            "The local name is everything before `@`; the domain is everything after it and never changes. Email 1 is `test.email+alex@leetcode.com` - local `test.email+alex`, domain `leetcode.com`.\n\nOnly the local part needs work, so we walk it character by character.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "local part (email 1)",
              chars: true,
              values: ["t", "e", "s", "t", ".", "e", "m", "a", "i", "l", "+", "a", "l", "e", "x"],
              pointers: [{ name: "ch", index: 0 }],
              caption: "the domain leetcode.com is kept aside untouched",
            },
            {
              kind: "vars",
              items: [
                { name: "domain", value: "leetcode.com" },
                { name: "clean", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Keep letters, drop dots, stop at +",
          body:
            "Walk the local name once: each `.` is skipped, each letter is appended, and the first `+` ends the name.\n\nIndexes 0-9 give `testemail` (the dot at index 4 never made it in), and index 10 is `+` - so the rest `alex` is thrown away.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "local part (email 1)",
              chars: true,
              values: ["t", "e", "s", "t", ".", "e", "m", "a", "i", "l", "+", "a", "l", "e", "x"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "out",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "compare",
                11: "muted",
                12: "muted",
                13: "muted",
                14: "muted",
              },
              pointers: [{ name: "ch", index: 10 }],
              caption: "dot at index 4 dropped · '+' at index 10 breaks",
            },
            {
              kind: "vars",
              items: [{ name: "clean", value: "testemail", state: "new" }],
            },
          ],
        },
        {
          title: "Rebuild: local + @ + domain",
          body:
            "`candidate = \"testemail\" + \"@\" + \"leetcode.com\"` = `testemail@leetcode.com`. This is the address that actually receives mail.\n\nOnly now do we check whether it was seen before.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "clean", value: "testemail" },
                { name: "domain", value: "leetcode.com" },
                { name: "candidate", value: "testemail@leetcode.com", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Not in unique → append",
          body:
            "`unique` is empty, so `candidate not in unique` is true. Append it: `unique = [\"testemail@leetcode.com\"]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "unique",
              values: ["testemail@leetcode.com"],
              states: { 0: "active" },
              caption: "first distinct address",
            },
            {
              kind: "vars",
              items: [{ name: "candidate in unique?", value: "no" }],
            },
          ],
        },
        {
          title: "Email 2 cleans to testemail",
          body:
            "`test.e.mail+bob.cathy@leetcode.com`: the scan keeps `testemail` (two dots dropped, `+bob.cathy` cut), and the domain is still `leetcode.com`.\n\nSo the rebuilt candidate is `testemail@leetcode.com` - exactly the address already stored.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "local part (email 2)",
              chars: true,
              values: [
                "t", "e", "s", "t", ".", "e", ".", "m", "a", "i", "l", "+", "b", "o", "b", ".", "c", "a", "t", "h", "y",
              ],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "out",
                5: "found",
                6: "out",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "compare",
                12: "muted",
                13: "muted",
                14: "muted",
                15: "muted",
                16: "muted",
                17: "muted",
                18: "muted",
                19: "muted",
                20: "muted",
              },
              pointers: [{ name: "ch", index: 11 }],
            },
            {
              kind: "vars",
              items: [
                { name: "clean", value: "testemail", state: "new" },
                { name: "candidate", value: "testemail@leetcode.com", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Already there → skip",
          body:
            "Membership test: `testemail@leetcode.com` equals `unique[0]`, so the `if` is false and nothing is appended. `unique` stays at one entry.\n\nThis list scan is the slow part: every email compares against all stored ones.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "unique",
              values: ["testemail@leetcode.com"],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "candidate in unique?", value: "yes → skip", state: "found" },
                { name: "len(unique)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Email 3: new domain",
          body:
            "`testemail+david@lee.tcode.com`: the `+david` tail is cut, no dots remain, and the domain is `lee.tcode.com` - different from `leetcode.com`.\n\nSo `candidate = testemail@lee.tcode.com`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "local", value: "testemail+david" },
                { name: "clean", value: "testemail" },
                { name: "domain", value: "lee.tcode.com", state: "active" },
                { name: "candidate", value: "testemail@lee.tcode.com", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Not present → append",
          body:
            "It differs from the stored address (different domain), so it is appended: `unique` now has 2 entries.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "unique",
              values: ["testemail@leetcode.com", "testemail@lee.tcode.com"],
              states: { 0: "found", 1: "active" },
            },
            {
              kind: "vars",
              items: [{ name: "candidate in unique?", value: "no" }],
            },
          ],
        },
        {
          title: "Return len(unique) = 2",
          body:
            "The list holds two distinct addresses. Worst case each membership test scans the whole list - that is the O(n²) part this version pays.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "two distinct addresses",
            },
          ],
        },
      ],
    },
    {
      id: "sort-dedupe",
      name: "Normalize, sort, count runs",
      tagline: "Build the clean addresses with string methods, sort them so duplicates sit together, then count runs.",
      time: "O(n log n · l)",
      space: "O(n · l)",
      pseudocode: [
        "normalized = []",
        "for email in emails:",
        "    local, domain = email.split('@')",
        "    local = local.split('+')[0].replace('.', '')",
        "    normalized.append(local + '@' + domain)",
        "normalized.sort()",
        "count = 1 if normalized else 0",
        "for i in range(1, len(normalized)):",
        "    if normalized[i] != normalized[i - 1]:",
        "        count += 1",
        "return count",
      ],
      code: `def num_unique_emails(emails):
    normalized = []
    for email in emails:
        local, domain = email.split('@')
        local = local.split('+')[0].replace('.', '')
        normalized.append(local + '@' + domain)
    normalized.sort()
    count = 1 if normalized else 0
    for i in range(1, len(normalized)):
        if normalized[i] != normalized[i - 1]:
            count += 1
    return count`,
      steps: [
        {
          title: "Cut at +, drop dots",
          body:
            "Instead of walking characters, let Python do it: `local.split('+')[0]` keeps everything before the first `+`, and `.replace('.', '')` deletes the dots.\n\nFor email 1: `test.email+alex` → `test.email` → `testemail`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "local", value: "test.email+alex" },
                { name: "after split('+')", value: "test.email" },
                { name: "after replace('.')", value: "testemail", state: "new" },
                { name: "domain", value: "leetcode.com" },
              ],
            },
          ],
        },
        {
          title: "All three normalized",
          body:
            "The loop appends `local + '@' + domain` for every email:\n\n`[\"testemail@leetcode.com\", \"testemail@leetcode.com\", \"testemail@lee.tcode.com\"]` - duplicates are still there, and the third address keeps its different domain.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "normalized",
              values: [
                "testemail@leetcode.com",
                "testemail@leetcode.com",
                "testemail@lee.tcode.com",
              ],
              indexLabels: [0, 1, 2],
              caption: "insertion order - duplicates still present",
            },
          ],
        },
        {
          title: "Sort: duplicates become neighbors",
          body:
            "Sorting puts equal strings side by side - that is the whole point. `lee.tcode.com` comes before `leetcode.com` because `.` sorts before `t`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "normalized (sorted)",
              values: [
                "testemail@lee.tcode.com",
                "testemail@leetcode.com",
                "testemail@leetcode.com",
              ],
              states: { 1: "compare", 2: "compare" },
              indexLabels: [0, 1, 2],
              caption: "positions 1 and 2 are now equal",
            },
          ],
        },
        {
          title: "One run is always there",
          body:
            "Start counting runs at 1: a non-empty sorted list has at least one run. The loop then looks for boundaries between runs.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [{ name: "count", value: "1" }],
            },
          ],
        },
        {
          title: "i = 1: compare with index 0",
          body:
            "`normalized[1]` is `testemail@leetcode.com`, `normalized[0]` is `testemail@lee.tcode.com`. They differ - this is a run boundary.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "normalized (sorted)",
              values: [
                "testemail@lee.tcode.com",
                "testemail@leetcode.com",
                "testemail@leetcode.com",
              ],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [{ name: "normalized[1] != normalized[0]", value: "true" }],
            },
          ],
        },
        {
          title: "New run → count = 2",
          body: "The `if` body runs once: `count` goes from 1 to 2.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [{ name: "count", value: "1 → 2", state: "new" }],
            },
          ],
        },
        {
          title: "i = 2: equal → no change",
          body:
            "`normalized[2]` equals `normalized[1]` (`testemail@leetcode.com` twice). The `if` is false, so `count` stays 2 - the duplicate adds no run.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "normalized (sorted)",
              values: [
                "testemail@lee.tcode.com",
                "testemail@leetcode.com",
                "testemail@leetcode.com",
              ],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "normalized[2] != normalized[1]", value: "false" },
                { name: "count", value: "2 (unchanged)", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return count = 2",
          body:
            "Two runs in the sorted list means two distinct addresses. Sorting costs O(n log n), between the O(n²) list version and the O(n) set version.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "two runs → two distinct addresses" },
          ],
        },
      ],
    },
    {
      id: "normalize-set",
      name: "Normalize + set",
      tagline: "The same normalization, but store addresses in a set so duplicates vanish in O(1).",
      time: "O(n · l)",
      space: "O(n · l)",
      pseudocode: [
        "seen = set()",
        "for email in emails:",
        "    local, domain = email.split('@')",
        "    local = local.split('+')[0].replace('.', '')",
        "    seen.add(local + '@' + domain)",
        "return len(seen)",
      ],
      code: `def num_unique_emails(emails):
    seen = set()
    for email in emails:
        local, domain = email.split('@')
        local = local.split('+')[0].replace('.', '')
        seen.add(local + '@' + domain)
    return len(seen)`,
      steps: [
        {
          title: "Email 1: split at @",
          body:
            "A set stores each value once, so duplicates disappear by themselves. For each email, first separate the local name from the domain.\n\nEmail 1: `local = test.email+alex`, `domain = leetcode.com`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "local part (email 1)",
              chars: true,
              values: ["t", "e", "s", "t", ".", "e", "m", "a", "i", "l", "+", "a", "l", "e", "x"],
              caption: "domain kept aside: leetcode.com",
            },
          ],
        },
        {
          title: "Normalize the local part",
          body:
            "`local.split('+')[0]` gives `test.email`, then `.replace('.', '')` removes the dot: `testemail`.\n\nThis is the exact rule from the statement, compressed into two string operations.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "local", value: "test.email+alex" },
                { name: "after split('+')", value: "test.email" },
                { name: "after replace('.')", value: "testemail", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add → set size 1",
          body:
            "Insert `testemail@leetcode.com`. Nothing was there before, so the set grows to one element.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "testemail@leetcode.com", value: "added", state: "new" }],
            },
            {
              kind: "vars",
              items: [{ name: "len(seen)", value: "1" }],
            },
          ],
        },
        {
          title: "Email 2 normalizes the same",
          body:
            "`test.e.mail+bob.cathy@leetcode.com`: cut at `+` → `test.e.mail`, remove dots → `testemail`, same domain. The candidate is again `testemail@leetcode.com`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "after split('+')", value: "test.e.mail" },
                { name: "after replace('.')", value: "testemail", state: "new" },
                { name: "candidate", value: "testemail@leetcode.com", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Already in the set → no-op",
          body:
            "Before inserting, the set is checked: the address is already there. `add` changes nothing and the size stays 1.\n\nThis membership check is O(1) on average - the reason a set beats the list.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "testemail@leetcode.com", value: "already present", state: "found" }],
            },
            {
              kind: "vars",
              items: [{ name: "len(seen)", value: "1 (unchanged)" }],
            },
          ],
        },
        {
          title: "Email 3: different domain",
          body:
            "`testemail+david@lee.tcode.com` → local `testemail`, domain `lee.tcode.com`, so the candidate is `testemail@lee.tcode.com` - not in the set.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "after split('+')", value: "testemail" },
                { name: "domain", value: "lee.tcode.com", state: "active" },
                { name: "candidate", value: "testemail@lee.tcode.com", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add → set size 2",
          body: "The new address is inserted; now `seen` holds two addresses.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "testemail@leetcode.com", value: "present" },
                { key: "testemail@lee.tcode.com", value: "added", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "len(seen)", value: "2", state: "found" }],
            },
          ],
        },
        {
          title: "Return len(seen) = 2",
          body:
            "Each email is normalized once and inserted once - O(n · l) total. The set already removed the duplicate, so its size is the answer.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "O(n · l) time · O(n · l) space",
            },
          ],
        },
      ],
    },
  ],
};
