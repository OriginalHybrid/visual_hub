import type { Lesson } from "../../lib/types";

export const happyNumber: Lesson = {
  question: 202,
  statement:
    "Write an algorithm to determine whether a number `n` is happy. Starting from `n`, repeatedly replace the number with the sum of the squares of its digits. If the process reaches 1, the number is happy; if it loops forever in a cycle that never contains 1, it is not.",
  example: {
    input: "n = 19",
    output: "true",
    explanation: "1² + 9² = 82 → 8² + 2² = 68 → 6² + 8² = 100 → 1² + 0² + 0² = 1.",
  },
  tags: ["Math", "Hash Table", "Two Pointers"],
  approaches: [
    {
      id: "seen-list",
      name: "Follow the chain with a list",
      tagline: "Store every value you visit, stop at 1 or at a repeat - and scan the list each time.",
      time: "O(k²) worst case",
      space: "O(k)",
      pseudocode: [
        "seen = []",
        "while n != 1 and n not in seen:",
        "    seen.append(n)",
        "    n = sum(int(d) ** 2 for d in str(n))",
        "return n == 1",
      ],
      code: `def is_happy(n):
    seen = []
    while n != 1 and n not in seen:
        seen.append(n)
        n = sum(int(d) ** 2 for d in str(n))
    return n == 1`,
      steps: [
        {
          title: "Start with n = 19",
          body:
            "The loop repeats while `n` is not 1 **and** `n` has never been seen. That second half is what detects a cycle.\n\nFor 19: it is not 1, and the visited list is empty, so both checks pass and we enter the loop.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "19" }] },
            { kind: "hash", label: "seen", entries: [], emptyHint: "19 not in []" },
            { kind: "calc", left: "19", op: "≠", right: "1", result: "True" },
          ],
        },
        {
          title: "19 → 82",
          body:
            "Append 19 to `seen` so a later return to it would be caught, then replace `n` with the sum of its squared digits: `1² + 9² = 1 + 81 = 82`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of 19", values: [1, 9], states: { 0: "active", 1: "active" }, caption: "square each digit" },
            { kind: "calc", left: "1² + 9²", op: "=", right: "1 + 81", result: "82" },
            { kind: "hash", label: "seen", entries: [{ key: "19", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "82 is new → loop again",
          body:
            "82 is not 1. Is it in `seen`? The list holds one value, so `82 not in [19]` does **one** comparison and finds nothing.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "19", value: "✓" }] },
            { kind: "calc", left: "82", op: "≠", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "n", value: "82" }, { name: "comparisons", value: "1" }] },
          ],
        },
        {
          title: "82 → 68",
          body:
            "Store 82, then square its digits: `8² + 2² = 64 + 4 = 68`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of 82", values: [8, 2], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "8² + 2²", op: "=", right: "64 + 4", result: "68" },
            { kind: "hash", label: "seen", entries: [{ key: "19", value: "✓" }, { key: "82", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "68 is new - 2 comparisons",
          body:
            "68 is not 1, and `68 not in [19, 82]` now walks two values before giving up.\n\nThe chain is fine, but every membership check costs more than the one before it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "19", value: "✓" }, { key: "82", value: "✓" }] },
            { kind: "calc", left: "68", op: "≠", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "n", value: "68" }, { name: "comparisons", value: "2" }] },
          ],
        },
        {
          title: "68 → 100",
          body:
            "Store 68, then `6² + 8² = 36 + 64 = 100`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of 68", values: [6, 8], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "6² + 8²", op: "=", right: "36 + 64", result: "100" },
            { kind: "hash", label: "seen", entries: [{ key: "19", value: "✓" }, { key: "82", value: "✓" }, { key: "68", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "100 is new - 3 comparisons",
          body:
            "100 is not 1, and the scan compares it with 19, 82 and 68: three comparisons, no match.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "19", value: "✓" }, { key: "82", value: "✓" }, { key: "68", value: "✓" }] },
            { kind: "calc", left: "100", op: "≠", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "n", value: "100" }, { name: "comparisons", value: "3" }] },
          ],
        },
        {
          title: "100 → 1",
          body:
            "Store 100, then `1² + 0² + 0² = 1 + 0 + 0 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of 100", values: [1, 0, 0], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "calc", left: "1² + 0² + 0²", op: "=", right: "1 + 0 + 0", result: "1" },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "19", value: "✓" },
                { key: "82", value: "✓" },
                { key: "68", value: "✓" },
                { key: "100", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "n = 1 → return True",
          body:
            "The loop condition fails on its first half now (`n == 1`), so the membership check is not even reached. `return n == 1` gives True.\n\nIf the chain had entered a cycle instead - starting from 2 it becomes 4 → 16 → 37 → ... → 4 - the `n not in seen` check would fire and the function would return False.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "seen (final)",
              entries: [
                { key: "19", value: "✓" },
                { key: "82", value: "✓" },
                { key: "68", value: "✓" },
                { key: "100", value: "✓" },
              ],
            },
            { kind: "answer", label: "return", value: "True", sub: "19 is happy" },
          ],
        },
      ],
    },
    {
      id: "seen-set",
      name: "Remember values in a set",
      tagline: "The same walk, but membership becomes one hash probe instead of a scan.",
      time: "O(k)",
      space: "O(k)",
      pseudocode: [
        "seen = set()",
        "while n != 1 and n not in seen:",
        "    seen.add(n)",
        "    n = sum(int(d) ** 2 for d in str(n))",
        "return n == 1",
      ],
      code: `def is_happy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))
    return n == 1`,
      steps: [
        {
          title: "Same loop, a set instead of a list",
          body:
            "The algorithm does not change - only the container does. `seen` is now a set, so `n not in seen` is a hash probe instead of a walk down a list.\n\nWith `n = 19` nothing is stored yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "19" }] },
            { kind: "hash", label: "seen (set)", entries: [], emptyHint: "empty - one probe answers instantly" },
            { kind: "calc", left: "19", op: "≠", right: "1", result: "True" },
          ],
        },
        {
          title: "19 → 82",
          body:
            "Add 19 to the set, then square its digits: `1² + 9² = 1 + 81 = 82`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of 19", values: [1, 9], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "1² + 9²", op: "=", right: "1 + 81", result: "82" },
            { kind: "hash", label: "seen (set)", entries: [{ key: "19", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "82: one probe → miss",
          body:
            "82 is not 1, and the set answers `82 not in {19}` with a single hash probe - no scanning, no matter how many values are stored.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "seen (set)", entries: [{ key: "19", value: "✓" }] },
            { kind: "calc", left: "82", op: "≠", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "n", value: "82" }, { name: "probe", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "82 → 68",
          body:
            "Store 82, then `8² + 2² = 64 + 4 = 68`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of 82", values: [8, 2], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "8² + 2²", op: "=", right: "64 + 4", result: "68" },
            { kind: "hash", label: "seen (set)", entries: [{ key: "19", value: "✓" }, { key: "82", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "68: one probe → miss",
          body:
            "68 is not 1, and the set still answers in one probe even though it now holds two values.\n\nThe check cost never grows - that is the whole difference from the list version.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "seen (set)", entries: [{ key: "19", value: "✓" }, { key: "82", value: "✓" }] },
            { kind: "calc", left: "68", op: "≠", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "n", value: "68" }, { name: "probe", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "68 → 100",
          body:
            "Store 68, then `6² + 8² = 36 + 64 = 100`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of 68", values: [6, 8], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "6² + 8²", op: "=", right: "36 + 64", result: "100" },
            { kind: "hash", label: "seen (set)", entries: [{ key: "19", value: "✓" }, { key: "82", value: "✓" }, { key: "68", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "100: one probe → miss",
          body:
            "100 is not 1 and not in the set - one probe again. Three stored values would have cost three comparisons in the list version.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "seen (set)", entries: [{ key: "19", value: "✓" }, { key: "82", value: "✓" }, { key: "68", value: "✓" }] },
            { kind: "calc", left: "100", op: "≠", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "n", value: "100" }, { name: "probe", value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "100 → 1",
          body:
            "Store 100, then `1² + 0² + 0² = 1 + 0 + 0 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits of 100", values: [1, 0, 0], states: { 0: "active", 1: "active", 2: "active" } },
            { kind: "calc", left: "1² + 0² + 0²", op: "=", right: "1 + 0 + 0", result: "1" },
            {
              kind: "hash",
              label: "seen (set)",
              entries: [
                { key: "19", value: "✓" },
                { key: "82", value: "✓" },
                { key: "68", value: "✓" },
                { key: "100", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "`n` is 1, so the loop stops and `return n == 1` yields True.\n\nEvery value is probed and inserted once, so the total work is linear in the number of steps - but the set still costs O(k) memory.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "n", value: "1", state: "found" }] },
            { kind: "answer", label: "return", value: "True", sub: "O(k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "floyd",
      name: "Floyd's cycle detection",
      tagline: "A slow and a fast runner on the same chain: if it cycles, they must collide - no memory needed.",
      time: "O(k)",
      space: "O(1)",
      pseudocode: [
        "slow, fast = n, next_number(n)",
        "while fast != 1 and slow != fast:",
        "    slow = next_number(slow)",
        "    fast = next_number(next_number(fast))",
        "return fast == 1",
      ],
      code: `def is_happy(n):
    slow, fast = n, next_number(n)
    while fast != 1 and slow != fast:
        slow = next_number(slow)
        fast = next_number(next_number(fast))
    return fast == 1

def next_number(n):
    return sum(int(d) ** 2 for d in str(n))`,
      steps: [
        {
          title: "Two runners on the chain",
          body:
            "Floyd's idea: `slow` walks one hop at a time, `fast` two hops. On a straight chain the fast one simply arrives first; inside a cycle they must eventually land on the same value.\n\nSo no set of visited numbers is needed - two variables are enough. Starting from 19, `fast` is already one hop ahead: `1² + 9² = 82`.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why they must meet",
            text: "Inside a cycle the gap between the runners closes by exactly one each round, so it eventually reaches zero.",
          },
          visual: [
            { kind: "array", label: "chain so far", values: [19, 82], pointers: [{ name: "slow", index: 0 }, { name: "fast", index: 1, tone: "mint" }] },
            { kind: "calc", left: "1² + 9²", op: "=", right: "1 + 81", result: "82" },
          ],
        },
        {
          title: "Slow: 19 → 82",
          body:
            "`slow = next_number(slow)` - one hop along the chain, so `slow` joins `fast` on 82.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "digits of 19", values: [1, 9], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "1² + 9²", op: "=", right: "1 + 81", result: "82" },
            { kind: "array", label: "chain so far", values: [19, 82], pointers: [{ name: "slow", index: 1 }, { name: "fast", index: 1, tone: "mint" }] },
          ],
        },
        {
          title: "Fast: 82 → 68 → 100",
          body:
            "`fast = next_number(next_number(fast))` takes **two** hops: `8² + 2² = 68`, then `6² + 8² = 100`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "8² + 2²", op: "=", right: "64 + 4", result: "68" },
            { kind: "calc", left: "6² + 8²", op: "=", right: "36 + 64", result: "100" },
            { kind: "array", label: "chain so far", values: [19, 82, 68, 100], pointers: [{ name: "slow", index: 1 }, { name: "fast", index: 3, tone: "mint" }] },
          ],
        },
        {
          title: "82 ≠ 100 and fast ≠ 1 → repeat",
          body:
            "Now the loop's two exit conditions. Has `fast` reached 1? No, it is 100. Have the runners met? No, 82 versus 100. So take another round.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "82", op: "≠", right: "100", result: "True" },
            { kind: "vars", items: [{ name: "fast", value: "100" }, { name: "fast == 1?", value: "no", state: "muted" }] },
            { kind: "array", label: "chain so far", values: [19, 82, 68, 100], pointers: [{ name: "slow", index: 1 }, { name: "fast", index: 3, tone: "mint" }] },
          ],
        },
        {
          title: "Slow: 82 → 68",
          body:
            "One hop for the tortoise: `8² + 2² = 64 + 4 = 68`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "digits of 82", values: [8, 2], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "8² + 2²", op: "=", right: "64 + 4", result: "68" },
            { kind: "array", label: "chain so far", values: [19, 82, 68, 100], pointers: [{ name: "slow", index: 2 }, { name: "fast", index: 3, tone: "mint" }] },
          ],
        },
        {
          title: "Fast: 100 → 1 → 1",
          body:
            "Two hops for the hare: `1² + 0² + 0² = 1`, and then `1² = 1` - 1 is a fixed point, so the hare stays there.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1² + 0² + 0²", op: "=", right: "1 + 0 + 0", result: "1" },
            { kind: "calc", left: "1²", op: "=", right: "1", result: "1" },
            { kind: "array", label: "chain so far", values: [19, 82, 68, 100, 1], pointers: [{ name: "slow", index: 2 }, { name: "fast", index: 4, tone: "mint" }] },
          ],
        },
        {
          title: "fast = 1 → return True",
          body:
            "The first exit condition fires: `fast == 1`. The function returns `fast == 1`, which is True.\n\nFor an unhappy number the runners would instead meet inside the cycle (for 2: 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4), the `slow != fast` check would stop the loop, and the return would be False - all with O(1) extra memory.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "chain", values: [19, 82, 68, 100, 1], states: { 4: "found" }, pointers: [{ name: "fast", index: 4, tone: "mint" }] },
            { kind: "answer", label: "return", value: "True", sub: "O(k) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
