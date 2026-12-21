import type { Lesson } from "../../lib/types";

export const bullsAndCows: Lesson = {
  question: 299,
  statement:
    "You are playing Bulls and Cows: `secret` is the hidden number and `guess` is your attempt, both strings of digits. A **bull** is a digit that is correct and in the right position; a **cow** is a digit that appears in the secret but in the wrong position. Return the hint in the form `\"xAyB\"`.",
  example: {
    input: 'secret = "1807", guess = "7810"',
    output: '"1A3B"',
    explanation: "8 is a bull at index 1. The digits 7, 1 and 0 are cows - they exist in the secret at other positions.",
  },
  tags: ["Hash Table", "String", "Counting"],
  approaches: [
    {
      id: "leftover-lists",
      name: "Leftover lists",
      tagline: "Count bulls in place, then delete them and match every remaining guess digit against the remaining secret digits.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "bulls = 0",
        "for s, g in zip(secret, guess):",
        "    if s == g: bulls += 1",
        "secret_left, guess_left = non-bull digits of secret and guess",
        "cows = 0",
        "for g in guess_left:",
        "    if g in secret_left:",
        "        cows += 1",
        "        secret_left.remove(g)",
        "return f\"{bulls}A{cows}B\"",
      ],
      code: `def get_hint(secret, guess):
    bulls = 0
    for s, g in zip(secret, guess):
        if s == g:
            bulls += 1
    secret_left = [s for s, g in zip(secret, guess) if s != g]
    guess_left = [g for s, g in zip(secret, guess) if s != g]
    cows = 0
    for g in guess_left:
        if g in secret_left:
            cows += 1
            secret_left.remove(g)
    return f"{bulls}A{cows}B"`,
      steps: [
        {
          title: "Line up the two strings",
          body:
            "Bulls are positions where `secret[i] == guess[i]`. The most literal plan: scan once for bulls, then work on the leftovers.\n\nStart the scan at index 0 with `bulls = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "secret", chars: true, values: ["1", "8", "0", "7"], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "guess", chars: true, values: ["7", "8", "1", "0"], pointers: [{ name: "i", index: 0, tone: "mint" }] },
            { kind: "vars", items: [{ name: "bulls", value: "0" }] },
          ],
        },
        {
          title: "i = 0: 1 vs 7 → no bull",
          body:
            "Compare the two digits at index 0: `'1'` and `'7'` differ, so this position is not a bull. Nothing to increment - continue to the next index.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "secret", chars: true, values: ["1", "8", "0", "7"], states: { 0: "compare" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "guess", chars: true, values: ["7", "8", "1", "0"], states: { 0: "compare" }, pointers: [{ name: "i", index: 0, tone: "mint" }] },
            { kind: "vars", items: [{ name: "secret[0]", value: "1" }, { name: "guess[0]", value: "7" }, { name: "equal?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "i = 1: 8 = 8 → bull, 0 + 1 = 1",
          body:
            "At index 1 both strings hold `'8'` - a bull. Increment the counter: `bulls = 0 + 1 = 1`.\n\nRemember this position: its digits must be removed before counting cows.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "secret", chars: true, values: ["1", "8", "0", "7"], states: { 0: "out", 1: "found" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "guess", chars: true, values: ["7", "8", "1", "0"], states: { 0: "out", 1: "found" }, pointers: [{ name: "i", index: 1, tone: "mint" }] },
            { kind: "calc", label: "bulls", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "8 = 8" },
          ],
        },
        {
          title: "i = 2, 3: 0 vs 1 and 7 vs 0 → no",
          body:
            "The last two positions differ as well: `'0'` vs `'1'` and `'7'` vs `'0'`. The bull scan ends with `bulls = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "secret", chars: true, values: ["1", "8", "0", "7"], states: { 1: "found", 2: "compare", 3: "compare" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "array", label: "guess", chars: true, values: ["7", "8", "1", "0"], states: { 1: "found", 2: "compare", 3: "compare" }, pointers: [{ name: "i", index: 2, tone: "mint" }] },
            { kind: "vars", items: [{ name: "pair 2", value: "0 vs 1" }, { name: "pair 3", value: "7 vs 0" }, { name: "bulls", value: "1" }] },
          ],
        },
        {
          title: "Leftovers drop the bull position",
          body:
            "Keep only the digits that were not bulls: `secret_left = [1, 0, 7]` and `guess_left = [7, 1, 0]`. The shared `8` is gone from both - it was already scored as a bull.\n\nNow every remaining guess digit that can be matched with a remaining secret digit is a cow.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "secret_left", chars: true, values: ["1", "0", "7"], caption: "secret without the bull 8" },
            { kind: "array", label: "guess_left", chars: true, values: ["7", "1", "0"], caption: "guess without the bull 8" },
            { kind: "vars", items: [{ name: "cows", value: "0" }] },
          ],
        },
        {
          title: "Guess 7: found → cows 0 + 1 = 1",
          body:
            "Take the first leftover guess digit, `'7'`. Is it in `secret_left`? Yes - so it is a cow: `cows = 0 + 1 = 1`.\n\nRemove that `7` from `secret_left` (it is used up): the list becomes `[1, 0]`. Using `in` and `remove` on a list is what makes this version quadratic.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "secret_left", chars: true, values: ["1", "0", "7"], states: { 2: "found" }, caption: "7 will be removed" },
            { kind: "array", label: "guess_left", chars: true, values: ["7", "1", "0"], states: { 0: "active" } },
            { kind: "calc", label: "cows", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "7 matched" },
          ],
        },
        {
          title: "Guess 1: found in [1, 0] → cows 2",
          body:
            "Next guess digit `'1'`. `secret_left` is now `[1, 0]` and contains a `1`, so `cows = 1 + 1 = 2`. Remove it - `secret_left` becomes `[0]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "secret_left", chars: true, values: ["1", "0"], states: { 0: "found" }, caption: "1 will be removed" },
            { kind: "array", label: "guess_left", chars: true, values: ["7", "1", "0"], states: { 0: "out", 1: "active" } },
            { kind: "calc", label: "cows", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "1 matched" },
          ],
        },
        {
          title: "Guess 0: found in [0] → cows 3",
          body:
            "Last guess digit `'0'`, and `secret_left = [0]` still has one. `cows = 2 + 1 = 3`, then the list is empty - every leftover digit has been paired.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "secret_left", chars: true, values: ["0"], states: { 0: "found" }, caption: "last match" },
            { kind: "array", label: "guess_left", chars: true, values: ["7", "1", "0"], states: { 0: "out", 1: "out", 2: "active" } },
            { kind: "calc", label: "cows", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "0 matched" },
          ],
        },
        {
          title: "Format: 1A3B",
          body:
            "Splice the two counters into the required format: `f\"{bulls}A{cows}B\"` → `\"1A3B\"`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "vars", items: [{ name: "bulls", value: "1", state: "found" }, { name: "cows", value: "3", state: "found" }] },
            { kind: "answer", label: "return", value: '"1A3B"', sub: "1 bull · 3 cows" },
          ],
        },
      ],
    },
    {
      id: "counter-intersection",
      name: "Counter intersection",
      tagline: "Count how often every digit occurs in each string, intersect the counts, then subtract the bulls.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "from collections import Counter",
        "bulls = count of positions where s == g",
        "common = Counter(secret) & Counter(guess)    # min count per digit",
        "cows = sum(common.values()) - bulls",
        "return f\"{bulls}A{cows}B\"",
      ],
      code: `from collections import Counter

def get_hint(secret, guess):
    bulls = sum(s == g for s, g in zip(secret, guess))
    common = Counter(secret) & Counter(guess)
    cows = sum(common.values()) - bulls
    return f"{bulls}A{cows}B"`,
      steps: [
        {
          title: "Bulls first: zip the strings",
          body:
            "`zip(secret, guess)` walks both strings together, and `sum(s == g …)` counts how often the pair is equal. Only index 1 matches, so `bulls = 1`.\n\nThe digit `8` is now accounted for as a bull.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "secret", chars: true, values: ["1", "8", "0", "7"], states: { 1: "found" } },
            { kind: "array", label: "guess", chars: true, values: ["7", "8", "1", "0"], states: { 1: "found" } },
            { kind: "vars", items: [{ name: "pairs", value: "1≠7 · 8=8 · 0≠1 · 7≠0" }, { name: "bulls", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Counter(secret): each digit once",
          body:
            "A `Counter` is a dictionary of digit → occurrences. The secret `\"1807\"` has four distinct digits, each appearing once.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "Counter(secret)", entries: [{ key: "1", value: "1" }, { key: "8", value: "1" }, { key: "0", value: "1" }, { key: "7", value: "1" }] },
          ],
        },
        {
          title: "Counter(guess)",
          body:
            "Same for the guess `\"7810\"` - again four digits, one occurrence each.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "Counter(guess)", entries: [{ key: "7", value: "1" }, { key: "8", value: "1" }, { key: "1", value: "1" }, { key: "0", value: "1" }] },
          ],
        },
        {
          title: "Intersection keeps the smaller count",
          body:
            "`&` on two Counters keeps, per digit, the **minimum** of the two counts. Every digit here has min(1, 1) = 1, so the total is 4.\n\nThat total counts every digit present in both strings - bulls included.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "common = secret & guess", entries: [{ key: "1", value: "1" }, { key: "8", value: "1" }, { key: "0", value: "1" }, { key: "7", value: "1" }] },
            { kind: "vars", items: [{ name: "sum(common.values())", value: "1 + 1 + 1 + 1 = 4" }] },
          ],
        },
        {
          title: "cows = 4 − 1 = 3",
          body:
            "The intersection counted the matching `8` once, but a bull is not a cow - subtract the bulls: `4 - 1 = 3`.\n\nEach digit is now classified exactly once, in linear time.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "cows", left: "4", op: "−", right: "1", result: "3", verdict: "match", verdictText: "remove the bull 8" },
            { kind: "vars", items: [{ name: "bulls", value: "1" }, { name: "cows", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Format: 1A3B",
          body:
            "The f-string glues the counters together: `\"1A3B\"`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: '"1A3B"', sub: "O(n) time · O(1) space" }],
        },
      ],
    },
    {
      id: "one-pass-balance",
      name: "One pass, balance per digit",
      tagline: "Keep a signed balance for every digit: a positive count means the secret owes a match, a negative one means the guess does.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "bulls = cows = 0",
        "balance = [0] * 10",
        "for s, g in zip(secret, guess):",
        "    if s == g:",
        "        bulls += 1",
        "    else:",
        "        if balance[s] < 0: cows += 1",
        "        if balance[g] > 0: cows += 1",
        "        balance[s] += 1",
        "        balance[g] -= 1",
        "return f\"{bulls}A{cows}B\"",
      ],
      code: `def get_hint(secret, guess):
    bulls = cows = 0
    balance = [0] * 10
    for s, g in zip(secret, guess):
        if s == g:
            bulls += 1
        else:
            if balance[int(s)] < 0:
                cows += 1
            if balance[int(g)] > 0:
                cows += 1
            balance[int(s)] += 1
            balance[int(g)] -= 1
    return f"{bulls}A{cows}B"`,
      steps: [
        {
          title: "Ten counters, one per digit",
          body:
            "Only digits 0-9 exist, so ten counters are enough. A **positive** `balance[d]` means the secret had an unmatched `d`; a **negative** one means the guess had an extra `d`.\n\nWhen a secret digit meets a negative counter (or a guess digit meets a positive one), the two occurrences pair up and become a cow. Start with everything at 0, `bulls = 0`, `cows = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "balance (only touched digits shown)", entries: [{ key: "0", value: "0" }, { key: "1", value: "0" }, { key: "7", value: "0" }, { key: "8", value: "0" }] },
            { kind: "vars", items: [{ name: "bulls", value: "0" }, { name: "cows", value: "0" }] },
          ],
        },
        {
          title: "i = 0: 1 vs 7 → checks fail, then record",
          body:
            "`'1'` and `'7'` differ, so no bull. Before touching the balance, check it: `balance[1] = 0 < 0`? No. `balance[7] = 0 > 0`? No - so `cows` stays 0.\n\nOnly then record the two digits: `balance[1] += 1 → 1` (secret owes a 1) and `balance[7] -= 1 → -1` (guess owes a 7).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "secret", chars: true, values: ["1", "8", "0", "7"], states: { 0: "compare" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "guess", chars: true, values: ["7", "8", "1", "0"], states: { 0: "compare" }, pointers: [{ name: "i", index: 0, tone: "mint" }] },
            { kind: "vars", items: [{ name: "balance[1] < 0?", value: "no" }, { name: "balance[7] > 0?", value: "no" }, { name: "cows", value: "0" }] },
            { kind: "hash", label: "balance (after i = 0)", entries: [{ key: "1", value: "1", state: "new" }, { key: "7", value: "-1", state: "new" }, { key: "0", value: "0" }, { key: "8", value: "0" }] },
          ],
        },
        {
          title: "i = 1: 8 = 8 → bull, 0 + 1 = 1",
          body:
            "Equal digits are handled first: `bulls = 0 + 1 = 1`, and the balance is left untouched - a bull is already in the right position.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "secret", chars: true, values: ["1", "8", "0", "7"], states: { 0: "out", 1: "found" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "guess", chars: true, values: ["7", "8", "1", "0"], states: { 0: "out", 1: "found" }, pointers: [{ name: "i", index: 1, tone: "mint" }] },
            { kind: "calc", label: "bulls", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "8 = 8" },
            { kind: "hash", label: "balance", entries: [{ key: "1", value: "1" }, { key: "7", value: "-1" }] },
          ],
        },
        {
          title: "i = 2: 0 vs 1 → the 1 pays off",
          body:
            "`'0'` vs `'1'`: no bull. Check the balance first: `balance[0] = 0 < 0`? No. `balance[1] = 1 > 0`? **Yes** - the secret had an unmatched 1 and the guess now supplies one - so `cows = 0 + 1 = 1`.\n\nThen update: `balance[0] += 1 → 1`, `balance[1] -= 1 → 0`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "secret", chars: true, values: ["1", "8", "0", "7"], states: { 1: "found", 2: "compare" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "array", label: "guess", chars: true, values: ["7", "8", "1", "0"], states: { 1: "found", 2: "compare" }, pointers: [{ name: "i", index: 2, tone: "mint" }] },
            { kind: "vars", items: [{ name: "balance[0] < 0?", value: "no" }, { name: "balance[1] > 0?", value: "yes", state: "found" }] },
            { kind: "calc", label: "cows", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "1 paired" },
            { kind: "hash", label: "balance (after i = 2)", entries: [{ key: "0", value: "1", state: "new" }, { key: "1", value: "0", state: "active" }, { key: "7", value: "-1" }] },
          ],
        },
        {
          title: "i = 3: 7 vs 0 → two more pairs",
          body:
            "`'7'` vs `'0'`: no bull. Checks: `balance[7] = -1 < 0`? **Yes** - the guess owed a 7 and the secret now supplies one: `cows = 1 + 1 = 2`. `balance[0] = 1 > 0`? **Yes** - the secret owed a 0 and the guess supplies one: `cows = 2 + 1 = 3`.\n\nUpdate: `balance[7] += 1 → 0`, `balance[0] -= 1 → 0`. Every counter is back to zero - all digits paired.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "secret", chars: true, values: ["1", "8", "0", "7"], states: { 1: "found", 3: "compare" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "array", label: "guess", chars: true, values: ["7", "8", "1", "0"], states: { 1: "found", 3: "compare" }, pointers: [{ name: "i", index: 3, tone: "mint" }] },
            { kind: "vars", items: [{ name: "balance[7] < 0?", value: "yes", state: "found" }, { name: "balance[0] > 0?", value: "yes", state: "found" }] },
            { kind: "calc", label: "cows", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "7 paired" },
            { kind: "calc", label: "cows", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "0 paired" },
            { kind: "hash", label: "balance (after i = 3)", entries: [{ key: "0", value: "0", state: "active" }, { key: "1", value: "0" }, { key: "7", value: "0", state: "active" }, { key: "8", value: "0" }] },
          ],
        },
        {
          title: "Format: 1A3B",
          body:
            "One pass, constant extra space: `\"1A3B\"`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "vars", items: [{ name: "bulls", value: "1", state: "found" }, { name: "cows", value: "3", state: "found" }] },
            { kind: "answer", label: "return", value: '"1A3B"', sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
