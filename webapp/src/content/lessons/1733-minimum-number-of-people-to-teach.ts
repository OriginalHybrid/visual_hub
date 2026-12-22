import type { Lesson } from "../../lib/types";

export const minimumNumberOfPeopleToTeach: Lesson = {
  question: 1733,
  statement:
    "`n` languages are numbered `1` to `n`, and some users speak them: `languages[i]` is the list of languages known by user `i + 1`. Each `[u, v]` in `friendships` is a pair of friends (1-indexed users). Two friends can talk only if they share at least one language, and you may teach one user one language. Return the minimum number of users you must teach so that every friendship can communicate.",
  example: {
    input:
      "n = 6, languages = [[1],[2],[1,3],[1,2],[1],[3]], friendships = [[1,2],[1,3],[1,4],[2,3],[2,4]]",
    output: "1",
    explanation:
      "Friendships (1,2) and (2,3) share no language. Teaching person 2 language 1 fixes both - and person 2 can then talk to person 4 too.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "try-every-language",
      name: "Try every language",
      tagline:
        "Find who is stuck in a silent friendship, then simulate teaching each language and keep the cheapest.",
      time: "O(m·L + f·L + n·c)",
      space: "O(m·L)",
      pseudocode: [
        "def minimum_teachings(n, languages, friendships):",
        "    people = [set(langs) for langs in languages]",
        "    candidates = set()",
        "    for u, v in friendships:",
        "        if people[u-1] & people[v-1] is empty:",
        "            candidates.update([u-1, v-1])",
        "    best = len(candidates)",
        "    for lang in 1..n:",
        "        taught = count of candidates who lack lang",
        "        best = min(best, taught)",
        "    return best",
      ],
      code: `def minimum_teachings(n, languages, friendships):
    people = [set(langs) for langs in languages]
    candidates = set()
    for u, v in friendships:
        if not people[u - 1] & people[v - 1]:
            candidates.update([u - 1, v - 1])
    best = len(candidates)
    for lang in range(1, n + 1):
        taught = sum(1 for p in candidates if lang not in people[p])
        best = min(best, taught)
    return best`,
      steps: [
        {
          title: "Turn every list into a set",
          body:
            "Each user's languages go into a set, so “do these two friends share a language?” becomes one intersection test instead of a nested scan.\n\nHere `n = 6` languages, `m = 6` people and 5 friendships. The letters in the complexity chip: `m` people, `f` friendships, `L` languages per person, `c` candidates.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "people (person → languages)",
              entries: [
                { key: "person 1", value: "{1}" },
                { key: "person 2", value: "{2}" },
                { key: "person 3", value: "{1, 3}" },
                { key: "person 4", value: "{1, 2}" },
                { key: "person 5", value: "{1}" },
                { key: "person 6", value: "{3}" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "people", value: "6" },
                { name: "friendships", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Friendship (1, 2): nothing in common",
          body:
            "Person 1 knows `{1}` and person 2 knows `{2}`. The intersection is empty, so these two friends cannot say a word to each other.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "people",
              entries: [
                { key: "person 1", value: "{1}", state: "active" },
                { key: "person 2", value: "{2}", state: "active" },
                { key: "person 3", value: "{1, 3}" },
                { key: "person 4", value: "{1, 2}" },
                { key: "person 5", value: "{1}" },
                { key: "person 6", value: "{3}" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "friendship", value: "(1, 2)" },
                { name: "shared", value: "∅", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Both join the candidate set",
          body:
            "Someone in a broken friendship must eventually learn something, so both endpoints are added: `candidates = {1, 2}`.\n\nWe do not decide who learns what yet - we only collect everyone who might need a lesson.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "people",
              entries: [
                { key: "person 1", value: "{1}", state: "new" },
                { key: "person 2", value: "{2}", state: "new" },
                { key: "person 3", value: "{1, 3}" },
                { key: "person 4", value: "{1, 2}" },
                { key: "person 5", value: "{1}" },
                { key: "person 6", value: "{3}" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "candidates", value: "{1, 2}", state: "new" }],
            },
          ],
        },
        {
          title: "(1, 3) already shares language 1",
          body:
            "`{1} ∩ {1, 3} = {1}` - non-empty, so this friendship is fine and nobody is added. The pair (1, 4) also shares language 1.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "people",
              entries: [
                { key: "person 1", value: "{1}", state: "active" },
                { key: "person 3", value: "{1, 3}", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "friendship", value: "(1, 3)" },
                { name: "shared", value: "{1}", state: "found" },
              ],
            },
          ],
        },
        {
          title: "(2, 3) is broken as well",
          body:
            "`{2} ∩ {1, 3} = ∅`. Person 2 is already a candidate, person 3 is not - so the set is about to grow.\n\nAfter this, (2, 4) shares language 2, and the scan is done.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "people",
              entries: [
                { key: "person 2", value: "{2}", state: "active" },
                { key: "person 3", value: "{1, 3}", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "friendship", value: "(2, 3)" },
                { name: "shared", value: "∅", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Candidates settle at {1, 2, 3}",
          body:
            "Add person 3: `candidates = {1, 2, 3}`. No other friendship is broken, so exactly these three people might need teaching.\n\nNow the outer loop tries each language from 1 to n.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [{ name: "candidates", value: "{1, 2, 3}", state: "new" }],
            },
            {
              kind: "hash",
              label: "broken friendships",
              entries: [
                { key: "(1, 2)", value: "∅", state: "active" },
                { key: "(2, 3)", value: "∅", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Language 1 costs one lesson",
          body:
            "For `lang = 1`, check each candidate: person 1 knows it, person 2 does not (`{2}`), person 3 knows it. So `taught = 1`.\n\n`best` still holds its starting value 3 until the `min` runs next.",
          pseudoLine: 9,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "lang 1 - who lacks it?",
              entries: [
                { key: "person 1", value: "knows {1}", state: "found" },
                { key: "person 2", value: "lacks it - {2}", state: "active" },
                { key: "person 3", value: "knows {1, 3}", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "taught", value: "1", state: "new" },
                { name: "best", value: "3 (starting value)" },
              ],
            },
          ],
        },
        {
          title: "Other languages cost more",
          body:
            "`best = min(3, 1) = 1`. Language 2: persons 1 and 3 lack it → 2. Language 3: persons 1 and 2 lack it → 2. Languages 4-6 are spoken by nobody, so all 3 candidates would need them.\n\nNo later `min` can beat 1.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "cost per language",
              entries: [
                { key: "lang 1", value: "1 person", state: "found" },
                { key: "lang 2", value: "2 people", state: "active" },
                { key: "lang 3", value: "2 people" },
                { key: "lang 4-6", value: "3 people", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return 1",
          body:
            "The cheapest plan is to teach language 1 to person 2. Every friendship then shares a language, and one lesson is clearly minimal because (1, 2) starts with nothing in common.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "teach language 1 to person 2" },
          ],
        },
      ],
    },
    {
      id: "most-popular-language",
      name: "Most popular language",
      tagline:
        "Once you know who is stuck, teach them the language that the most of them already speak.",
      time: "O(m·L + f·L + c·L)",
      space: "O(m·L + n)",
      pseudocode: [
        "def minimum_teachings(n, languages, friendships):",
        "    people = [set(langs) for langs in languages]",
        "    candidates = set()",
        "    for u, v in friendships:",
        "        if no shared language:",
        "            candidates.update([u-1, v-1])",
        "    count = {}                  # language -> how many candidates know it",
        "    for p in candidates:",
        "        for lang in people[p]:",
        "            count[lang] += 1",
        "    best = max(count.values())",
        "    return len(candidates) - best",
      ],
      code: `def minimum_teachings(n, languages, friendships):
    people = [set(langs) for langs in languages]
    candidates = set()
    for u, v in friendships:
        if not people[u - 1] & people[v - 1]:
            candidates.update([u - 1, v - 1])
    count = {}
    for p in candidates:
        for lang in people[p]:
            count[lang] = count.get(lang, 0) + 1
    best = max(count.values(), default=0)
    return len(candidates) - best`,
      steps: [
        {
          title: "Same scan, candidates = {1, 2, 3}",
          body:
            "Repeating the friendship check from the previous approach leaves the people stuck in silent friendships: 1, 2 and 3.\n\nInstead of simulating every language, we will now count how many candidates already know each language.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "candidates",
              entries: [
                { key: "person 1", value: "{1}", state: "new" },
                { key: "person 2", value: "{2}", state: "new" },
                { key: "person 3", value: "{1, 3}", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "broken pairs", value: "(1,2), (2,3)" },
                { name: "candidates", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Person 1 knows {1}",
          body:
            "Walk the candidates and add one count per known language. Person 1 speaks language 1 only, so `count[1] = 1`.\n\nThe count table is the only thing that changes.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count (language → candidates who know it)",
              entries: [{ key: "lang 1", value: "1", state: "new" }],
            },
            { kind: "vars", items: [{ name: "now counting", value: "person 1: {1}" }] },
          ],
        },
        {
          title: "Person 2 knows {2}",
          body:
            "`count[2] = 1`. Language 1 stays at 1 - person 2 does not speak it.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "lang 1", value: "1" },
                { key: "lang 2", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "now counting", value: "person 2: {2}" }] },
          ],
        },
        {
          title: "Person 3 knows {1, 3}",
          body:
            "Two languages at once: `count[1]` becomes 2 and `count[3]` becomes 1.\n\nLanguage 1 now leads with 2 known speakers.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "lang 1", value: "2", state: "found" },
                { key: "lang 2", value: "1" },
                { key: "lang 3", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "now counting", value: "person 3: {1, 3}" }] },
          ],
        },
        {
          title: "Most popular: language 1",
          body:
            "`max(count.values()) = 2`, reached only by language 1. Teaching language 1 leaves just the candidates who do not know it - everyone else needs no lesson.\n\nThis is why counting is enough: for any language the cost is `len(candidates) - count[lang]`, and the largest count gives the smallest cost.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "lang 1", value: "2", state: "active" },
                { key: "lang 2", value: "1", state: "muted" },
                { key: "lang 3", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Teach the remaining one",
          body:
            "`3 - 2 = 1`: person 2 is the only candidate who does not know language 1, so one lesson is enough.\n\nThe counting pass is `O(c·L)` after the `O(f·L)` friendship scan - much less work than simulating every language.",
          pseudoLine: 12,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "people to teach",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "candidates − best count",
            },
            { kind: "answer", label: "return", value: "1", sub: "teach language 1 to person 2" },
          ],
        },
      ],
    },
    {
      id: "bitmask-sets",
      name: "Bitmask language sets",
      tagline:
        "Pack each person's languages into one integer - sharing a language becomes a single AND.",
      time: "O(m·L + f + c·L)",
      space: "O(m + n)",
      pseudocode: [
        "def minimum_teachings(n, languages, friendships):",
        "    masks = []",
        "    for langs in languages:",
        "        mask = 0",
        "        for lang in langs:",
        "            mask |= 1 << (lang - 1)",
        "        masks.append(mask)",
        "    candidates = set()",
        "    for u, v in friendships:",
        "        if masks[u-1] & masks[v-1] == 0:",
        "            candidates.update([u-1, v-1])",
        "    count = {}",
        "    for p in candidates:",
        "        for lang in languages[p]:",
        "            count[lang] += 1",
        "    return len(candidates) - max(count.values())",
      ],
      code: `def minimum_teachings(n, languages, friendships):
    masks = []
    for langs in languages:
        mask = 0
        for lang in langs:
            mask |= 1 << (lang - 1)
        masks.append(mask)
    candidates = set()
    for u, v in friendships:
        if masks[u - 1] & masks[v - 1] == 0:
            candidates.update([u - 1, v - 1])
    count = {}
    for p in candidates:
        for lang in languages[p]:
            count[lang] = count.get(lang, 0) + 1
    return len(candidates) - max(count.values(), default=0)`,
      steps: [
        {
          title: "One integer per language set",
          body:
            "Language `L` lives in bit `L - 1`: language 1 is bit 0, language 2 is bit 1, and so on. A whole set collapses into one integer.\n\nPerson 3 knows `{1, 3}` → bits 0 and 2 → `1 + 4 = 5`.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "mask per person",
              entries: [
                { key: "person 1", value: "1 = {1}" },
                { key: "person 2", value: "2 = {2}" },
                { key: "person 3", value: "5 = {1, 3}", state: "active" },
                { key: "person 4", value: "3 = {1, 2}" },
                { key: "person 5", value: "1 = {1}" },
                { key: "person 6", value: "4 = {3}" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "bit of language L", value: "L − 1" }],
            },
          ],
        },
        {
          title: "(1, 2): 1 & 2 = 0",
          body:
            "AND the two masks. `1 & 2 = 0` means no bit is set in both - no shared language, exactly as the set intersection said.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "masks[0]", value: "1 = 0b000001" },
                { name: "masks[1]", value: "2 = 0b000010" },
              ],
            },
            { kind: "calc", left: "1", op: "&", right: "2", result: "0" },
          ],
        },
        {
          title: "(1, 3): 1 & 5 = 1 → they share language 1",
          body:
            "`1 & 5 = 1`: bit 0 survives. Bit 0 is language 1, so the two friends can talk - a non-zero AND skips the pair.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "masks[0]", value: "1 = 0b000001" },
                { name: "masks[2]", value: "5 = 0b000101" },
              ],
            },
            { kind: "calc", left: "1", op: "&", right: "5", result: "1" },
          ],
        },
        {
          title: "(2, 3): 2 & 5 = 0 → add both",
          body:
            "No shared bits again, so persons 2 and 3 join the candidates - the same set as before, but each friendship test was a single machine-level AND instead of walking two sets.",
          pseudoLine: 11,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2", op: "&", right: "5", result: "0" },
            {
              kind: "vars",
              items: [{ name: "candidates", value: "{1, 2, 3}", state: "new" }],
            },
          ],
        },
        {
          title: "Count languages among candidates",
          body:
            "The counting half does not change: person 1 → `{1}`, person 2 → `{2}`, person 3 → `{1, 3}`, so language 1 gets 2, language 2 gets 1 and language 3 gets 1.",
          pseudoLine: 15,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "lang 1", value: "2", state: "found" },
                { key: "lang 2", value: "1" },
                { key: "lang 3", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pair checks", value: "5 ANDs", state: "new" },
                { name: "set walks", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return 3 − 2 = 1",
          body:
            "Same arithmetic as before: `len(candidates) - max(count) = 3 - 2 = 1`.\n\nThe win is in the pair check: bitmasks make each friendship `O(1)` instead of `O(L)`, so the scan is `O(f)` and the whole solution `O(m·L + f + c·L)`.",
          pseudoLine: 16,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "people to teach",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "candidates − best count",
            },
            { kind: "answer", label: "return", value: "1", sub: "teach language 1 to person 2" },
          ],
        },
      ],
    },
  ],
};
