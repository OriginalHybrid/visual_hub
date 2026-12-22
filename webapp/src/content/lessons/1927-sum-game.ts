import type { Lesson } from "../../lib/types";

export const sumGame: Lesson = {
  question: 1927,
  statement:
    "Alice and Bob play on a string `num` of even length made of digits and `?`. They take turns replacing one `?` with a digit 0-9, Alice moving first. Alice wins if the sum of the digits in the first half ends up different from the sum in the second half; Bob wins if the two sums are equal. Return `true` if Alice wins with optimal play.",
  example: {
    input: 'num = "5023"',
    output: "false",
    explanation:
      'The halves are "50" and "23", both summing to 5. There is no "?", so the sums can never change - Bob wins.',
  },
  tags: ["Math", "String", "Game Theory", "Counting"],
  approaches: [
    {
      id: "minimax",
      name: "Minimax search",
      tagline: "Try every digit for every '?' and let each player pick the best outcome.",
      time: "O(10^q · n)",
      space: "O(q)",
      pseudocode: [
        "def alice_wins(s, alice):",
        '    if "?" not in s:',
        "        return left_sum(s) != right_sum(s)",
        '    i = index of the first "?"',
        "    outcomes = [alice_wins(s with s[i] = d, not alice)",
        "                for d in 0..9]",
        "    return any(outcomes) if alice else all(outcomes)",
      ],
      code: `def sum_game(num):
    half = len(num) // 2

    def alice_wins(s, alice):
        if "?" not in s:
            return sum(map(int, s[:half])) != sum(map(int, s[half:]))
        i = s.index("?")
        outcomes = [alice_wins(s[:i] + str(d) + s[i + 1:], not alice)
                    for d in range(10)]
        return any(outcomes) if alice else all(outcomes)

    return alice_wins(num, True)`,
      steps: [
        {
          title: "Call the solver on 25??",
          body:
            '`num = "25??"` is an official example that actually branches: two `?` marks mean ten choices each. `half = 2` splits the string into `25` and `??`.\n\n`alice_wins` starts with Alice to move.',
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["2", "5", "?", "?"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              caption: "left half = 25 · right half = ??",
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "2" },
                { name: "turn", value: "Alice" },
              ],
            },
          ],
        },
        {
          title: "Find the first ? at index 2",
          body:
            'The leaf check `"?" not in s` fails - there are still two `?` - so the game is not over. The first one sits at index 2.\n\nEvery digit from 0 to 9 will be tried there, one recursive call each.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["2", "5", "?", "?"],
              chars: true,
              states: { 2: "active" },
              caption: "i = 2 is the first ?",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "digits to try", value: "0 … 9" },
              ],
            },
          ],
        },
        {
          title: "Alice tries digit 0",
          body:
            'The list comprehension fills index 2 with `0` and hands the turn to Bob: `s = "250?"`.\n\nAt the top level `any(outcomes)` means Alice only needs one of these ten branches to win.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["2", "5", "0", "?"],
              chars: true,
              states: { 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "0" },
                { name: "turn", value: "Bob" },
                { name: "depth", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Bob answers 7 → halves equal",
          body:
            "With one `?` left at index 3, Bob chooses the digit. The left half is `2 + 5 = 7`, so he writes `7`: the right half becomes `0 + 7 = 7`.\n\nAt a leaf the function returns `left_sum != right_sum` - here `False`. Bob has a reply that loses Alice this branch, so `all(outcomes)` is `False` for `d = 0`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["2", "5", "0", "7"],
              chars: true,
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              label: "left sum − right sum",
              left: "2 + 5",
              op: "−",
              right: "0 + 7",
              result: "0",
              verdict: "match",
              verdictText: "halves equal → Bob wins this branch",
            },
          ],
        },
        {
          title: "Alice tries 9 instead",
          body:
            'Backtrack and try `d = 9` at index 2: `s = "259?"`, Bob to move again.\n\nNow the right half already contains a 9.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["2", "5", "9", "?"],
              chars: true,
              states: { 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "9" },
                { name: "turn", value: "Bob" },
                { name: "depth", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Bob cannot catch up: 9 > 7",
          body:
            "Whatever Bob writes, the right half is at least `9 + 0 = 9` while the left half is 7: the difference `2 + 5 - (9 + 0) = -2` is not zero.\n\nEvery one of Bob's ten replies returns `True` for Alice, so `all(outcomes)` is `True` in this branch.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["2", "5", "9", "0"],
              chars: true,
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              label: "left sum − right sum",
              left: "2 + 5",
              op: "−",
              right: "9 + 0",
              result: "−2",
              verdict: "too-small",
              verdictText: "≠ 0 → Alice wins this branch",
            },
          ],
        },
        {
          title: "One winning branch → true",
          body:
            "`any(outcomes)` over Alice's ten digits finds the winning `d = 9` branch, so the answer is `True`.\n\nThis is exponential in the number of `?` marks - correct, but hopeless for strings of length 10^5.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d = 0 branch", value: "False", state: "muted" },
                { name: "d = 9 branch", value: "True", state: "found" },
                { name: "any(...)", value: "True", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "Alice needs just one winning digit",
            },
          ],
        },
      ],
    },
    {
      id: "pair-cancellation",
      name: "Pair the '?' marks",
      tagline: "Bob can answer each '?' in the other half with the same digit - leftover pairs in one half are worth exactly 9 each.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "half = len(num) // 2",
        "left, right = num[:half], num[half:]",
        'ql, qr = left.count("?"), right.count("?")',
        "if (ql + qr) is odd: return True",
        "diff = digit_sum(left) - digit_sum(right)",
        'pairs = (qr - ql) // 2    # leftover "?" pairs in one half',
        "return diff != pairs * 9",
      ],
      code: `def sum_game(num):
    half = len(num) // 2
    left, right = num[:half], num[half:]
    ql, qr = left.count("?"), right.count("?")
    if (ql + qr) % 2 == 1:
        return True
    diff = sum(int(c) for c in left if c != "?") \\
         - sum(int(c) for c in right if c != "?")
    return diff != (qr - ql) // 2 * 9`,
      steps: [
        {
          title: "Split 25?? into halves",
          body:
            '`half = 2`, so `left = "25"` and `right = "??"`. From here on the two halves are treated as independent scoreboards.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["2", "5", "?", "?"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              caption: "left = 25 · right = ??",
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "2" },
                { name: "left", value: "25" },
                { name: "right", value: "??" },
              ],
            },
          ],
        },
        {
          title: "Count the ?: ql = 0, qr = 2",
          body:
            "The left half has no `?`, the right half has two. Their total is what decides who writes the last digit.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["2", "5", "?", "?"],
              chars: true,
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "ql", value: "0" },
                { name: "qr", value: "2" },
              ],
            },
          ],
        },
        {
          title: "0 + 2 = 2, even → no free win",
          body:
            "If the total number of `?` were odd, Alice would write the last digit and could always break the tie - an immediate win. Here `0 + 2 = 2` is even, so the parity check falls through and the sums matter.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "ql",
              op: "+",
              right: "qr",
              result: "2",
              verdictText: "even → Alice does not get the last move",
            },
            {
              kind: "vars",
              items: [{ name: "(ql + qr) % 2", value: "0", state: "muted" }],
            },
          ],
        },
        {
          title: "Digit difference: 7 − 0",
          body:
            'Add the known digits of each half: `2 + 5 = 7` on the left, `0` on the right, so `diff = 7`. It measures how far the halves already are from a tie.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["2", "5", "?", "?"],
              chars: true,
              states: { 0: "active", 1: "active" },
            },
            {
              kind: "calc",
              label: "diff",
              left: "7",
              op: "−",
              right: "0",
              result: "7",
            },
          ],
        },
        {
          title: "One leftover ? pair is worth 9",
          body:
            "Bob pairs `?` marks: one from each half cancels (he copies Alice's digit into the other half), and two inside the same half let him answer `d` with `9 - d`, so the pair sums to exactly 9.\n\nThere is `(2 - 0) / 2 = 1` leftover pair, worth `1 × 9 = 9` to the right half.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "pairs × 9",
              left: "1",
              op: "×",
              right: "9",
              result: "9",
            },
            {
              kind: "vars",
              items: [
                { name: "pairs", value: "(2 − 0) / 2 = 1" },
                { name: "forced shift", value: "9" },
              ],
            },
          ],
        },
        {
          title: "7 ≠ 9 → Alice wins",
          body:
            "Bob can steer the final difference to `7 - 9 = -2` at best - he cannot make it 0. So Alice wins: `true`.\n\nFor the canonical `5023`: `ql = qr = 0` and `diff = 0 = 0 × 9`, so Bob wins → `false`.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "The whole game in one comparison",
            text: "Alice wins exactly when the ? count is odd, or the digit gap is not 9 per leftover ? pair. Bob mirrors every ? he can; each unpaired pair is his to control.",
          },
          visual: [
            {
              kind: "calc",
              left: "7",
              op: "−",
              right: "9",
              result: "−2",
              verdict: "too-small",
              verdictText: "≠ 0 → Bob cannot tie the sums",
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "Alice wins on 25??",
            },
          ],
        },
      ],
    },
    {
      id: "signed-one-pass",
      name: "Signed one-pass count",
      tagline: "Walk once: '?' moves a counter by ±1, digits move a total by ±digit. One comparison decides the game.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "half = len(num) // 2",
        "cnt = total = 0",
        "for i, ch in enumerate(num):",
        "    sign = -1 if i < half else 1",
        '    if ch == "?":',
        "        cnt += sign",
        "    else:",
        "        total += sign * int(ch)",
        "if cnt % 2: return True",
        "return total != cnt // 2 * 9",
      ],
      code: `def sum_game(num):
    half = len(num) // 2
    cnt = total = 0
    for i, ch in enumerate(num):
        sign = -1 if i < half else 1
        if ch == "?":
            cnt += sign
        else:
            total += sign * int(ch)
    if cnt % 2:
        return True
    return total != cnt // 2 * 9`,
      steps: [
        {
          title: "Start from the canonical 5023",
          body:
            "`half = 2` splits `5023` into `50` and `23`. `cnt` will track `?` marks (right half positive, left half negative) and `total` tracks digits the same way.\n\nBoth start at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "0", "2", "3"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
              caption: "left half = 50 · right half = 23",
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "2" },
                { name: "cnt", value: "0" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 5 is left → sign = −1",
          body:
            "Digits in the left half are subtracted, digits in the right half are added - that is exactly `sign`. At index 0, `i < half`, so `sign = -1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "0", "2", "3"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "5" },
                { name: "sign", value: "−1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "total = 0 + (−1)·5 = −5",
          body:
            "The character is a digit, so it goes into `total`: `sign * int(ch) = -5` is added to the running total.\n\nThe left half now “counts negative”.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "total += sign × digit",
              left: "−1 × 5",
              op: "+",
              right: "0",
              result: "−5",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "−5", state: "found" }],
            },
          ],
        },
        {
          title: "i = 1: 0 is left too",
          body:
            "Same sign, so `-1 * 0 = 0` is added: the total does not move. Nothing else about the state changes.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "0", "2", "3"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "total += sign × digit",
              left: "−1 × 0",
              op: "+",
              right: "−5",
              result: "−5",
            },
          ],
        },
        {
          title: "i = 2 crosses the midpoint → sign = +1",
          body:
            "Now `i = 2` is no longer `< half`, so the sign flips to `+1`. From this index on, digits push the total up.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "0", "2", "3"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "2" },
                { name: "sign", value: "+1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "total = −5 + 2 = −3",
          body:
            "Add the signed digit: `+1 * 2 = 2`, and `-5 + 2 = -3`. The gap between the halves shrinks.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "total += sign × digit",
              left: "1 × 2",
              op: "+",
              right: "−5",
              result: "−3",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "−3", state: "found" }],
            },
          ],
        },
        {
          title: "i = 3: total = −3 + 3 = 0",
          body:
            "The last digit is added the same way: `+1 * 3 = 3`, so `total` ends at 0 - the two halves currently sum to the same value.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num",
              values: ["5", "0", "2", "3"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "total += sign × digit",
              left: "1 × 3",
              op: "+",
              right: "−3",
              result: "0",
            },
          ],
        },
        {
          title: "cnt = 0 is even → skip the early win",
          body:
            "No `?` was seen, so `cnt = 0`. `cnt % 2` is 0: Alice does not get the last move, and the answer rests entirely on the final comparison.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "cnt", value: "0" },
                { name: "cnt % 2", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "0 == 0 → Bob wins",
          body:
            "`cnt // 2 * 9 = 0`, and `total = 0`, so `total != 0` is `False`.\n\nOn `25??` the same counters give `cnt = 2` and `total = -7`: `-7 != 9`, so Alice would win → `true`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "−",
              right: "0",
              result: "0",
              verdict: "match",
              verdictText: "equal → Bob achieves his goal",
            },
            {
              kind: "answer",
              label: "return",
              value: "false",
              sub: "Bob wins on 5023",
            },
          ],
        },
      ],
    },
  ],
};
