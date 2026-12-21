import type { Lesson } from "../../lib/types";

export const firstBadVersion: Lesson = {
  question: 278,
  statement:
    "You are a product manager and the latest version of your product fails the quality check. Since each version is built on top of the previous one, every version after a bad version is bad too. You have `n` versions `1..n` and an API `isBadVersion(version)` that answers whether a version is bad. Return the first bad version while calling the API as few times as possible.",
  example: {
    input: "n = 5, first bad version = 4",
    output: "4",
    explanation: "isBadVersion(3) → false and isBadVersion(4) → true, so 4 is the first bad version (5 is bad as well).",
  },
  tags: ["Binary Search", "Interactive"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Ask the API about every version in order - the first yes is the answer.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for version in 1..n:",
        "    if isBadVersion(version):",
        "        return version",
      ],
      code: `def first_bad_version(n):
    for version in range(1, n + 1):
        if is_bad_version(version):
            return version`,
      steps: [
        {
          title: "Check versions one by one",
          body:
            "Versions are ordered, so the most literal plan is to ask about 1, then 2, then 3 ... and stop at the first `True`.\n\nEvery call costs the same, so the goal is to need as few as possible - keep an eye on the call count.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
            },
            { kind: "hash", label: "isBadVersion calls", entries: [], emptyHint: "no calls yet" },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "isBadVersion(1) → False",
          body:
            "Ask about version 1. The API answers `False`, so version 1 is good - it cannot be the first bad version. The loop moves on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "active" },
              pointers: [{ name: "version", index: 0 }],
            },
            { kind: "hash", label: "isBadVersion calls", entries: [{ key: "1", value: "False (good)" }] },
            { kind: "vars", items: [{ name: "calls", value: "1" }] },
          ],
        },
        {
          title: "isBadVersion(2) → False",
          body:
            "Version 2 is good as well. Nothing is learned beyond that, so the scan simply continues to 3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "version", index: 1 }],
            },
            {
              kind: "hash",
              label: "isBadVersion calls",
              entries: [
                { key: "1", value: "False (good)" },
                { key: "2", value: "False (good)" },
              ],
            },
            { kind: "vars", items: [{ name: "calls", value: "2" }] },
          ],
        },
        {
          title: "isBadVersion(3) → False",
          body:
            "Version 3 is good too. Three calls spent, three good versions - and still no answer.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "version", index: 2 }],
            },
            {
              kind: "hash",
              label: "isBadVersion calls",
              entries: [
                { key: "1", value: "False (good)" },
                { key: "2", value: "False (good)" },
                { key: "3", value: "False (good)" },
              ],
            },
            { kind: "vars", items: [{ name: "calls", value: "3" }] },
          ],
        },
        {
          title: "isBadVersion(4) → True",
          body:
            "Version 4 is bad. Because every version after it is bad as well, the boundary must be here - but the scan only learns that once the API actually says `True`.\n\nFour calls so far.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "version", index: 3 }],
            },
            {
              kind: "hash",
              label: "isBadVersion calls",
              entries: [
                { key: "1", value: "False (good)" },
                { key: "2", value: "False (good)" },
                { key: "3", value: "False (good)" },
                { key: "4", value: "True (bad)", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "calls", value: "4" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The `if` was true, so return the current version: **4**. Had the bad version been 5, the loop would have asked five times - the next approach needs only about log₂ n calls.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "muted" },
              pointers: [{ name: "version", index: 3, tone: "mint" }],
              caption: "5 was never checked - it must be bad by the monotone rule",
            },
            { kind: "answer", label: "return", value: "4", sub: "4 API calls for n = 5" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "Versions are sorted good-then-bad, so every call can throw away half of the range.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 1, n",
        "while left <= right:",
        "    mid = left + (right - left) // 2",
        "    if isBadVersion(mid):",
        "        right = mid - 1",
        "    else:",
        "        left = mid + 1",
        "return left",
      ],
      code: `def first_bad_version(n):
    left, right = 1, n
    while left <= right:
        mid = left + (right - left) // 2
        if is_bad_version(mid):
            right = mid - 1
        else:
            left = mid + 1
    return left`,
      steps: [
        {
          title: "Search range [1, 5]",
          body:
            "The API answers form a monotone pattern: a run of good versions, then a run of bad ones. That is exactly the structure binary search exploits.\n\n`left` and `right` bound the versions that may still contain the first bad one - everything outside the range is already ruled out.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "mid = 1 + (5 − 1) // 2 = 3",
          body:
            "Probe the middle of the range: `mid = left + (right - left) // 2 = 1 + 4 // 2 = 3`.\n\n`mid` is only a guess - nothing is decided until the API answers.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "1 + (5 − 1)", op: "//", right: "2", result: "3" },
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
                { name: "mid", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "5" },
                { name: "mid", value: "3" },
              ],
            },
          ],
        },
        {
          title: "isBadVersion(3) → False",
          body:
            "Version 3 is good. Because bad versions only start after good ones, every version up to 3 is good - so the first bad version must be strictly greater than 3.\n\nThe call is computed first; the next step acts on it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
                { name: "mid", index: 2, tone: "muted" },
              ],
            },
            { kind: "hash", label: "isBadVersion calls", entries: [{ key: "3", value: "False (good)" }] },
            { kind: "vars", items: [{ name: "isBadVersion(3)", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Good → left = 3 + 1 = 4",
          body:
            "Discard `[1..3]`: move `left` to `mid + 1 = 4`. The range shrinks from five versions to `[4..5]` - half of it gone after one call.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-small",
              verdictText: "3 is good → search right",
            },
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4", state: "active" },
                { name: "right", value: "5" },
              ],
            },
          ],
        },
        {
          title: "mid = 4 + (5 − 4) // 2 = 4",
          body:
            "The range is now `[4..5]`, so probe its middle again: `4 + (5 - 4) // 2 = 4 + 0 = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "4 + (5 − 4)", op: "//", right: "2", result: "4" },
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
                { name: "mid", index: 3, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "5" },
                { name: "mid", value: "4" },
              ],
            },
          ],
        },
        {
          title: "isBadVersion(4) → True",
          body:
            "Version 4 is bad. It could be the first bad version - but an earlier one could be too, so we do not stop yet. All we know is that the answer is at most 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
                { name: "mid", index: 3, tone: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "isBadVersion calls",
              entries: [
                { key: "3", value: "False (good)" },
                { key: "4", value: "True (bad)", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "isBadVersion(4)", value: "True" }] },
          ],
        },
        {
          title: "Bad → right = 4 − 1 = 3",
          body:
            "Shrink from the right: `right = mid - 1 = 3`. Version 4 stays reachable as a candidate through `left`, which does not move.\n\nNow `left = 4` and `right = 3`: the range is empty.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why left is the answer",
            text: "The invariant is: every version < left was proven good, and right + 1 was proven bad. When left > right, left is the first bad version.",
          },
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "4 is bad → keep it as a candidate",
            },
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 2, tone: "mint" },
              ],
              caption: "the pointers crossed",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4", state: "active" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "left 4 > right 3 → return 4",
          body:
            "The while condition fails, so exit the loop and return `left`: **4**.\n\nTwo API calls instead of four - and for n = 1,000,000 binary search needs only 20.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "versions",
              values: [1, 2, 3, 4, 5],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "4", sub: "2 API calls · O(log n)" },
          ],
        },
      ],
    },
  ],
};
