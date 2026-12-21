import type { Lesson } from "../../lib/types";

export const hIndexII: Lesson = {
  question: 275,
  statement:
    "Given `citations`, sorted in ascending order, where `citations[i]` is the number of citations of the i-th paper, return the h-index: the largest h such that at least h papers have at least h citations. The expected solution runs in O(log n).",
  example: {
    input: "citations = [0, 1, 3, 5, 6]",
    output: "3",
    explanation:
      "Three papers (3, 5, 6) have at least 3 citations, but only two have at least 4 - so h = 3.",
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "At index i there are n - i papers left; the first i whose citation count reaches n - i gives the answer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = len(citations)",
        "for i in range(n):",
        "    if citations[i] >= n - i:",
        "        return n - i",
        "return 0",
      ],
      code: `def h_index(citations):
    n = len(citations)
    for i in range(n):
        if citations[i] >= n - i:
            return n - i
    return 0`,
      steps: [
        {
          title: "Index i stands for n - i papers",
          body:
            "The array is sorted, so every paper from index i onward has at least citations[i] citations - exactly n - i papers. If citations[i] ≥ n - i, then h = n - i is achievable.\n\nAs i grows the citation count grows and n - i shrinks, so the test flips from false to true once: scan for the first i that passes.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "citations", values: [0, 1, 3, 5, 6], pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "i = 0: 0 ≥ 5?",
          body: "n - i = 5 - 0 = 5 papers remain, but citations[0] = 0. 0 ≥ 5 is false - keep moving right.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              left: "0",
              op: ">=",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "not enough citations",
            },
          ],
        },
        {
          title: "i = 1: 1 ≥ 4?",
          body: "Four papers remain from index 1, and the least cited of them has 1 citation. 1 ≥ 4 is false.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "1",
              op: ">=",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "not enough citations",
            },
          ],
        },
        {
          title: "i = 2: threshold is 5 - 2 = 3",
          body:
            "From index 2 there are 5 - 2 = 3 papers left: 3, 5 and 6. Compute the threshold before comparing anything.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "n − i", left: "5", op: "−", right: "2", result: "3" },
          ],
        },
        {
          title: "3 ≥ 3 is true",
          body:
            "citations[2] = 3 and the threshold is 3, so 3 ≥ 3 holds. All three remaining papers have at least 3 citations.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 2 }],
              caption: "3 papers at or after i, all with ≥ 3 citations",
            },
            {
              kind: "calc",
              left: "3",
              op: ">=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "n − i = 3 papers qualify",
            },
          ],
        },
        {
          title: "Return n - i = 3",
          body:
            "The first passing index is i = 2, so the h-index is 5 - 2 = 3. No earlier index could support a larger h, because every one of them failed the same test.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "h = n − i", left: "5", op: "−", right: "2", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "The qualifying predicate is monotone - binary search the first index where it flips to true.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "n = len(citations)",
        "left, right = 0, n - 1",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    if citations[mid] >= n - mid:",
        "        right = mid - 1",
        "    else:",
        "        left = mid + 1",
        "return n - left",
      ],
      code: `def h_index(citations):
    n = len(citations)
    left, right = 0, n - 1
    while left <= right:
        mid = (left + right) // 2
        if citations[mid] >= n - mid:
            right = mid - 1
        else:
            left = mid + 1
    return n - left`,
      steps: [
        {
          title: "Search the first qualifying index",
          body:
            "The predicate P(i): citations[i] ≥ n - i is monotone - citations grow with i while n - i shrinks, so once it is true it stays true. Binary search finds the first true index, then h = n - left.\n\nRange to inspect: left = 0, right = 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "mid = (0 + 4) // 2 = 2",
          body: "Probe the middle of the current range: mid = 2, holding citations[2] = 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2, tone: "mint" },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(0 + 4)", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "Check 3 ≥ 5 - 2",
          body:
            "From index 2 there are n - mid = 5 - 2 = 3 papers left. Compute that threshold first, then compare citations[mid] = 3 against it.\n\n3 ≥ 3 is true - index 2 qualifies.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 2: "compare" },
              pointers: [{ name: "mid", index: 2, tone: "mint" }],
            },
            { kind: "calc", label: "n − mid", left: "5", op: "−", right: "2", result: "3" },
            {
              kind: "calc",
              label: "citations[mid] ≥ n − mid",
              left: "3",
              op: ">=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "3 papers have ≥ 3 citations",
            },
          ],
        },
        {
          title: "True → right = mid - 1 = 1",
          body:
            "Index 2 qualifies, and the first qualifying index could be even earlier, so search the left half. Keep index 2 in mind as the best candidate so far.\n\nright = 2 - 1 = 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 2: "found", 3: "out", 4: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "1", state: "active" },
                { name: "h candidate", value: "5 − 2 = 3" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 1) // 2 = 0",
          body: "The range is `[0, 1]`; its middle is 0, holding citations[0] = 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 2: "found", 3: "out", 4: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 0, tone: "mint" },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(0 + 1)", op: "//", right: "2", result: "0" },
          ],
        },
        {
          title: "Check 0 ≥ 5 - 0",
          body: "n - mid = 5 - 0 = 5, but citations[0] = 0. 0 ≥ 5 is false - index 0 cannot be the answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 0: "compare", 2: "found" },
              pointers: [{ name: "mid", index: 0, tone: "mint" }],
            },
            { kind: "calc", label: "n − mid", left: "5", op: "−", right: "0", result: "5" },
            {
              kind: "calc",
              label: "citations[mid] ≥ n − mid",
              left: "0",
              op: ">=",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "not enough citations",
            },
          ],
        },
        {
          title: "False → left = mid + 1 = 1",
          body: "Index 0 and everything before it is disqualified, so move left past mid. Now left = 1 equals right.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 0: "out", 2: "found", 3: "out", 4: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "1", state: "active" }] },
          ],
        },
        {
          title: "mid = (1 + 1) // 2 = 1",
          body: "One index left in the range: mid = 1, holding citations[1] = 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 0: "out", 2: "found", 3: "out", 4: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "mid", index: 1, tone: "mint" },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "(1 + 1)", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "Check 1 ≥ 5 - 1",
          body: "n - mid = 4 and citations[1] = 1. 1 ≥ 4 is false.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 1: "compare", 2: "found" },
              pointers: [{ name: "mid", index: 1, tone: "mint" }],
            },
            { kind: "calc", label: "n − mid", left: "5", op: "−", right: "1", result: "4" },
            {
              kind: "calc",
              label: "citations[mid] ≥ n − mid",
              left: "1",
              op: ">=",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "not enough citations",
            },
          ],
        },
        {
          title: "left = 2 → the range empties",
          body:
            "left = mid + 1 = 2 now passes right = 1, so the while loop stops. Every index below 2 failed the test; index 2 is the first that passed.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [0, 1, 3, 5, 6],
              states: { 0: "out", 1: "out", 2: "found", 3: "out", 4: "out" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "active" },
                { name: "right", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return n - left = 3",
          body:
            "The first qualifying index is left = 2, so h = 5 - 2 = 3. Cross-check: 3 papers have at least 3 citations, and only 2 could support h = 4.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why left is the first true index",
            text: "A false probe moves left past mid; a true probe keeps mid as a candidate and moves right before it. When the range empties, left sits exactly on the boundary.",
          },
          visual: [
            { kind: "calc", label: "h = n − left", left: "5", op: "−", right: "2", result: "3" },
            { kind: "answer", label: "return", value: "3", sub: "O(log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
