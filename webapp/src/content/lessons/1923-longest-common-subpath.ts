import type { Lesson } from "../../lib/types";

export const longestCommonSubpath: Lesson = {
  question: 1923,
  statement:
    "Intersections are numbered `0` to `n-1`, and `paths[i]` lists the intersections visited by person `i`, in order. A subpath is a contiguous slice of a path. Return the length of the longest subpath that occurs in every path.",
  example: {
    input: "n = 5, paths = [[0,1,2,3,4], [2,3,4], [4,0,1,2,3]]",
    output: "2",
    explanation: "[2, 3] appears in all three paths, and no subpath of length 3 is shared by all of them.",
  },
  tags: ["Array", "Binary Search", "Rolling Hash", "Hash Function", "Suffix Array"],
  approaches: [
    {
      id: "longest-first",
      name: "Longest first",
      tagline: "Try every length from the longest possible down to 1 and intersect window sets.",
      time: "O(m · n³)",
      space: "O(n²)",
      pseudocode: [
        "limit = shortest path length",
        "for k from limit down to 1:",
        "    common = all k-windows of paths[0]",
        "    for each other path p:",
        "        common = common ∩ all k-windows of p",
        "        if common is empty: break",
        "    if common is not empty: return k",
        "return 0",
      ],
      code: `def longest_common_subpath(n, paths):
    limit = min(len(p) for p in paths)
    for k in range(limit, 0, -1):
        common = {tuple(paths[0][i:i + k]) for i in range(len(paths[0]) - k + 1)}
        for p in paths[1:]:
            common &= {tuple(p[i:i + k]) for i in range(len(p) - k + 1)}
            if not common:
                break
        if common:
            return k
    return 0`,
      steps: [
        {
          title: "Start at the longest possible k",
          body:
            "A common subpath can never be longer than the shortest path, so try k = 3 first and count down. The first k that every path shares is the answer.\n\nHere there are m = 3 paths of at most n = 5 nodes.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "path 0", values: [0, 1, 2, 3, 4] },
            { kind: "array", label: "path 1", values: [2, 3, 4] },
            { kind: "array", label: "path 2", values: [4, 0, 1, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3", state: "active" },
                { name: "limit", value: "3" },
              ],
            },
          ],
        },
        {
          title: "k = 3: slice path 0",
          body:
            "Take every window of length 3 from path 0 and put it in a set: [0, 1, 2], [1, 2, 3] and [2, 3, 4]. A set makes the intersection with the other paths fast.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "path 0",
              values: [0, 1, 2, 3, 4],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "windows of path 0 (k = 3)",
              entries: [
                { key: "[0, 1, 2]", value: "seen" },
                { key: "[1, 2, 3]", value: "seen" },
                { key: "[2, 3, 4]", value: "seen" },
              ],
            },
          ],
        },
        {
          title: "Intersect with path 1",
          body:
            "Path 1 is [2, 3, 4], so it has a single 3-window: [2, 3, 4]. Intersecting keeps only windows present in both sets - [2, 3, 4] survives.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "path 1",
              values: [2, 3, 4],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "common (k = 3)",
              entries: [{ key: "[2, 3, 4]", value: "common", state: "found" }],
            },
          ],
        },
        {
          title: "Path 2 kills k = 3",
          body:
            "Path 2's 3-windows are [4, 0, 1], [0, 1, 2] and [1, 2, 3] - none of them is [2, 3, 4]. The intersection is empty, so `break` gives up on k = 3 and the loop drops to k = 2.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "path 2",
              values: [4, 0, 1, 2, 3],
              window: { from: 0, to: 2 },
              caption: "windows: [4, 0, 1] · [0, 1, 2] · [1, 2, 3]",
            },
            {
              kind: "hash",
              label: "common (k = 3)",
              entries: [],
              emptyHint: "no common subpath of length 3",
            },
          ],
        },
        {
          title: "k = 2: slice path 0",
          body: "Now the windows of length 2: [0, 1], [1, 2], [2, 3] and [3, 4].",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "path 0",
              values: [0, 1, 2, 3, 4],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "windows of path 0 (k = 2)",
              entries: [
                { key: "[0, 1]", value: "seen" },
                { key: "[1, 2]", value: "seen" },
                { key: "[2, 3]", value: "seen" },
                { key: "[3, 4]", value: "seen" },
              ],
            },
          ],
        },
        {
          title: "Path 1 keeps two",
          body:
            "Path 1 gives [2, 3] and [3, 4]. Both were already in path 0's set, so the intersection is {[2, 3], [3, 4]}.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "path 1",
              values: [2, 3, 4],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "common (k = 2)",
              entries: [
                { key: "[2, 3]", value: "common", state: "found" },
                { key: "[3, 4]", value: "common", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Path 2 → [2, 3] survives",
          body:
            "Path 2's windows are [4, 0], [0, 1], [1, 2] and [2, 3]. Only [2, 3] is in all three paths - the intersection is non-empty, so return k = 2.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "path 2",
              values: [4, 0, 1, 2, 3],
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "common (k = 2)",
              entries: [{ key: "[2, 3]", value: "common", state: "found" }],
            },
            { kind: "answer", label: "return", value: "2", sub: "[2, 3] is in every path" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search + slicing",
      tagline: "If a common subpath of length k exists, a shorter one exists too - so binary search k.",
      time: "O(m · n² log n)",
      space: "O(n²)",
      pseudocode: [
        "exists(k):",
        "    common = k-windows of paths[0]",
        "    for each other path: common = common ∩ its k-windows",
        "    return common is not empty",
        "left, right, best = 1, shortest path, 0",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    if exists(mid): best = mid; left = mid + 1",
        "    else: right = mid - 1",
        "return best",
      ],
      code: `def longest_common_subpath(n, paths):
    def common_exists(k):
        common = {tuple(paths[0][i:i + k]) for i in range(len(paths[0]) - k + 1)}
        for p in paths[1:]:
            common &= {tuple(p[i:i + k]) for i in range(len(p) - k + 1)}
            if not common:
                return False
        return True

    left, right, best = 1, min(len(p) for p in paths), 0
    while left <= right:
        mid = (left + right) // 2
        if common_exists(mid):
            best = mid
            left = mid + 1
        else:
            right = mid - 1
    return best`,
      steps: [
        {
          title: "Shorter is always easier",
          body:
            "If all paths share a subpath of length k, they also share its first k-1 nodes. So the answer is a threshold: `exists(k)` is true for every k up to the answer and false after it - binary search applies.\n\nStart with left = 1, right = 3 (the shortest path) and best = 0.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "3" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 3) // 2 = 2",
          body: "Check the middle length before deciding which half to keep.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "1 + 3",
              op: "//",
              right: "2",
              result: "2",
            },
            { kind: "vars", items: [{ name: "mid", value: "2", state: "active" }] },
          ],
        },
        {
          title: "exists(2): slice path 0",
          body: "All 2-windows of path 0 go into a set: [0, 1], [1, 2], [2, 3], [3, 4].",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "path 0",
              values: [0, 1, 2, 3, 4],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "windows of path 0 (k = 2)",
              entries: [
                { key: "[0, 1]", value: "seen" },
                { key: "[1, 2]", value: "seen" },
                { key: "[2, 3]", value: "seen" },
                { key: "[3, 4]", value: "seen" },
              ],
            },
          ],
        },
        {
          title: "Intersect path 1",
          body: "Path 1 is [2, 3, 4], so its 2-windows are [2, 3] and [3, 4] - both survive the intersection.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "path 1",
              values: [2, 3, 4],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "common (k = 2)",
              entries: [
                { key: "[2, 3]", value: "common", state: "found" },
                { key: "[3, 4]", value: "common", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Path 2 → [2, 3] survives",
          body:
            "Path 2's 2-windows are [4, 0], [0, 1], [1, 2], [2, 3]. The intersection is {[2, 3]}, not empty, so exists(2) returns True.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "path 2",
              values: [4, 0, 1, 2, 3],
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "common (k = 2)",
              entries: [{ key: "[2, 3]", value: "common", state: "found" }],
            },
          ],
        },
        {
          title: "True → best = 2, go right",
          body:
            "A common subpath of length 2 exists, so record it and try longer: best = 2 and left = mid + 1 = 3.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "3", state: "new" },
                { name: "right", value: "3" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "mid = (3 + 3) // 2 = 3",
          body: "The next candidate is the maximum length, 3.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "3 + 3", op: "//", right: "2", result: "3" },
            { kind: "vars", items: [{ name: "mid", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Length 3 has no common window",
          body:
            "Path 0 has {[0, 1, 2], [1, 2, 3], [2, 3, 4]}, path 1 only {[2, 3, 4]} - so far {[2, 3, 4]}. Path 2 has {[4, 0, 1], [0, 1, 2], [1, 2, 3]}, which knocks it out: the intersection is empty and exists(3) returns False.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "path 0", value: "{012 · 123 · 234}" },
                { name: "path 1", value: "{234}" },
                { name: "path 2", value: "{401 · 012 · 123}" },
                { name: "common", value: "∅", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "right = 2 → return best = 2",
          body:
            "exists(3) failed, so right = mid - 1 = 2. Now left = 3 is greater than right = 2, the search stops, and the best recorded length is the answer.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "2", state: "muted" },
                { name: "best", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "binary searched with slicing" },
          ],
        },
      ],
    },
    {
      id: "rolling-hash",
      name: "Binary search + rolling hash",
      tagline: "Hash each window in O(1) as it slides, so every exists(k) check is linear.",
      time: "O(m · n log n)",
      space: "O(n)",
      pseudocode: [
        "hashes(arr, k):",
        "    h = first k values folded with base n",
        "    seen = {h}",
        "    for each next index i:",
        "        h = h·n − out·n^k + in       # slide the window",
        "        seen.add(h)",
        "    return seen",
        "binary search k, intersecting the hash sets of all paths",
        "return the largest k that survives",
      ],
      code: `def longest_common_subpath(n, paths):
    mod = 10**9 + 7
    def hashes(arr, k):
        h = 0
        for x in arr[:k]:
            h = (h * n + x) % mod
        power = pow(n, k, mod)
        seen = {h}
        for i in range(k, len(arr)):
            h = (h * n - arr[i - k] * power + arr[i]) % mod
            seen.add(h)
        return seen
    left, right = 1, min(len(p) for p in paths)
    while left <= right:
        mid = (left + right) // 2
        common = hashes(paths[0], mid)
        for p in paths[1:]:
            common &= hashes(p, mid)
            if not common:
                break
        if common:
            left = mid + 1
        else:
            right = mid - 1
    return right`,
      steps: [
        {
          title: "Compare hashes, not slices",
          body:
            "Slicing a window costs O(k), which makes the previous check O(n·k). Instead encode a window as one number in base n - the values are digits 0..n-1 - so a window is an integer and comparing windows is comparing numbers.\n\nWith a sliding formula each next window is O(1). The binary search stays: left = 1, right = 3.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "path 0",
              values: [0, 1, 2, 3, 4],
              window: { from: 0, to: 1 },
              caption: "base n = 5: [0, 1] = 0·5 + 1 = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "3" },
                { name: "mid", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Hash the first window [0, 1]",
          body:
            "Fold the first k = 2 values: h = 0·5 + 0 = 0, then h = 0·5 + 1 = 1. Also precompute power = 5² = 25, the weight of the value that leaves the window.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "path 0",
              values: [0, 1, 2, 3, 4],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "h", value: "1", state: "active" },
                { name: "power", value: "25" },
              ],
            },
            { kind: "hash", label: "seen", entries: [{ key: "1", value: "[0, 1]" }] },
          ],
        },
        {
          title: "Slide to [1, 2]",
          body: "Drop the outgoing 0 (weight 25) and add the incoming 2:",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "path 0",
              values: [0, 1, 2, 3, 4],
              window: { from: 1, to: 2 },
              states: { 0: "out" },
            },
            { kind: "calc", left: "1 × 5 − 0 × 25", op: "+", right: "2", result: "7" },
          ],
        },
        {
          title: "Slide to [2, 3]",
          body: "Same formula: multiply by the base, remove the old contribution, add the new digit.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "path 0",
              values: [0, 1, 2, 3, 4],
              window: { from: 2, to: 3 },
              states: { 1: "out" },
            },
            { kind: "calc", left: "7 × 5 − 1 × 25", op: "+", right: "3", result: "13" },
          ],
        },
        {
          title: "Finish path 0's set",
          body:
            "One more slide finishes path 0: its hash set is {1, 7, 13, 19} - four windows, four numbers.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "path 0",
              values: [0, 1, 2, 3, 4],
              window: { from: 3, to: 4 },
              states: { 2: "out" },
            },
            { kind: "calc", left: "13 × 5 − 2 × 25", op: "+", right: "4", result: "19" },
            {
              kind: "hash",
              label: "hashes of path 0 (k = 2)",
              entries: [
                { key: "1", value: "[0, 1]" },
                { key: "7", value: "[1, 2]" },
                { key: "13", value: "[2, 3]" },
                { key: "19", value: "[3, 4]" },
              ],
            },
          ],
        },
        {
          title: "Path 1 → {13, 19}",
          body:
            "Path 1 is [2, 3, 4]: the first window [2, 3] hashes to 2·5 + 3 = 13, and sliding gives [3, 4] = 13·5 − 2·25 + 4 = 19. Intersect with path 0: {13, 19}.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "array", label: "path 1", values: [2, 3, 4], window: { from: 0, to: 1 } },
            {
              kind: "hash",
              label: "common (k = 2)",
              entries: [
                { key: "13", value: "[2, 3]", state: "found" },
                { key: "19", value: "[3, 4]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Path 2 → {13} survives",
          body:
            "Path 2 is [4, 0, 1, 2, 3], starting at [4, 0] = 20; each slide gives 1, then 7, then 13. Its set is {20, 1, 7, 13}, and intersecting leaves only 13 = [2, 3].\n\nThe intersection is non-empty, so exists(2) is True.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "array", label: "path 2", values: [4, 0, 1, 2, 3], window: { from: 3, to: 4 } },
            { kind: "calc", left: "7 × 5 − 1 × 25", op: "+", right: "3", result: "13" },
            {
              kind: "hash",
              label: "common (k = 2)",
              entries: [{ key: "13", value: "[2, 3]", state: "found" }],
            },
          ],
        },
        {
          title: "Length 3: intersection empty",
          body:
            "The success moved left to 3, so mid = (3 + 3) // 2 = 3. With power = 125: path 0 hashes to {7, 38, 69}, path 1 to {69}, but path 2 gives {101, 7, 38} - no value is shared by all three. exists(3) is False, so right = 2.",
          pseudoLine: 8,
          codeLine: 24,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "right", value: "3" },
                { name: "mid", value: "3", state: "active" },
                { name: "path 0", value: "{7, 38, 69}" },
                { name: "path 1", value: "{69}" },
                { name: "path 2", value: "{101, 7, 38}" },
                { name: "common", value: "∅", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "left > right → return 2",
          body:
            "left = 3 is now past right = 2, so the loop ends and `return right` gives the largest feasible length: 2.\n\nEach exists(k) check is O(total nodes) and there are O(log n) of them.",
          pseudoLine: 9,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "final k = 2",
              entries: [{ key: "13", value: "[2, 3] is shared", state: "found" }],
            },
            { kind: "answer", label: "return", value: "2", sub: "rolling hash + binary search" },
          ],
        },
      ],
    },
  ],
};
