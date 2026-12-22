import type { Lesson } from "../../lib/types";

export const longestHappyString: Lesson = {
  question: 1405,
  statement:
    "A happy string only contains `a`, `b` and `c`, uses at most `a` copies of `'a'`, `b` copies of `'b'` and `c` copies of `'c'`, and never contains `aaa`, `bbb` or `ccc`. Given the three counts, return the longest happy string you can build - any longest one is accepted.",
  example: {
    input: "a = 1, b = 1, c = 7",
    output: "\"ccaccbcc\"",
    explanation: "One longest happy string has length 8 - any happy string of that length is accepted.",
  },
  tags: ["String", "Greedy", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "sorted-greedy",
      name: "Sort + pick allowed letter",
      tagline: "Keep the three piles sorted and each round append the biggest letter that cannot make a triple.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "choices = [[a, 'a'], [b, 'b'], [c, 'c']]",
        "result = []",
        "while True:",
        "    choices.sort(reverse=True)",
        "    for i, (count, ch) in enumerate(choices):",
        "        if count > 0 and result[-2:] != [ch, ch]:",
        "            result.append(ch)",
        "            choices[i][0] -= 1",
        "            break",
        "    else:                      # no letter could be appended",
        "        return ''.join(result)",
      ],
      code: `def longest_diverse_string(a, b, c):
    choices = [[a, 'a'], [b, 'b'], [c, 'c']]
    result = []
    while True:
        choices.sort(reverse=True)
        for i, (count, ch) in enumerate(choices):
            if count and result[-2:] != [ch, ch]:
                result.append(ch)
                choices[i][0] -= 1
                break
        else:
            return "".join(result)`,
      steps: [
        {
          title: "Three piles to spend",
          body:
            "We may use at most `a` copies of `a`, `b` of `b` and `c` of `c`, and we may never place the same letter three times in a row.\n\nThe `choices` list keeps each pile as `[count, letter]`. Every loop round appends exactly one letter, so the loop can run at most `a + b + c` times.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "choices",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "7", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "letters available", value: "9" }, { name: "result", value: '""' }] },
          ],
        },
        {
          title: "Sort, then take c",
          body:
            "`choices.sort(reverse=True)` orders the piles by count (ties by letter), so the most frequent letter is tried first: `c` with 7 left.\n\nAt the start there are no last two characters, so `c` is trivially allowed. Append it - the `c` pile drops to 6.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "6", state: "new" },
                { key: "b", value: "1" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "c again: \"cc\"",
          body:
            "Only one `c` is in the result so far, so the last two characters are not `c c` yet. Take `c` again - the result becomes `\"cc\"` and the pile drops to 5.\n\nNow the last two really are `c c`, so the next round must be careful.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "5", state: "new" },
                { key: "b", value: "1" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Next c would be ccc",
          body:
            "The biggest pile is still `c` with 5 left. But read the last two characters of the result: `c` and `c`. Appending one more `c` would create `ccc`, which is forbidden.\n\nSo skip this pile and look at the next one in the sorted list.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c"],
              states: { 0: "compare", 1: "compare" },
              caption: "last two are c, c",
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "5", state: "active" },
                { key: "b", value: "1" },
                { key: "a", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "last two", value: "cc" }, { name: "c allowed", value: "no" }] },
          ],
        },
        {
          title: "Fall back to b",
          body:
            "The next pile is `b` with 1 left. Since `b` differs from the last character, it cannot form a triple - append it: `\"ccb\"`.\n\n`b` is now empty. On the next round `c` is on top again and is allowed because the result ends with `cb`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "b"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "5", state: "active" },
                { key: "b", value: "0", state: "muted" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "c is allowed again: \"ccbc\"",
          body:
            "After re-sorting, `c` (5) is first and the last two characters are `c b`, so a `c` does not make a triple. Append it: `\"ccbc\"`, pile 4.\n\nThe last two are now `b c` - still safe for another `c`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "4", state: "new" },
                { key: "b", value: "0", state: "muted" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "One more c: \"ccbcc\"",
          body:
            "The last two were `b c`, so `c` is allowed once more. Append it: `\"ccbcc\"`, pile 3.\n\nNow the result ends with `c c` again.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "b", "c", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "visited", 4: "active" },
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "3", state: "new" },
                { key: "b", value: "0", state: "muted" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Blocked again: last two are cc",
          body:
            "Top pile `c` (3) would repeat `cc` a third time. Check the last two characters: both `c`.\n\nSkip `c` and move to the next non-empty pile, `a`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "b", "c", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "compare", 4: "compare" },
              caption: "last two are c, c",
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "3", state: "active" },
                { key: "b", value: "0", state: "muted" },
                { key: "a", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "last two", value: "cc" }, { name: "c allowed", value: "no" }] },
          ],
        },
        {
          title: "Use the a: \"ccbcca\"",
          body:
            "`a` has 1 left and differs from `c`, so append it: `\"ccbcca\"`. The `a` pile is now empty.\n\nWith `b` and `a` both at 0, `c` is the only letter left - usable while the last two are not `c c`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "b", "c", "c", "a"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active" },
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "3", state: "active" },
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "\"ccbccac\"",
          body:
            "Last two are `c a`, so `c` is allowed: append it - `\"ccbccac\"`, pile 2. The result now ends with `a c`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "b", "c", "c", "a", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "visited", 6: "active" },
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "2", state: "new" },
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "\"ccbccacc\"",
          body:
            "Last two are `a c`, so `c` is allowed again: append it - `\"ccbccacc\"`, pile 1. Now the result ends with `c c`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "b", "c", "c", "a", "c", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "visited", 7: "active" },
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "1", state: "new" },
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Nothing left to add → return",
          body:
            "The top pile `c` is blocked by `cc`, and every other pile is 0 - the `for` loop finds no letter, so the `else` branch returns `\"ccbccacc\"` (length 8).\n\nLeetCode accepts any longest happy string: `\"ccaccbcc\"` from the example is another one with the same length.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "b", "c", "c", "a", "c", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "hash",
              label: "counts left",
              entries: [
                { key: "c", value: "1", state: "active" },
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "\"ccbccacc\"", sub: "length 8 · any longest string is accepted" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap greedy",
      tagline: "Always pop the most frequent letter; when it would repeat, borrow the runner-up for one slot.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "heap = [(-count, ch) for each non-zero pile]",
        "result = []",
        "while heap:",
        "    count1, ch1 = pop()            # largest count",
        "    if result[-2:] == [ch1, ch1]:",
        "        if not heap: break",
        "        count2, ch2 = pop()",
        "        result.append(ch2)",
        "        if count2 + 1: push(count2 + 1, ch2)",
        "        push(count1, ch1)",
        "    else:",
        "        result.append(ch1)",
        "        if count1 + 1: push(count1 + 1, ch1)",
        "return ''.join(result)",
      ],
      code: `import heapq

def longest_diverse_string(a, b, c):
    heap = [(-n, ch) for n, ch in ((a, 'a'), (b, 'b'), (c, 'c')) if n]
    heapq.heapify(heap)
    result = []
    while heap:
        count1, ch1 = heapq.heappop(heap)
        if result[-2:] == [ch1, ch1]:
            if not heap:
                break
            count2, ch2 = heapq.heappop(heap)
            result.append(ch2)
            if count2 + 1:
                heapq.heappush(heap, (count2 + 1, ch2))
            heapq.heappush(heap, (count1, ch1))
            continue
        result.append(ch1)
        if count1 + 1:
            heapq.heappush(heap, (count1 + 1, ch1))
    return "".join(result)`,
      steps: [
        {
          title: "Heap of piles",
          body:
            "`heapq` in Python is a min-heap, so each pile is stored as `(-count, letter)`. The most negative count - the biggest pile - pops first.\n\nPush only non-zero piles: `(-7, 'c')`, `(-1, 'a')`, `(-1, 'b')`. Equal counts are ordered by letter, so `a` comes out before `b`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "max-heap · top pops first",
              entries: [
                { key: "c", value: "7 left", state: "active" },
                { key: "a", value: "1 left" },
                { key: "b", value: "1 left" },
              ],
            },
            { kind: "vars", items: [{ name: "heap size", value: "3" }, { name: "result", value: '""' }] },
          ],
        },
        {
          title: "Pop c, append: \"c\"",
          body:
            "Pop the top: `(-7, 'c')` → `c` with 7 left. The result is too short to end with two `c`s, so append it.\n\nThe pile still has 6 left, so push `(-6, 'c')` back.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [
                { key: "c", value: "6 left", state: "new" },
                { key: "a", value: "1 left" },
                { key: "b", value: "1 left" },
              ],
            },
            { kind: "vars", items: [{ name: "popped", value: "c" }, { name: "pushed", value: "c × 6" }] },
          ],
        },
        {
          title: "Pop c again: \"cc\"",
          body:
            "Only one character is in the result, so `c` is still allowed. Pop, append: `\"cc\"`, and push back `(-5, 'c')`.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [
                { key: "c", value: "5 left", state: "new" },
                { key: "a", value: "1 left" },
                { key: "b", value: "1 left" },
              ],
            },
            { kind: "vars", items: [{ name: "popped", value: "c" }, { name: "pushed", value: "c × 5" }] },
          ],
        },
        {
          title: "Third c would be ccc",
          body:
            "Pop the top: `c` with 5. Check the last two characters: `c c`. Appending would end the string with `ccc` - not allowed.\n\nSo this pop cannot be used directly; we need a different letter for one slot.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c"],
              states: { 0: "compare", 1: "compare" },
              caption: "last two are c, c",
            },
            {
              kind: "hash",
              label: "heap · c popped",
              entries: [
                { key: "c", value: "5 left", state: "active" },
                { key: "a", value: "1 left" },
                { key: "b", value: "1 left" },
              ],
            },
            { kind: "vars", items: [{ name: "last two", value: "cc" }] },
          ],
        },
        {
          title: "Borrow a, then push c back",
          body:
            "Pop the runner-up: `a` with 1. Append it: `\"cca\"`. Since `a` had only 1 left, `count2 + 1 == 0` and it is not pushed back.\n\nFinally push `c` back - it still has 5.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "a"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [
                { key: "c", value: "5 left", state: "active" },
                { key: "b", value: "1 left" },
              ],
            },
            { kind: "vars", items: [{ name: "popped", value: "a" }, { name: "pushed", value: "nothing (a done)" }] },
          ],
        },
        {
          title: "c is safe again: \"ccac\"",
          body:
            "The result ends with `c a`, so the next `c` is allowed. Pop `(-5, 'c')`, append: `\"ccac\"`, push back 4.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "a", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [
                { key: "c", value: "4 left", state: "new" },
                { key: "b", value: "1 left" },
              ],
            },
          ],
        },
        {
          title: "\"ccacc\"",
          body: "Last two are `a c` - append another `c`: `\"ccacc\"`, push back 3.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "a", "c", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "visited", 4: "active" },
            },
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [
                { key: "c", value: "3 left", state: "new" },
                { key: "b", value: "1 left" },
              ],
            },
          ],
        },
        {
          title: "Blocked again",
          body:
            "Top is `c` (3) and the last two are `c c`. Appending would give `ccc`.\n\nThe heap still has `b`, so we can borrow it.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "a", "c", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "compare", 4: "compare" },
              caption: "last two are c, c",
            },
            {
              kind: "hash",
              label: "heap · c popped",
              entries: [
                { key: "c", value: "3 left", state: "active" },
                { key: "b", value: "1 left" },
              ],
            },
            { kind: "vars", items: [{ name: "last two", value: "cc" }] },
          ],
        },
        {
          title: "Borrow b",
          body:
            "Pop `b` (1), append: `\"ccaccb\"`. `b` is now 0, so nothing is pushed for it; `c` goes back with 3 left.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "a", "c", "c", "b"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active" },
            },
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [{ key: "c", value: "3 left", state: "active" }],
            },
            { kind: "vars", items: [{ name: "popped", value: "b" }, { name: "pushed", value: "nothing (b done)" }] },
          ],
        },
        {
          title: "\"ccaccbc\"",
          body: "Last two are `c b` - append `c`: `\"ccaccbc\"`, push back 2.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "a", "c", "c", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "active" },
            },
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [{ key: "c", value: "2 left", state: "new" }],
            },
          ],
        },
        {
          title: "\"ccaccbcc\"",
          body: "Last two are `b c` - append `c`: `\"ccaccbcc\"`, push back 1.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "a", "c", "c", "b", "c", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "visited", 7: "active" },
            },
            {
              kind: "hash",
              label: "heap after pop + push",
              entries: [{ key: "c", value: "1 left", state: "new" }],
            },
          ],
        },
        {
          title: "Heap empty → return",
          body:
            "Pop `c` (1) one last time: the last two are `c c`, and the heap is now empty - no letter can break the run. `break` and return `\"ccaccbcc\"` (length 8, the example answer).",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["c", "c", "a", "c", "c", "b", "c", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "compare", 7: "compare" },
            },
            {
              kind: "hash",
              label: "heap · c popped",
              entries: [{ key: "c", value: "1 left", state: "active" }],
            },
            { kind: "answer", label: "return", value: "\"ccaccbcc\"", sub: "length 8 · matches the example" },
          ],
        },
      ],
    },
  ],
};
