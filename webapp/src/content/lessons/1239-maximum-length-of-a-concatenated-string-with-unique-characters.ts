import type { Lesson } from "../../lib/types";

export const maximumLengthOfConcatenatedString: Lesson = {
  question: 1239,
  statement:
    "You are given an array of strings `arr`. Concatenate a subsequence of `arr` into a string `s` such that every character in `s` is unique, and return the maximum possible length of `s`.",
  example: {
    input: 'arr = ["un","iq","ue"]',
    output: "4",
    explanation: '"un" + "iq" = "uniq" has 4 unique characters. Adding "ue" would repeat u, so 4 is the best.',
  },
  tags: ["Array", "String", "Backtracking", "Bit Manipulation"],
  approaches: [
    {
      id: "every-subset",
      name: "Every subset",
      tagline: "Copy the definition literally: join every subset and keep the longest duplicate-free result.",
      time: "O(2^n · n · L)",
      space: "O(n · L)",
      pseudocode: [
        "best = 0",
        "for k in 1..n:",
        "    for group in combinations(arr, k):",
        "        joined = ''.join(group)",
        "        if len(set(joined)) == len(joined):",
        "            best = max(best, len(joined))",
        "return best",
      ],
      code: `from itertools import combinations

def max_length(arr):
    best = 0
    for k in range(1, len(arr) + 1):
        for group in combinations(arr, k):
            joined = "".join(group)
            if len(set(joined)) == len(joined):
                best = max(best, len(joined))
    return best`,
      steps: [
        {
          title: "k = 1: try single strings",
          body:
            "The most literal reading of the problem: a concatenation of a subsequence is just some subset of the strings joined together. So enumerate every subset, join it, and keep the ones whose characters are all unique.\n\nStart with subsets of size 1. `best = 0` before anything is checked.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: ["un", "iq", "ue"],
              states: { 0: "active", 1: "muted", 2: "muted" },
              pointers: [{ name: "group", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Join 'un' → 'un'",
          body:
            "The first group is just `'un'`. Join it: `joined = 'un'`. Then `set(joined) = {u, n}` has size 2 and `len(joined) = 2` - equal, so there is no duplicate.\n\n`best = max(0, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: ["un", "iq", "ue"],
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["u", "n"],
            },
            {
              kind: "hash",
              label: "set(joined)",
              entries: [
                { key: "u", value: "✓" },
                { key: "n", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(joined)", value: "2" },
                { name: "len(set)", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Same for 'iq' and 'ue'",
          body:
            "Both remaining single strings also have two distinct characters, so each is a valid concatenation of length 2. `best` stays 2 - the `max` only moves when a longer valid concatenation appears.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: ["un", "iq", "ue"],
              states: { 0: "visited", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "'iq'", value: "2 unique" },
                { name: "'ue'", value: "2 unique" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "k = 2: join 'un' + 'iq'",
          body:
            "Now pairs. `'un' + 'iq'` gives `'uniq'`. Its characters are u, n, i, q - all different: `len(set) = 4 = len('uniq')`.\n\nSo `best` jumps to 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: ["un", "iq", "ue"],
              states: { 0: "active", 1: "active", 2: "muted" },
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["u", "n", "i", "q"],
            },
            {
              kind: "hash",
              label: "set(joined)",
              entries: [
                { key: "u", value: "✓" },
                { key: "n", value: "✓" },
                { key: "i", value: "✓" },
                { key: "q", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(joined)", value: "4" },
                { name: "len(set)", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Join 'un' + 'ue' → duplicate u",
          body:
            "The next pair is `'un' + 'ue' = 'unue'`. The set is `{u, n, e}` - only 3 characters - while the joined string has 4. The extra character is u, seen twice.\n\nThe `if` fails, so `best` is untouched.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: ["un", "iq", "ue"],
              states: { 0: "active", 1: "muted", 2: "active" },
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["u", "n", "u", "e"],
              states: { 0: "compare", 2: "found" },
            },
            {
              kind: "hash",
              label: "set(joined)",
              entries: [
                { key: "u", value: "twice!", state: "found" },
                { key: "n", value: "✓" },
                { key: "e", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(joined)", value: "4" },
                { name: "len(set)", value: "3" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Join 'iq' + 'ue' → 'ique'",
          body:
            "`'iq' + 'ue' = 'ique'` - four distinct characters, so it is valid too. `best = max(4, 4) = 4`, no change.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: ["un", "iq", "ue"],
              states: { 0: "muted", 1: "active", 2: "active" },
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["i", "q", "u", "e"],
            },
            {
              kind: "vars",
              items: [
                { name: "len(joined)", value: "4" },
                { name: "len(set)", value: "4" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "All three → 5 unique out of 6",
          body:
            "`'un' + 'iq' + 'ue' = 'unique'`. The set is `{u, n, i, q, e}` - size 5 - but the string has length 6, because u appears twice.\n\nRejected. Every subset has now been tried.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: ["un", "iq", "ue"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["u", "n", "i", "q", "u", "e"],
              states: { 0: "compare", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(joined)", value: "6" },
                { name: "len(set)", value: "5" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "No subset beats 4: 'uniq' and 'ique' both reach four distinct characters, and every attempt to add more repeats u.\n\nThis approach tries all 2³ = 8 subsets and joins each one, so it is correct but wasteful.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: '"uniq" or "ique"' },
          ],
        },
      ],
    },
    {
      id: "subset-masks",
      name: "Bitmask of every subset",
      tagline: "Turn each string into a 26-bit character mask, then fold every subset and skip overlaps.",
      time: "O(2^n · n)",
      space: "O(n)",
      pseudocode: [
        "to_mask(s): OR a bit for each character",
        "items = [(to_mask(s), len(s)) for s in arr if s has no repeats]",
        "best = 0",
        "for subset in 0..2^n-1:",
        "    total, length = 0, 0",
        "    for j in range(n):",
        "        if bit j set in subset:",
        "            if total & items[j].mask: break",
        "            total |= items[j].mask; length += items[j].len",
        "    else: best = max(best, length)",
        "return best",
      ],
      code: `def to_mask(s):
    mask = 0
    for ch in s:
        mask |= 1 << (ord(ch) - ord('a'))
    return mask

def max_length(arr):
    items = [(to_mask(s), len(s)) for s in arr if len(set(s)) == len(s)]
    best = 0
    for subset in range(1 << len(items)):
        total, length = 0, 0
        for j in range(len(items)):
            if subset >> j & 1:
                if total & items[j][0]:
                    break
                total |= items[j][0]
                length += items[j][1]
        else:
            best = max(best, length)
    return best`,
      steps: [
        {
          title: "Turn each string into a bitmask",
          body:
            "A string is duplicate-free exactly when its 26-bit mask has one bit per character. Bit `ord(ch) - ord('a')` identifies a character, so 'un' is bits 20 (u) and 13 (n).\n\nStrings with an internal repeat are dropped up front - they can never be part of a valid answer.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "letter → bit",
              entries: [
                { key: "u", value: "20" },
                { key: "n", value: "13" },
                { key: "i", value: "8" },
                { key: "q", value: "16" },
                { key: "e", value: "4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask(un)", value: "{n, u}" },
                { name: "mask(iq)", value: "{i, q}" },
                { name: "mask(ue)", value: "{u, e}" },
              ],
            },
          ],
        },
        {
          title: "Subset 0b001: fold 'un'",
          body:
            "Subsets are visited as the numbers 0..7, and bit j of the number says whether string j is included. `0b001` selects only 'un'.\n\nFold it: `total = 0 | {n,u} = {n,u}` and `length = 0 + 2 = 2`. The inner loop finishes without a break, so the `else` runs and `best` becomes 2.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "subset", value: "0b001" },
                { name: "total", value: "{n, u}" },
                { name: "length", value: "2" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Subset 0b010: fold 'iq'",
          body:
            "The next subset selects only 'iq': `total = {i,q}`, `length = 2`. No overlap is possible against `total = 0`, so nothing breaks.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "subset", value: "0b010" },
                { name: "total", value: "{i, q}" },
                { name: "length", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Subset 0b011: test {n,u} & {i,q}",
          body:
            "Now two strings are included. After folding 'un', `total = {n,u}`. Before combining 'iq', test for overlap: `{n,u} & {i,q}`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "subset", value: "0b011" },
                { name: "total so far", value: "{n, u}" },
              ],
            },
            {
              kind: "calc",
              left: "{n,u}",
              op: "&",
              right: "{i,q}",
              result: "{}",
              verdict: "match",
              verdictText: "empty → no shared character",
            },
          ],
        },
        {
          title: "No overlap → combine",
          body:
            "The intersection is empty, so `total |= {i,q}` gives `{n,u,i,q}` and `length` becomes 2 + 2 = 4.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              label: "total | mask",
              left: "{n,u}",
              op: "|",
              right: "{i,q}",
              result: "{n,u,i,q}",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "{n, u, i, q}" },
                { name: "length", value: "4" },
              ],
            },
          ],
        },
        {
          title: "else: best = 4",
          body:
            "The inner loop ended normally, so the `for...else` runs its else branch: `best = max(2, 4) = 4`.\n\nA `break` would have skipped this - that is exactly how invalid subsets are discarded.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "old best", value: "2", state: "muted" },
                { name: "length", value: "4" },
                { name: "best", value: "4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Subset 0b100: fold 'ue'",
          body:
            "Only 'ue' is selected: `total = {u,e}`, `length = 2`. Still below 4.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "subset", value: "0b100" },
                { name: "total", value: "{u, e}" },
                { name: "length", value: "2" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Subset 0b101: test {n,u} & {u,e}",
          body:
            "`0b101` includes 'un' and 'ue'. After 'un', `total = {n,u}`; then test `{n,u} & {u,e}`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "subset", value: "0b101" },
                { name: "total so far", value: "{n, u}" },
              ],
            },
            { kind: "calc", left: "{n,u}", op: "&", right: "{u,e}", result: "{u}" },
          ],
        },
        {
          title: "Non-empty → break, else skipped",
          body:
            "The intersection `{u}` is not empty, so `break` exits the inner loop. Because of the break, the `else` does **not** run - this subset never updates `best`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "intersection", value: "{u}", state: "found" },
                { name: "action", value: "break", state: "muted" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Subset 0b110: 'iq' + 'ue'",
          body:
            "`{i,q} & {u,e} = {}` → combine: `total = {i,q,u,e}`, `length = 4`, and `best = max(4, 4) = 4`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "calc", left: "{i,q}", op: "&", right: "{u,e}", result: "{}", verdict: "match", verdictText: "disjoint → combine" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "{i, q, u, e}" },
                { name: "length", value: "4" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Subset 0b111: third string overlaps",
          body:
            "All three strings: after 'un' + 'iq', `total = {n,u,i,q}`. Test 'ue': `{n,u,i,q} & {u,e} = {u}` - not empty, so `break` and the `else` is skipped again.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "{n,u,i,q}", op: "&", right: "{u,e}", result: "{u}" },
            {
              kind: "vars",
              items: [
                { name: "subset", value: "0b111" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "All 8 subsets were visited and none exceeded length 4. Enumerating every subset costs 2^n · n mask operations - the next approach reuses that work instead of repeating it.",
          pseudoLine: 11,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "best subset masks",
              entries: [
                { key: "0b011", value: "{n,u,i,q} · length 4", state: "found" },
                { key: "0b110", value: "{i,q,u,e} · length 4", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: '"uniq" or "ique"' },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp",
      name: "Bitmask DP",
      tagline: "Keep only the masks you can actually build, and extend each one with every new string - duplicates collapse in a set.",
      time: "O(n · 2^n)",
      space: "O(2^n)",
      pseudocode: [
        "masks = [char mask of each string]",
        "dp = {0}",
        "for mask in masks:",
        "    for cur in list(dp):",
        "        if cur & mask == 0:",
        "            dp.add(cur | mask)",
        "return max popcount in dp",
      ],
      code: `def max_length(arr):
    masks = []
    for s in arr:
        mask = 0
        for ch in s:
            bit = 1 << (ord(ch) - ord('a'))
            if mask & bit:
                mask = 0
                break
            mask |= bit
        masks.append(mask)
    dp = {0}
    for mask in masks:
        if mask == 0:
            continue
        for cur in list(dp):
            if cur & mask == 0:
                dp.add(cur | mask)
    return max(bin(m).count("1") for m in dp)`,
      steps: [
        {
          title: "Masks: {u,n}, {i,q}, {u,e}",
          body:
            "A mask is a set of bits, one per letter. We write `{u, n}` as shorthand for the integer with bits 20 and 13 set: `2^20 + 2^13 = 1056768`.\n\nStrings that repeat a letter internally get mask 0 and are skipped - here every string is clean.",
          pseudoLine: 1,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "letter → bit",
              entries: [
                { key: "u", value: "20" },
                { key: "n", value: "13" },
                { key: "i", value: "8" },
                { key: "q", value: "16" },
                { key: "e", value: "4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask(un)", value: "{n,u}" },
                { name: "mask(iq)", value: "{i,q}" },
                { name: "mask(ue)", value: "{u,e}" },
              ],
            },
          ],
        },
        {
          title: "dp starts as {0}",
          body:
            "`dp` holds every combined mask reachable so far. Before any string the only reachable state is the empty mask 0 - it means 'nothing chosen, length 0'.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [{ key: "0", value: "{} · length 0", state: "active" }],
            },
          ],
        },
        {
          title: "mask 'un': test 0 & {n,u}",
          body:
            "For each mask, every reachable state is a candidate partner. Start with the only state, `cur = 0`. Compute the overlap first: `0 & {n,u} = {}`.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "{}",
              op: "&",
              right: "{n,u}",
              result: "{}",
              verdict: "match",
              verdictText: "empty → disjoint",
            },
            {
              kind: "hash",
              label: "dp",
              entries: [{ key: "0", value: "{} · length 0", state: "active" }],
            },
          ],
        },
        {
          title: "Add {n,u} to dp",
          body:
            "Disjoint, so combine: `{} | {n,u} = {n,u}`. Insert it into dp. `dp` is a set, so the same combined mask is never stored twice - that is the whole improvement over enumerating subsets.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "{}", op: "|", right: "{n,u}", result: "{n,u}" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "{} · length 0", state: "muted" },
                { key: "{n,u}", value: "length 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 'iq': test {n,u} & {i,q}",
          body:
            "Process the next mask against a snapshot of dp: `[0, {n,u}]`. Against 0 the intersection is trivially empty; the interesting test is `{n,u} & {i,q}`.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "{n,u}",
              op: "&",
              right: "{i,q}",
              result: "{}",
              verdict: "match",
              verdictText: "empty → disjoint",
            },
          ],
        },
        {
          title: "Add {i,q} and {n,u,i,q}",
          body:
            "Both states accept: `0 | {i,q} = {i,q}` and `{n,u} | {i,q} = {n,u,i,q}`. The bigger mask has 4 bits set, so the best answer so far is 4.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "{n,u}", op: "|", right: "{i,q}", result: "{n,u,i,q}" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0", value: "{} · length 0", state: "muted" },
                { key: "{n,u}", value: "length 2", state: "muted" },
                { key: "{i,q}", value: "length 2", state: "new" },
                { key: "{n,u,i,q}", value: "length 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mask 'ue': test {n,u} & {u,e}",
          body:
            "The snapshot is now `[0, {n,u}, {i,q}, {n,u,i,q}]`. Test `{n,u} & {u,e}`.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            { kind: "calc", left: "{n,u}", op: "&", right: "{u,e}", result: "{u}" },
            {
              kind: "vars",
              items: [
                { name: "intersection", value: "{u}" },
                { name: "action", value: "skip this state", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Test the other states",
          body:
            "`{i,q} & {u,e} = {}` → accepted, giving `{i,q,u,e}`. And `{n,u,i,q} & {u,e} = {u}` → skipped, the same u conflict as before.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "{i,q}",
              op: "&",
              right: "{u,e}",
              result: "{}",
              verdict: "match",
              verdictText: "disjoint → combine",
            },
            { kind: "calc", left: "{n,u,i,q}", op: "&", right: "{u,e}", result: "{u}" },
          ],
        },
        {
          title: "Add {u,e} and {i,q,u,e}",
          body:
            "From `cur = 0`: `{} | {u,e} = {u,e}`. From `cur = {i,q}`: `{i,q} | {u,e} = {i,q,u,e}` - also 4 bits. `dp` ends with six masks, the largest having 4 bits.",
          pseudoLine: 6,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "dp (final)",
              entries: [
                { key: "0", value: "{} · length 0", state: "muted" },
                { key: "{n,u}", value: "length 2" },
                { key: "{i,q}", value: "length 2" },
                { key: "{n,u,i,q}", value: "length 4", state: "found" },
                { key: "{u,e}", value: "length 2", state: "new" },
                { key: "{i,q,u,e}", value: "length 4", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return max popcount = 4",
          body:
            "Scan the masks in dp and count their bits: the maximum is 4. Each reachable combination is built once and never re-folded from scratch, so the DP does far less work than re-checking all 2^n subsets.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: '"uniq" or "ique" · O(2^n) states',
            },
          ],
        },
      ],
    },
  ],
};
