import type { Lesson } from "../../lib/types";

export const groupThePeople: Lesson = {
  question: 1282,
  statement:
    "There are `n` people, indexed from 0 to n-1. `groupSizes[i]` is the size of the group person `i` belongs to. Return a list of groups - each a list of person indexes - so that every person appears in exactly one group, and every group has exactly as many members as they asked for.",
  example: {
    input: "groupSizes = [3, 3, 3, 3, 3, 1, 3]",
    output: "[[5], [0, 1, 2], [3, 4, 6]]",
    explanation:
      "Person 5 asked for a group of 1; the other six people asked for groups of 3. Any valid grouping is accepted.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force scan",
      tagline: "Fill one group at a time by scanning the whole array for matching people.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "used = [False] * n",
        "result = []",
        "for p in 0..n-1:",
        "    if used[p]: continue",
        "    size = groupSizes[p]",
        "    group = [p]; used[p] = True",
        "    q = 0",
        "    while len(group) < size:",
        "        if q is unused and groupSizes[q] == size:",
        "            group.append(q); used[q] = True",
        "        q += 1",
        "    result.append(group)",
        "return result",
      ],
      code: `def group_the_people(groupSizes):
    n = len(groupSizes)
    used = [False] * n
    result = []
    for p in range(n):
        if used[p]:
            continue
        size = groupSizes[p]
        group = [p]
        used[p] = True
        q = 0
        while len(group) < size:
            if not used[q] and groupSizes[q] == size:
                group.append(q)
                used[q] = True
            q += 1
        result.append(group)
    return result`,
      steps: [
        {
          title: "Person 0 is unused → size 3",
          body:
            "The outer loop walks people in order. Person 0 has no group yet, so we read their requested size: `groupSizes[0] = 3`.\n\nEvery group we open for them must end up with exactly 3 people.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "active" },
              pointers: [{ name: "p", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "p", value: "0" },
                { name: "size", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Open a group with [0]",
          body:
            "Start the group with person 0 and mark them as placed: `group = [0]`, `used[0] = True`.\n\nTwo seats remain, so we begin scanning `q = 0, 1, 2, ...` for more people who asked for size 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "found" },
              pointers: [{ name: "p", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "group", value: "[0]" },
                { name: "need", value: "2 more" },
              ],
            },
          ],
        },
        {
          title: "q = 1 matches → add them",
          body:
            "Scan `q` from 0: person 0 is already used, skip. Person 1 is free and also wants size 3 - the condition passes, so add them.\n\n`group = [0, 1]`, one seat left.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "group", value: "[0, 1]" },
                { name: "need", value: "1 more" },
              ],
            },
          ],
        },
        {
          title: "q = 2 completes the group",
          body:
            "Person 2 is free with size 3 → add them. The group now holds 3 people, so `len(group) = 3` and `size = 3`.\n\nThe while condition is no longer true and the scan stops.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "p", index: 0 },
                { name: "q", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "while len(group) < size",
              left: "3",
              op: "=",
              right: "3",
              result: "full",
              verdict: "match",
              verdictText: "group complete - stop scanning",
            },
          ],
        },
        {
          title: "Save group [0, 1, 2]",
          body:
            "Append the finished group to `result`. The outer loop resumes: people 1 and 2 are skipped because they are used, and person 3 becomes the next `p`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "p", index: 3 }],
            },
            {
              kind: "hash",
              label: "result",
              entries: [{ key: "group 1", value: "[0, 1, 2]", state: "new" }],
            },
          ],
        },
        {
          title: "Person 3 opens another group",
          body:
            "`p = 3` is free and `groupSizes[3] = 3` again. Open `group = [3]`, mark 3 as used, and restart the scan at `q = 0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "p", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "group", value: "[3]" },
                { name: "size", value: "3" },
              ],
            },
          ],
        },
        {
          title: "q = 4 joins, q = 5 is skipped",
          body:
            "The scan adds person 4 (size 3), then reaches person 5, whose size is 1. We compute `1 ≠ 3`, so 5 cannot join this group and `q` simply moves on.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "muted" },
              pointers: [
                { name: "p", index: 3 },
                { name: "q", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "groupSizes[5] vs size",
              left: "1",
              op: "≠",
              right: "3",
              result: "skip",
            },
            { kind: "vars", items: [{ name: "group", value: "[3, 4]" }] },
          ],
        },
        {
          title: "q = 6 fills [3, 4, 6]",
          body:
            "Person 6 is free with size 3 → add. The second group reaches 3 members, so the scan stops again.\n\nNotice how many cells the scan touched just to find three matching people - that repetition is what the brute force pays for.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "out", 6: "found" },
              pointers: [{ name: "p", index: 3 }],
            },
            {
              kind: "calc",
              label: "while len(group) < size",
              left: "3",
              op: "=",
              right: "3",
              result: "full",
              verdict: "match",
            },
          ],
        },
        {
          title: "Save the second group",
          body:
            "`result` now holds two groups. The loop moves on to person 5 - the only person still unused.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 6: "visited", 5: "active" },
              pointers: [{ name: "p", index: 5 }],
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "group 1", value: "[0, 1, 2]" },
                { key: "group 2", value: "[3, 4, 6]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Person 5 needs a group of 1",
          body:
            "`p = 5`, size 1. Open `group = [5]` - and `len(group) = 1` already equals `size = 1`, so the while loop never runs.\n\nA group of one is complete the moment it starts.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "found", 6: "visited" },
              pointers: [{ name: "p", index: 5 }],
            },
            {
              kind: "calc",
              label: "while len(group) < size",
              left: "1",
              op: "=",
              right: "1",
              result: "full",
              verdict: "match",
            },
          ],
        },
        {
          title: "Return all three groups",
          body:
            "Append `[5]` and return. Every person was placed exactly once: `[[0, 1, 2], [3, 4, 6], [5]]`.\n\nThe order differs from LeetCode's sample output, but any valid grouping is accepted.",
          pseudoLine: 13,
          codeLine: 18,
          note: {
            kind: "warn",
            title: "Why this is slow",
            text: "Each new group rescans the array from q = 0. With n people that is roughly n²/2 checks in the worst case - for n = 10,000, tens of millions of comparisons.",
          },
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "group 1", value: "[0, 1, 2]" },
                { key: "group 2", value: "[3, 4, 6]" },
                { key: "group 3", value: "[5]", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[0, 1, 2], [3, 4, 6], [5]]",
              sub: "O(n²) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "sort-chunk",
      name: "Sort + chunk",
      tagline: "Sort people by group size, then cut the sorted line into chunks of that size.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "pairs = sorted((size, person) for each person)",
        "result = []",
        "i = 0",
        "while i < len(pairs):",
        "    size = pairs[i][0]",
        "    group = persons in pairs[i : i+size]",
        "    result.append(group)",
        "    i += size",
        "return result",
      ],
      code: `def group_the_people(groupSizes):
    pairs = sorted((size, i) for i, size in enumerate(groupSizes))
    result = []
    i = 0
    while i < len(pairs):
        size = pairs[i][0]
        group = [p for _, p in pairs[i:i + size]]
        result.append(group)
        i += size
    return result`,
      steps: [
        {
          title: "Pair and sort: size first",
          body:
            "Build `(size, person)` pairs and sort them: `(1,5) (3,0) (3,1) (3,2) (3,3) (3,4) (3,6)`.\n\nNow every group is a **contiguous block**: all people who want the same size sit next to each other. The cell value is the size, the small label is the person.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sorted pairs · value = size",
              values: [1, 3, 3, 3, 3, 3, 3],
              indexLabels: [5, 0, 1, 2, 3, 4, 6],
              caption: "small index under each cell = original person",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "i", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 → size = 1",
          body:
            "Start at the front of the sorted line. The first pair is `(1, 5)`, so `size = 1`.\n\nThe next `size` people starting at `i` already form a complete group.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted pairs · value = size",
              values: [1, 3, 3, 3, 3, 3, 3],
              indexLabels: [5, 0, 1, 2, 3, 4, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "size", value: "1" }] },
          ],
        },
        {
          title: "Slice 1 person → [5]",
          body:
            "Take `pairs[0 : 0+1]` and keep only the person ids: `group = [5]`. The window on the array shows exactly which cells were cut.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted pairs · value = size",
              values: [1, 3, 3, 3, 3, 3, 3],
              indexLabels: [5, 0, 1, 2, 3, 4, 6],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "group", value: "[5]" }] },
          ],
        },
        {
          title: "Save [5], jump i to 1",
          body:
            "Append the group, then `i += size` skips past the cells we just consumed. The cursor lands on the first size-3 person.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [{ key: "group 1", value: "[5]", state: "new" }],
            },
            {
              kind: "array",
              label: "sorted pairs · value = size",
              values: [1, 3, 3, 3, 3, 3, 3],
              indexLabels: [5, 0, 1, 2, 3, 4, 6],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
          ],
        },
        {
          title: "i = 1 → size = 3",
          body:
            "`pairs[1] = (3, 0)`, so `size = 3`. The next three cells - indexes 1, 2, 3 - will be the next group.\n\nThe window previews that slice before we take it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted pairs · value = size",
              values: [1, 3, 3, 3, 3, 3, 3],
              indexLabels: [5, 0, 1, 2, 3, 4, 6],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
            },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "size", value: "3" }] },
          ],
        },
        {
          title: "Slice 3 people → [0, 1, 2]",
          body:
            "Cut `pairs[1 : 4]`: the sizes are all 3, and the person ids are `[0, 1, 2]` - exactly a valid group of three.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted pairs · value = size",
              values: [1, 3, 3, 3, 3, 3, 3],
              indexLabels: [5, 0, 1, 2, 3, 4, 6],
              states: { 0: "visited", 1: "found", 2: "found", 3: "found" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 1, to: 3 },
            },
            { kind: "vars", items: [{ name: "group", value: "[0, 1, 2]" }] },
          ],
        },
        {
          title: "Save it, i jumps to 4",
          body:
            "`result = [[5], [0, 1, 2]]` and `i = 1 + 3 = 4`. One chunk of three consumed.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "group 1", value: "[5]" },
                { key: "group 2", value: "[0, 1, 2]", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "sorted pairs · value = size",
              values: [1, 3, 3, 3, 3, 3, 3],
              indexLabels: [5, 0, 1, 2, 3, 4, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
          ],
        },
        {
          title: "i = 4 → last chunk [3, 4, 6]",
          body:
            "`size = pairs[4][0] = 3` again, so take `pairs[4 : 7]` - the last three cells. Their people are `[3, 4, 6]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sorted pairs · value = size",
              values: [1, 3, 3, 3, 3, 3, 3],
              indexLabels: [5, 0, 1, 2, 3, 4, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "found", 6: "found" },
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 6 },
            },
            { kind: "vars", items: [{ name: "group", value: "[3, 4, 6]" }] },
          ],
        },
        {
          title: "i = 7 → return three groups",
          body:
            "Save the last group and advance: `i = 4 + 3 = 7`, which is not `< len(pairs)`, so the loop ends.\n\nSorting did all the hard work - after it, grouping is just slicing.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Where the time goes",
            text: "The sort is O(n log n); the slicing loop is O(n) because i only moves forward. Space is O(n) for the sorted pairs.",
          },
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "group 1", value: "[5]" },
                { key: "group 2", value: "[0, 1, 2]" },
                { key: "group 3", value: "[3, 4, 6]", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "[[5], [0, 1, 2], [3, 4, 6]]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "bucket-flush",
      name: "Bucket + flush",
      tagline: "Queue people by group size and emit a bucket the moment it fills.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "groups = {}                # size -> waiting people",
        "result = []",
        "for i, size in enumerate(groupSizes):",
        "    groups.setdefault(size, []).append(i)",
        "    if len(groups[size]) == size:",
        "        result.append(groups.pop(size))",
        "return result",
      ],
      code: `def group_the_people(groupSizes):
    groups = {}              # size -> people waiting
    result = []
    for i, size in enumerate(groupSizes):
        groups.setdefault(size, []).append(i)
        if len(groups[size]) == size:
            result.append(groups.pop(size))
    return result`,
      steps: [
        {
          title: "Two empty containers",
          body:
            "`groups` maps a group size to the people waiting for that size. `result` collects finished groups.\n\nBoth start empty; the loop is about to read person 0, whose size is 3.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "groups", entries: [], emptyHint: "no buckets yet" },
            { kind: "hash", label: "result", entries: [], emptyHint: "no groups yet" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "size", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 0, 1 → bucket 3 = [0, 1]",
          body:
            "Person 0 is appended to `groups[3]`, then person 1. After each append we check the length: `2 ≠ 3`, so nobody is moved out yet.\n\nEach person is touched exactly once - no rescanning.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "3", value: "[0, 1]", state: "active" }] },
            { kind: "calc", left: "2", op: "≠", right: "3", result: "keep waiting" },
          ],
        },
        {
          title: "i = 2 → bucket reaches 3",
          body:
            "Append person 2: `groups[3] = [0, 1, 2]`. This time `len = 3` and `size = 3` - compute the comparison before acting.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "3", value: "[0, 1, 2]", state: "active" }] },
            {
              kind: "calc",
              left: "3",
              op: "=",
              right: "3",
              result: "full",
              verdict: "match",
              verdictText: "flush this bucket",
            },
          ],
        },
        {
          title: "Flush bucket 3",
          body:
            "The bucket is full, so `result.append(groups.pop(3))`: the whole bucket moves to the result and disappears from `groups`.\n\nPopping is the key - the size-3 bucket is reset for the next batch.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [],
              emptyHint: "bucket 3 popped",
            },
            {
              kind: "hash",
              label: "result",
              entries: [{ key: "group 1", value: "[0, 1, 2]", state: "new" }],
            },
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "i = 3, 4 → refill bucket 3",
          body:
            "The next two people also want size 3, so they land in the same freshly emptied bucket: `groups[3] = [3, 4]`.\n\n`2 ≠ 3`, so it keeps waiting.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "3", value: "[3, 4]", state: "active" }] },
          ],
        },
        {
          title: "i = 5 → size 1 fills instantly",
          body:
            "Person 5 wants size 1: `groups[1] = [5]`. Compute the check: `1 = 1`, already full.\n\nA size-1 bucket never waits.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "3", value: "[3, 4]" },
                { key: "1", value: "[5]", state: "active" },
              ],
            },
            { kind: "calc", left: "1", op: "=", right: "1", result: "full", verdict: "match" },
          ],
        },
        {
          title: "Flush bucket 1",
          body:
            "Pop the size-1 bucket into `result`. Only bucket 3 remains, still holding two people.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "groups", entries: [{ key: "3", value: "[3, 4]" }] },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "group 1", value: "[0, 1, 2]" },
                { key: "group 2", value: "[5]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 6 → bucket 3 fills again",
          body:
            "The last person has size 3, so `groups[3] = [3, 4, 6]`. Compute: `3 = 3` → full.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "groupSizes",
              values: [3, 3, 3, 3, 3, 1, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found", 5: "visited", 6: "found" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "hash", label: "groups", entries: [{ key: "3", value: "[3, 4, 6]", state: "active" }] },
            { kind: "calc", left: "3", op: "=", right: "3", result: "full", verdict: "match" },
          ],
        },
        {
          title: "Flush the last bucket",
          body:
            "Pop it: `result = [[0, 1, 2], [5], [3, 4, 6]]`. `groups` is empty again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "groups", entries: [], emptyHint: "all buckets flushed" },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "group 1", value: "[0, 1, 2]" },
                { key: "group 2", value: "[5]" },
                { key: "group 3", value: "[3, 4, 6]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the three groups",
          body:
            "The loop is over, so return `result`. Every person was appended once and popped at most once: **O(n)** time.\n\nThe bucket sizes never exceed their group size, so extra space is at most O(n).",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "You must look at every person at least once, so O(n) is a lower bound - and this solution matches it with a single pass.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[[0, 1, 2], [5], [3, 4, 6]]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
