import type { Lesson } from "../../lib/types";

export const minSwapsToMakeStringBalanced: Lesson = {
  question: 1963,
  statement:
    "You are given a string `s` of even length with exactly n/2 `[` and n/2 `]`. A string is balanced when every `]` closes an earlier unclosed `[`. You may swap the characters at any two indices any number of times - return the minimum number of swaps needed to make `s` balanced.",
  example: {
    input: 's = "][]["',
    output: "1",
    explanation: "Swap index 0 (`]`) with index 3 (`[`) to get `[[]]`, which is balanced.",
  },
  tags: ["String", "Stack", "Greedy"],
  approaches: [
    {
      id: "greedy-repair",
      name: "Greedy repair",
      tagline: "Scan for the first prefix that goes negative, swap that `]` with the last `[`, repeat.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "swaps = 0",
        "while True:",
        "    balance, first_bad = 0, -1",
        "    for i, ch in enumerate(s):",
        '        balance += 1 if ch == "[" else -1',
        "        if balance < 0 and first_bad == -1:",
        "            first_bad = i",
        "    if first_bad == -1:",
        "        return swaps",
        '    j = last index of "["',
        "    s[first_bad], s[j] = s[j], s[first_bad]",
        "    swaps += 1",
      ],
      code: `def min_swaps(s):
    s = list(s)
    swaps = 0
    while True:
        balance, first_bad = 0, -1
        for i, ch in enumerate(s):
            balance += 1 if ch == "[" else -1
            if balance < 0 and first_bad == -1:
                first_bad = i
        if first_bad == -1:
            return swaps
        j = len(s) - 1 - s[::-1].index("[")
        s[first_bad], s[j] = s[j], s[first_bad]
        swaps += 1`,
      steps: [
        {
          title: "Copy s, start counting",
          body:
            "We will swap characters in place, so copy the string into a list, and start `swaps = 0`.\n\nThe test for balance is a running `balance`: `+1` for `[`, `-1` for `]`. It must never go negative.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["]", "[", "]", "["] },
            { kind: "vars", items: [{ name: "swaps", value: "0" }] },
          ],
        },
        {
          title: "Index 0: 0 − 1 = −1",
          body:
            "Walk the characters left to right and update the balance. At index 0 the character is `]`, so `balance = 0 - 1 = -1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["]", "[", "]", "["],
              states: { 0: "active" },
            },
            { kind: "calc", label: "balance", left: "0", op: "−", right: "1", result: "−1" },
          ],
        },
        {
          title: "Negative → first_bad = 0",
          body:
            "The check `balance < 0 and first_bad == -1` fires for the first time: index 0 is the first place where a `]` has no opener to its left.\n\n`first_bad` remembers it - it is exactly the position a swap must repair.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["]", "[", "]", "["],
              states: { 0: "active" },
              indexLabels: ["−1", "?", "?", "?"],
              caption: "balance after index 0",
            },
            { kind: "vars", items: [{ name: "first_bad", value: "0", state: "new" }] },
          ],
        },
        {
          title: "Scan ends: balance is 0",
          body:
            "Indexes 1-3 add `+1, -1, +1`, so the final balance is 0 - the counts match. But `first_bad = 0`, not `-1`, so the check `if first_bad == -1` is false and we do **not** return yet.\n\nThe string is unbalanced somewhere in the middle even though the total is 0.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["]", "[", "]", "["],
              states: { 0: "active" },
              indexLabels: ["−1", "0", "−1", "0"],
              caption: "running balance after each character",
            },
            {
              kind: "vars",
              items: [
                { name: "first_bad", value: "0" },
                { name: "balanced?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Find the last [ → index 3",
          body:
            "Swapping the offending `]` with the **last** `[` fixes as much of the suffix as possible. Scanning from the right, the last `[` sits at index 3.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["]", "[", "]", "["],
              states: { 0: "active", 3: "compare" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "Swap 0 ↔ 3 → [[]]",
          body:
            "Exchange the two characters: `]` goes to the end, `[` comes to the front. The string becomes `[[]]` - every `]` now closes an opener.\n\nOne swap, so `swaps = 1`.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "[", "]", "]"],
              states: { 0: "found", 3: "found" },
              connectors: [{ from: 0, to: 3, label: "swap", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "swaps", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Rescan: never negative → return 1",
          body:
            "Second pass: the balances are `1, 2, 1, 0` - never below 0 - so `first_bad` stays `-1` and the loop returns `swaps = 1`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["[", "[", "]", "]"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              indexLabels: ["1", "2", "1", "0"],
            },
            { kind: "answer", label: "return", value: "1", sub: "one swap was enough" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack matching",
      tagline: "Cancel every `]` with the nearest open `[`; the leftovers tell you the answer.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for ch in s:",
        '    if ch == "[":',
        "        stack.append(ch)",
        "    elif stack:",
        "        stack.pop()",
        "return (len(stack) + 1) // 2",
      ],
      code: `def min_swaps(s):
    stack = []
    for ch in s:
        if ch == "[":
            stack.append(ch)
        elif stack:
            stack.pop()
    return (len(stack) + 1) // 2`,
      steps: [
        {
          title: "Cancel pairs with a stack",
          body:
            "A `[` pushes onto the stack; a `]` cancels the most recent open `[` if one exists.\n\nWhen the scan ends, the stack holds exactly the `[` that never found a partner. Because the counts are equal, that is also the number of unmatched `]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["]", "[", "]", "["] },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "ch = ] with nothing to close",
          body:
            "The stack is empty, so the `elif stack` check is false and nothing is popped: this `]` is unmatched.\n\nIt is exactly the kind of bracket a swap has to repair.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["]", "[", "]", "["],
              states: { 0: "active" },
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "unmatched ]", value: "1", state: "muted" }] },
          ],
        },
        {
          title: "ch = [ → push",
          body: "An opener arrives: push it. The stack now has one bracket waiting to be closed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["]", "[", "]", "["],
              states: { 0: "muted", 1: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "[", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "ch = ] → pop the [",
          body:
            "A closer meets an open bracket: pop. The pair `[]` at indexes 1-2 is cancelled, and the stack is empty again.\n\nBoth matched cells are marked - they no longer matter.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["]", "[", "]", "["],
              states: { 0: "muted", 1: "found", 2: "found" },
              connectors: [{ from: 1, to: 2, label: "match", tone: "mint" }],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "ch = [ → push again",
          body: "The last character is another `[` - push it. One opener is left on the stack at the end of the scan.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["]", "[", "]", "["],
              states: { 0: "muted", 1: "found", 2: "found", 3: "active" },
            },
            { kind: "stack", label: "stack", items: [{ value: "[", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "One leftover → one swap",
          body:
            "`len(stack) = 1`, so `(1 + 1) // 2 = 1`.\n\nWhy round up half? One swap fixes **two** leftovers: the misplaced `]` becomes `[` and a `[` becomes `]`. With an odd count the middle one is fixed by the same swap, hence `(m + 1) // 2`.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Check the longer example",
            text: '"]]][[[" leaves 3 opens on the stack, so (3 + 1) // 2 = 2 swaps - exactly the official answer.',
          },
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "[", state: "found" }], topLabel: "top" },
            { kind: "calc", label: "(unmatched + 1) // 2", left: "2", op: "//", right: "2", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "imbalance-counter",
      name: "Imbalance counter",
      tagline: "Track the running balance and its worst dip - no stack, O(1) space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "balance = 0          # opens minus closes so far",
        "worst = 0            # most negative balance seen",
        "for ch in s:",
        '    balance += 1 if ch == "[" else -1',
        "    worst = min(worst, balance)",
        "return (-worst + 1) // 2",
      ],
      code: `def min_swaps(s):
    balance = 0
    worst = 0
    for ch in s:
        balance += 1 if ch == "[" else -1
        worst = min(worst, balance)
    return (-worst + 1) // 2`,
      steps: [
        {
          title: "Track balance and its worst dip",
          body:
            "The stack only ever needed to know **how deep the imbalance goes**. Instead of storing brackets, keep two numbers: the running `balance` and `worst`, the most negative value it ever reached.\n\nStart both at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["]", "[", "]", "["] },
            {
              kind: "vars",
              items: [
                { name: "balance", value: "0" },
                { name: "worst", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Index 0: ] → 0 − 1 = −1",
          body: "First character is `]`: `balance = 0 - 1 = -1`. One more close than open so far.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["]", "[", "]", "["], states: { 0: "active" } },
            { kind: "calc", label: "balance", left: "0", op: "−", right: "1", result: "−1" },
          ],
        },
        {
          title: "worst = min(0, −1) = −1",
          body:
            "A new low: `min(0, -1) = -1`. `worst` must remember it because it determines how many swaps are needed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "balance", value: "−1" },
                { name: "worst", value: "−1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Index 1: [ → −1 + 1 = 0",
          body: "An opener raises the balance back to 0. `worst` does not change - it only ever records new lows.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["]", "[", "]", "["], states: { 0: "muted", 1: "active" } },
            { kind: "calc", label: "balance", left: "−1", op: "+", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "worst", value: "−1", state: "muted" }] },
          ],
        },
        {
          title: "Index 2: ] → 0 − 1 = −1",
          body:
            "Down again: `0 - 1 = -1`. `min(-1, -1)` is still `-1`, so `worst` stays put - the dip is no deeper than the first one.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["]", "[", "]", "["], states: { 1: "muted", 2: "active" } },
            { kind: "calc", label: "balance", left: "0", op: "−", right: "1", result: "−1" },
            { kind: "vars", items: [{ name: "worst", value: "−1", state: "muted" }] },
          ],
        },
        {
          title: "Index 3: [ → −1 + 1 = 0",
          body: "The final opener returns the balance to 0. The scan is over with `worst = -1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["]", "[", "]", "["], states: { 2: "muted", 3: "active" } },
            { kind: "calc", label: "balance", left: "−1", op: "+", right: "1", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "balance", value: "0" },
                { name: "worst", value: "−1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return ceil(1 / 2) = 1",
          body:
            "`-worst = 1`, and `(1 + 1) // 2 = 1`.\n\nEach swap lifts two levels of deficit, so the answer is `ceil(-worst / 2)` - computed directly, with no stack at all.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Check the longer example",
            text: '"]]][[[" dips to -3, so (-(-3) + 1) // 2 = (3 + 1) // 2 = 2 - the official answer.',
          },
          visual: [
            { kind: "calc", label: "(-worst + 1) // 2", left: "2", op: "//", right: "2", result: "1" },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
