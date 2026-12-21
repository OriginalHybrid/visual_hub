import type { Lesson } from "../../lib/types";

export const hIndex: Lesson = {
  question: 274,
  statement:
    "Given an array `citations` where `citations[i]` is the number of citations of the i-th paper, return the researcher's h-index: the largest h such that at least h papers have at least h citations each.",
  example: {
    input: "citations = [3, 0, 6, 1, 5]",
    output: "3",
    explanation:
      "Sorted descending: 6, 5, 3, 1, 0. Three papers have at least 3 citations, but only two have at least 4 - so h = 3.",
  },
  tags: ["Array", "Sorting", "Counting Sort"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every possible h from n down to 0 and count how many papers reach it.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for h from n down to 0:",
        "    papers = 0",
        "    for c in citations:",
        "        if c >= h:",
        "            papers += 1",
        "    if papers >= h:",
        "        return h",
      ],
      code: `def h_index(citations):
    n = len(citations)
    for h in range(n, -1, -1):
        papers = 0
        for c in citations:
            if c >= h:
                papers += 1
        if papers >= h:
            return h`,
      steps: [
        {
          title: "h is somewhere in 0..n",
          body:
            "At most n papers exist, so the h-index can never exceed n. The brute force tries the largest candidate first - h = n = 5 - and lowers h until enough papers qualify.\n\nFor each h the only question is: how many papers have at least h citations?",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "citations", values: [3, 0, 6, 1, 5] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "h", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Count papers with ≥ 5 citations",
          body:
            "Scan every paper and count the ones with c ≥ h. With h = 5 only 6 and 5 qualify, so papers = 2.\n\nThe highlighted cells are the papers that reach the bar - 3, 0 and 1 fall short.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [3, 0, 6, 1, 5],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted", 4: "found" },
              caption: "highlighted = at least 5 citations",
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "5" },
                { name: "papers", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 ≥ 5 is false → h = 4",
          body:
            "Two papers with ≥ 5 citations cannot support h = 5 - that would need five. Lower the candidate to h = 4 and count again.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: ">=",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "2 papers < 5 → try h = 4",
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "4", state: "active" },
                { name: "papers", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Count papers with ≥ 4 citations",
          body:
            "Now 3, 6 and 5 qualify (1 and 0 do not), so papers = 3.\n\nNotice the count barely moves - lowering h by one adds at most the papers sitting exactly on the old boundary.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [3, 0, 6, 1, 5],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found" },
              caption: "highlighted = at least 4 citations",
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "4" },
                { name: "papers", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3 ≥ 4 is false → h = 3",
          body: "Still short: 3 papers is not 4. Drop to h = 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: ">=",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "3 papers < 4 → try h = 3",
            },
            { kind: "vars", items: [{ name: "h", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Count papers with ≥ 3 citations",
          body:
            "The same three papers qualify - 3 is exactly equal to h, and \"at least h\" includes equality. papers = 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "citations",
              values: [3, 0, 6, 1, 5],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found" },
              caption: "highlighted = at least 3 citations",
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "3" },
                { name: "papers", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3 ≥ 3 → return 3",
          body:
            "Finally papers ≥ h holds. Because h was tested from n downward, this is the largest h that works - return 3.",
          pseudoLine: 7,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why try the largest h first",
            text: "The definition asks for the maximum h. Counting from n down means the first h that passes is automatically the answer - no max() bookkeeping needed.",
          },
          visual: [
            {
              kind: "calc",
              left: "3",
              op: ">=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "3 papers with ≥ 3 citations",
            },
            { kind: "answer", label: "return", value: "3", sub: "h-index of [3, 0, 6, 1, 5]" },
          ],
        },
      ],
    },
    {
      id: "sort-descending",
      name: "Sort + scan",
      tagline: "Sort the citations descending: the i-th paper only has to clear i citations.",
      time: "O(n log n)",
      space: "O(1) extra",
      pseudocode: [
        "citations.sort(reverse=True)",
        "h = 0",
        "for x in citations:",
        "    if x >= h + 1:",
        "        h += 1",
        "    else:",
        "        break",
        "return h",
      ],
      code: `def h_index(citations):
    citations.sort(reverse=True)
    h = 0
    for x in citations:
        if x >= h + 1:
            h += 1
        else:
            break
    return h`,
      steps: [
        {
          title: "Sort descending: 6, 5, 3, 1, 0",
          body:
            "After sorting, the i-th paper (1-based) has at least as many citations as every paper after it. So if the i-th paper has ≥ i citations, then i papers - this one and all after it - have ≥ i citations, and h is at least i.\n\nWalk the sorted array and raise h while that holds.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "citations (sorted)", values: [6, 5, 3, 1, 0] },
            { kind: "vars", items: [{ name: "h", value: "0" }] },
          ],
        },
        {
          title: "1st paper: 6 ≥ 1",
          body:
            "The next candidate is h + 1 = 0 + 1 = 1. The first paper has 6 citations and 6 ≥ 1, so h becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "citations (sorted)",
              values: [6, 5, 3, 1, 0],
              states: { 0: "active" },
              pointers: [{ name: "paper", index: 0 }],
            },
            { kind: "calc", label: "x ≥ h + 1", left: "6", op: ">=", right: "1", result: "True", verdict: "match", verdictText: "h → 1" },
          ],
        },
        {
          title: "2nd paper: 5 ≥ 2",
          body: "h + 1 = 2 and the second paper has 5 citations: 5 ≥ 2 → h becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "citations (sorted)",
              values: [6, 5, 3, 1, 0],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "paper", index: 1 }],
            },
            { kind: "calc", label: "x ≥ h + 1", left: "5", op: ">=", right: "2", result: "True", verdict: "match", verdictText: "h → 2" },
            { kind: "vars", items: [{ name: "h", value: "2", state: "new" }] },
          ],
        },
        {
          title: "3rd paper: 3 ≥ 3",
          body:
            "h + 1 = 3 and the third paper has exactly 3 citations. 3 ≥ 3 → h becomes 3.\n\nEquality counts: the paper has at least 3 citations.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "citations (sorted)",
              values: [6, 5, 3, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "paper", index: 2 }],
            },
            { kind: "calc", label: "x ≥ h + 1", left: "3", op: ">=", right: "3", result: "True", verdict: "match", verdictText: "h → 3" },
            { kind: "vars", items: [{ name: "h", value: "3", state: "new" }] },
          ],
        },
        {
          title: "4th paper: 1 ≥ 4 is false",
          body:
            "h + 1 = 4, but the 4th paper has only 1 citation. Because the array is sorted, every later paper has at most 1 too - no h ≥ 4 can ever be reached. Break.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "citations (sorted)",
              values: [6, 5, 3, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "out" },
              pointers: [{ name: "paper", index: 3 }],
            },
            {
              kind: "calc",
              label: "x ≥ h + 1",
              left: "1",
              op: ">=",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "1 < 4 → break",
            },
          ],
        },
        {
          title: "Return h = 3",
          body:
            "Three papers (6, 5, 3) have at least 3 citations, and the 4th has only 1 - so 3 is maximal. One sort plus one linear scan.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "citations (sorted)",
              values: [6, 5, 3, 1, 0],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "counting-sort",
      name: "Counting sort",
      tagline: "Bucket the citation counts, then sweep from the top accumulating papers until they reach the bucket index.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "count = [0] * (n + 1)          # bucket x at min(x, n)",
        "for x in citations:",
        "    count[min(x, n)] += 1",
        "h = 0",
        "for i from n down to 0:",
        "    h += count[i]",
        "    if h >= i:",
        "        return i",
      ],
      code: `def h_index(citations):
    n = len(citations)
    count = [0] * (n + 1)
    for x in citations:
        count[min(x, n)] += 1
    h = 0
    for i in range(n, -1, -1):
        h += count[i]
        if h >= i:
            return i`,
      steps: [
        {
          title: "Bucket the citation counts",
          body:
            "A citation count above n cannot distinguish anything - every h we could test is at most n. So cap each value at n and use n + 1 = 6 buckets.\n\ncount[x] = papers with exactly x citations; bucket n also collects every paper with more than n.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "count[x] = papers with x citations (x = 5 also means ≥ 5)",
            },
          ],
        },
        {
          title: "Place 3, 0 and 1",
          body:
            "One pass over the citations fills the buckets: 3 → count[3] += 1, 0 → count[0] += 1, 1 → count[1] += 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [1, 1, 0, 1, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "found", 1: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "placed", value: "3, 0, 1" }] },
          ],
        },
        {
          title: "6 is capped into bucket 5",
          body:
            "6 is larger than n = 5, so it goes into the last bucket: min(6, 5) = 5. The array stays n + 1 long and no paper is lost.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "bucket = min(x, n)",
              left: "6",
              op: ">",
              right: "5",
              result: "True",
              verdictText: "min(6, 5) = 5 → bucket 5",
            },
            {
              kind: "array",
              label: "count",
              values: [1, 1, 0, 1, 0, 1],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "found" },
            },
          ],
        },
        {
          title: "Place 5 → count[5] = 2",
          body:
            "The last paper has 5 citations - bucket 5 again. The histogram is complete: [1, 1, 0, 1, 0, 2], which sums to 5 papers.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [1, 1, 0, 1, 0, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "found" },
            },
            { kind: "vars", items: [{ name: "papers", value: "5" }] },
          ],
        },
        {
          title: "Sweep i = 5: h = 0 + 2 = 2",
          body:
            "Walk the buckets from high to low. After adding bucket i, h is the number of papers with at least i citations.\n\nStart at i = 5: h = 0 + count[5] = 2. Compute h first, then test it against i.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [1, 1, 0, 1, 0, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            { kind: "calc", label: "h += count[i]", left: "0", op: "+", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "h", value: "2", state: "new" },
                { name: "i", value: "5" },
              ],
            },
          ],
        },
        {
          title: "2 ≥ 5 is false → i = 4",
          body: "Only 2 papers have ≥ 5 citations, far short of 5. Move to the next bucket down.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: ">=",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "not enough papers → i = 4",
            },
            {
              kind: "array",
              label: "count",
              values: [1, 1, 0, 1, 0, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
          ],
        },
        {
          title: "i = 4: h = 2 + 0 = 2",
          body:
            "count[4] = 0 - no paper has exactly 4 citations - so h stays 2. Those 2 papers still have at least 4 citations.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [1, 1, 0, 1, 0, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "calc", label: "h += count[i]", left: "2", op: "+", right: "0", result: "2" },
          ],
        },
        {
          title: "2 ≥ 4 is false → i = 3",
          body: "Two papers with ≥ 4 citations is still less than 4. Keep descending.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: ">=",
              right: "4",
              result: "False",
              verdict: "too-small",
              verdictText: "not enough papers → i = 3",
            },
            {
              kind: "array",
              label: "count",
              values: [1, 1, 0, 1, 0, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "visited", 4: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "i = 3: h = 2 + 1 = 3",
          body: "count[3] = 1, so h becomes 3: three papers have at least 3 citations.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count",
              values: [1, 1, 0, 1, 0, 2],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 5: "visited", 4: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "h += count[i]", left: "2", op: "+", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "h", value: "3", state: "new" }] },
          ],
        },
        {
          title: "3 ≥ 3 → return 3",
          body:
            "h = 3 meets i = 3, so 3 is the h-index. Walking downward, this is the first i where the accumulated papers reach i.\n\nEvery paper was touched once to fill the buckets and each bucket once to sweep - O(n) total.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why the sweep works",
            text: "When h >= i, there are at least i papers with >= i citations, so h-index >= i. And no larger value passed earlier, so i is exactly the maximum.",
          },
          visual: [
            {
              kind: "calc",
              left: "3",
              op: ">=",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "return i = 3",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
