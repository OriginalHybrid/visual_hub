import type { Lesson } from "../../lib/types";

export const mostCommonWord: Lesson = {
  question: 819,
  statement:
    "Given a `paragraph` of words separated by spaces and punctuation and a list `banned` of forbidden words, return the most frequent word that is not banned. Matching is case-insensitive and punctuation is ignored. It is guaranteed that at least one word is not banned and that the answer is unique.",
  example: {
    input:
      'paragraph = "Bob hit a ball, the hit BALL flew far after it was hit.", banned = ["hit"]',
    output: '"ball"',
    explanation:
      '"hit" appears 3 times but is banned; "ball" appears twice (as "ball" and "BALL") and every other word once.',
  },
  tags: ["String", "Hash Table", "Counting"],
  approaches: [
    {
      id: "recount-every-word",
      name: "Brute force: recount every word",
      tagline: "For each word, rescan the whole list to count it. Simple, but the same work is repeated.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "words = lowercase paragraph, strip punctuation, split",
        "banned_set = set(banned)",
        'best, best_count = "", 0',
        "for w in words:",
        "    if w in banned_set: continue",
        "    c = words.count(w)",
        "    if c > best_count:",
        "        best, best_count = w, c",
        "return best",
      ],
      code: `def most_common_word(paragraph, banned):
    words = [chunk.strip("!?',.;") for chunk in paragraph.lower().split()]
    banned_set = set(banned)
    best, best_count = "", 0
    for w in words:
        if w in banned_set:
            continue
        c = words.count(w)
        if c > best_count:
            best, best_count = w, c
    return best`,
      steps: [
        {
          title: "Lowercase and strip punctuation",
          body:
            "The paragraph mixes cases (`Bob`, `BALL`) and glues punctuation onto words (`ball,`, `hit.`). Normalize first: lowercase everything, strip `!?',.;` from each chunk, then split on spaces.\n\nThat leaves 13 tokens - `hit` three times, `ball` twice, every other word once.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bob", "hit", "a", "ball", "the", "hit", "ball", "flew", "far", "after", "it", "was", "hit"],
              caption: "13 normalized tokens",
            },
          ],
        },
        {
          title: "Banned words in a set",
          body:
            "`set(banned)` turns the list into a hash set, so `w in banned_set` is an O(1) lookup instead of a scan.\n\nOnly `hit` is disqualified here - even though it is the most frequent word overall.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "banned_set", entries: [{ key: "hit", value: "banned", state: "active" }] },
          ],
        },
        {
          title: "best starts empty at 0",
          body:
            "`best` stores the champion word and `best_count` its frequency. Starting at `0` means the very first valid word takes the lead.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: '""' },
                { name: "best_count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "w = 'bob': count it",
          body:
            "First token: `bob` at index 0. The brute-force count rescans the whole list: `words.count('bob') = 1`.\n\nOnly the count - the comparison comes in the next step.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bob", "hit", "a", "ball", "the", "hit", "ball", "flew", "far", "after", "it", "was", "hit"],
              states: { 0: "active" },
              pointers: [{ name: "w", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "w", value: '"bob"' },
                { name: "c = words.count(w)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 > 0 → adopt bob",
          body:
            "Compare the freshly computed count with the champion: `1 > 0` is true, so `bob` takes the lead: `best = 'bob'`, `best_count = 1`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: ">", right: "0", result: "True", verdict: "match", verdictText: "1 > 0 → update best" },
            {
              kind: "vars",
              items: [
                { name: "best", value: '"bob"', state: "found" },
                { name: "best_count", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "w = 'hit': banned → skip",
          body:
            "Index 1 is `hit`. The set lookup finds it, so `continue` jumps to the next word - its count is never even computed, although it occurs 3 times.\n\nThis is the whole job of `banned`: the frequent word is disqualified before it can win.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bob", "hit", "a", "ball", "the", "hit", "ball", "flew", "far", "after", "it", "was", "hit"],
              states: { 1: "active", 5: "muted", 12: "muted" },
              pointers: [{ name: "w", index: 1 }],
            },
            { kind: "hash", label: "banned_set", entries: [{ key: "hit", value: "found → skip", state: "found" }] },
          ],
        },
        {
          title: "w = 'a': 1 > 1 is false",
          body:
            "Next valid word `a` counts 1. Compare: `1 > 1` is false - a tie never replaces the champion, so `best` stays `bob`.\n\nEvery other word with count 1 will fail in exactly the same way.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bob", "hit", "a", "ball", "the", "hit", "ball", "flew", "far", "after", "it", "was", "hit"],
              states: { 2: "active" },
              pointers: [{ name: "w", index: 2 }],
            },
            { kind: "calc", left: "1", op: ">", right: "1", result: "False", verdictText: "tie → keep bob" },
            {
              kind: "vars",
              items: [
                { name: "best", value: '"bob"' },
                { name: "best_count", value: "1" },
              ],
            },
          ],
        },
        {
          title: "w = 'ball': count = 2",
          body:
            "`ball` appears at index 3 and again at index 6 (as `BALL`, already lowercased). Counting rescans everything: `words.count('ball') = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bob", "hit", "a", "ball", "the", "hit", "ball", "flew", "far", "after", "it", "was", "hit"],
              states: { 3: "active", 6: "compare" },
              pointers: [{ name: "w", index: 3 }],
              connectors: [{ from: 3, to: 6, label: "same word", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "c = words.count(w)", value: "2" }] },
          ],
        },
        {
          title: "2 > 1 → ball takes the lead",
          body: "`2 > 1` is true, so the champion changes: `best = 'ball'`, `best_count = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "2 > 1 → update best" },
            {
              kind: "vars",
              items: [
                { name: "best", value: '"ball"', state: "found" },
                { name: "best_count", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The second 'ball' recounts to 2",
          body:
            "At index 6 the same word is processed again and `words.count('ball')` returns 2 once more. `2 > 2` is false, so nothing changes - but the recount was wasted work.\n\nEvery token triggers a full scan: that is why this approach is O(n²).",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bob", "hit", "a", "ball", "the", "hit", "ball", "flew", "far", "after", "it", "was", "hit"],
              states: { 3: "muted", 6: "active" },
              pointers: [{ name: "w", index: 6 }],
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False", verdictText: "tie → keep ball" },
          ],
        },
        {
          title: "No word beats 2 → return ball",
          body:
            "The remaining tokens (`the`, `flew`, `far`, `after`, `it`, `was`) all count 1, and the leftover `hit`s are banned. Nothing exceeds `best_count = 2`.\n\nReturn `best = 'ball'`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bob", "hit", "a", "ball", "the", "hit", "ball", "flew", "far", "after", "it", "was", "hit"],
              states: { 3: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: '"ball"', sub: "most frequent non-banned word" },
          ],
        },
      ],
    },
    {
      id: "counter-banned-set",
      name: "Counter + banned set",
      tagline: "Count every word once with a Counter, then walk the counts and keep the largest non-banned one.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "banned_set = set(banned)",
        "counts = Counter(normalized words)",
        'best, best_count = "", 0',
        "for word, c in counts.items():",
        "    if word in banned_set: continue",
        "    if c > best_count:",
        "        best, best_count = word, c",
        "return best",
      ],
      code: `from collections import Counter

def most_common_word(paragraph, banned):
    banned_set = set(banned)
    counts = Counter(word.strip("!?',.")
                     for word in paragraph.lower().split())
    best, best_count = "", 0
    for word, c in counts.items():
        if word in banned_set:
            continue
        if c > best_count:
            best, best_count = word, c
    return best`,
      steps: [
        {
          title: "Counter counts in one pass",
          body:
            "`Counter` is a dictionary that tallies as it reads: each normalized token increments its entry. One pass over 13 tokens builds the whole table.\n\n`hit` reaches 3 - but the map itself does not know about `banned`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "bob", value: "1" },
                { key: "hit", value: "3", state: "active" },
                { key: "a", value: "1" },
                { key: "ball", value: "2" },
                { key: "the", value: "1" },
                { key: "flew", value: "1" },
                { key: "far", value: "1" },
                { key: "after", value: "1" },
                { key: "it", value: "1" },
                { key: "was", value: "1" },
              ],
            },
          ],
        },
        {
          title: "best starts empty at 0",
          body: "Same initialization as before: the first allowed word will automatically beat `0`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: '""' },
                { name: "best_count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "bob: 1 > 0 → best = bob",
          body:
            "Iterate the map. First entry `bob: 1`. Its count is compared with the champion: `1 > 0` is true, so `bob` is adopted.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "bob", value: "1", state: "found" },
                { key: "hit", value: "3" },
                { key: "a", value: "1" },
                { key: "ball", value: "2" },
                { key: "the", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True", verdict: "match", verdictText: "update best" },
          ],
        },
        {
          title: "hit: 3 but banned → skip",
          body:
            "`hit` has the largest count in the table - 3 - yet the banned lookup finds it and `continue` fires before the comparison.\n\nThe count is never allowed to compete; without this check `hit` would win.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "bob", value: "1" },
                { key: "hit", value: "3 → banned", state: "found" },
                { key: "a", value: "1" },
                { key: "ball", value: "2" },
              ],
            },
            { kind: "hash", label: "banned_set", entries: [{ key: "hit", value: "present", state: "found" }] },
          ],
        },
        {
          title: "ball: 2 > 1 → new champion",
          body:
            "`ball: 2`. Compare with the champion: `2 > 1` is true, so `best = 'ball'`, `best_count = 2`.\n\nEvery later entry has count 1 and can no longer win.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "bob", value: "1" },
                { key: "ball", value: "2", state: "found" },
                { key: "the", value: "1" },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "update best" },
            {
              kind: "vars",
              items: [
                { name: "best", value: '"ball"', state: "found" },
                { name: "best_count", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The rest: 1 > 2 is false",
          body:
            "`the`, `flew`, `far`, `after`, `it`, `was` - each comparison `1 > 2` fails, so none of them changes anything. The map is exhausted and the loop ends.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "counts (remaining)",
              entries: [
                { key: "the", value: "1", state: "muted" },
                { key: "flew", value: "1", state: "muted" },
                { key: "far", value: "1", state: "muted" },
                { key: "after", value: "1", state: "muted" },
                { key: "it", value: "1", state: "muted" },
                { key: "was", value: "1", state: "muted" },
              ],
            },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False", verdictText: "never beats ball" },
          ],
        },
        {
          title: "Return ball",
          body:
            "After one counting pass and one walk over the distinct words, `best` is `ball`.\n\nEach token is processed a constant number of times - O(n) time.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: '"ball"', sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "regex-max",
      name: "Regex + Counter, max()",
      tagline: "Let the regex do the cleaning, then let max() pick the winner after the banned words are popped.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'tokens = re.findall(r"[a-z]+", paragraph.lower())',
        "counts = Counter(tokens)",
        "for w in banned:",
        "    counts.pop(w, None)",
        "return max(counts, key=counts.get)",
      ],
      code: `import re
from collections import Counter

def most_common_word(paragraph, banned):
    tokens = re.findall(r"[a-z]+", paragraph.lower())
    counts = Counter(tokens)
    for w in banned:
        counts.pop(w, None)
    return max(counts, key=counts.get)`,
      steps: [
        {
          title: "Lowercase still leaves punctuation",
          body:
            "After `paragraph.lower()` the chunks are clean of capitals, but punctuation is still glued on: `ball,` and `hit.` are not the words `ball` and `hit`.\n\nInstead of stripping each chunk by hand, let a pattern do it.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "paragraph.lower().split()",
              values: ["bob", "hit", "a", "ball,", "the", "hit", "ball", "flew", "far", "after", "it", "was", "hit."],
              states: { 3: "compare", 12: "compare" },
              caption: "two tokens carry punctuation",
            },
          ],
        },
        {
          title: "re.findall keeps letter runs",
          body:
            "`[a-z]+` matches maximal runs of lowercase letters, so commas and periods are simply never matched - no manual strip needed.\n\n13 clean tokens, same as the normalized list from approach 1.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["bob", "hit", "a", "ball", "the", "hit", "ball", "flew", "far", "after", "it", "was", "hit"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "visited" },
            },
          ],
        },
        {
          title: "Counter counts the tokens",
          body:
            "Same counting as approach 2. Note the two numbers that matter: `ball: 2` and `hit: 3`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "bob", value: "1" },
                { key: "hit", value: "3" },
                { key: "a", value: "1" },
                { key: "ball", value: "2" },
                { key: "the", value: "1" },
                { key: "flew", value: "1" },
                { key: "far", value: "1" },
                { key: "after", value: "1" },
                { key: "it", value: "1" },
                { key: "was", value: "1" },
              ],
            },
          ],
        },
        {
          title: "hit is banned → it must go",
          body:
            "`hit` is the biggest entry, but `max` would happily return it. So the loop removes every banned key first.\n\nRemoval happens before the maximum is taken - order matters.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "counts", entries: [{ key: "hit", value: "3 → banned", state: "found" }] },
            { kind: "vars", items: [{ name: "banned", value: '["hit"]' }] },
          ],
        },
        {
          title: "Pop it: counts has no hit",
          body:
            "`counts.pop('hit', None)` deletes the entry. The `None` default makes it safe if a banned word never appeared at all.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts after pop",
              entries: [
                { key: "bob", value: "1" },
                { key: "a", value: "1" },
                { key: "ball", value: "2", state: "active" },
                { key: "the", value: "1" },
                { key: "flew", value: "1" },
                { key: "far", value: "1" },
                { key: "after", value: "1" },
                { key: "it", value: "1" },
                { key: "was", value: "1" },
              ],
            },
          ],
        },
        {
          title: "max compares the remaining counts",
          body:
            "`max(counts, key=counts.get)` asks for each key its count and keeps the largest: `ball: 2` beats every `1`.\n\nOn a tie, `max` keeps the first key it met - here there is no tie among the values that remain.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "bob", value: "1" },
                { key: "ball", value: "2", state: "found" },
                { key: "the", value: "1" },
                { key: "flew", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "max value", value: "2" }, { name: "winner", value: '"ball"', state: "found" }] },
          ],
        },
        {
          title: "Return ball",
          body: "One regex pass, one counting pass, one pop, one max - the whole job in four lines.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: '"ball"', sub: "max(counts, key=counts.get)" }],
        },
      ],
    },
  ],
};
