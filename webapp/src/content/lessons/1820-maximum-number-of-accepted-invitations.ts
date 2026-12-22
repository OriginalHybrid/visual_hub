import type { Lesson } from "../../lib/types";

export const maximumNumberOfAcceptedInvitations: Lesson = {
  question: 1820,
  statement:
    "There are `m` boys and `n` girls at a party. `grid[i][j] == 1` means boy `i` can invite girl `j`. A boy can invite at most one girl, and a girl can accept at most one invitation. Return the maximum possible number of accepted invitations.",
  example: {
    input: "grid = [[1,1,1],[1,0,1],[0,0,1]]",
    output: "3",
    explanation:
      "Boy 0 invites girl 1, boy 1 invites girl 0 and boy 2 invites girl 2 - three accepted invitations.",
  },
  tags: ["Array", "Matrix", "Graph", "Bipartite Matching"],
  approaches: [
    {
      id: "greedy-first-free",
      name: "Greedy: first free girl",
      tagline: "Every boy grabs the first girl who is still free - fast, but it commits too early.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "match = {}                  # girl -> boy",
        "for boy in range(m):",
        "    for girl in range(n):",
        "        if grid[boy][girl] and girl not in match:",
        "            match[girl] = boy",
        "            break",
        "return len(match)",
      ],
      code: `def maximum_invitations(grid):
    match = {}                      # girl -> boy
    for boy in range(len(grid)):
        for girl in range(len(grid[0])):
            if grid[boy][girl] and girl not in match:
                match[girl] = boy
                break
    return len(match)`,
      steps: [
        {
          title: "An empty matching",
          body:
            "A matching is a set of boy-girl pairs where nobody appears twice. `match` stores it as girl → boy.\n\nGreedy starts empty and walks the boys in order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "grid · rows = boys, columns = girls",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              caption: "1 = the boy can invite the girl",
            },
            { kind: "hash", label: "match (girl → boy)", entries: [], emptyHint: "nobody matched yet" },
            { kind: "vars", items: [{ name: "accepted", value: "0" }] },
          ],
        },
        {
          title: "Boy 0 takes girl 0",
          body:
            "Boy 0 scans his row from the left. `grid[0][0] = 1` and girl 0 is free, so he invites her: `match[0] = 0`, then `break`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,0": "found" },
            },
            { kind: "hash", label: "match (girl → boy)", entries: [{ key: "girl 0", value: "boy 0", state: "new" }] },
            { kind: "vars", items: [{ name: "accepted", value: "1" }] },
          ],
        },
        {
          title: "Boy 1 wants girl 0 too",
          body:
            "`grid[1][0] = 1`, but `girl 0` is already in `match`. Greedy accepts the conflict and moves on - it never asks boy 0 to switch.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,0": "found", "1,0": "compare", "1,1": "muted" },
            },
            { kind: "hash", label: "match (girl → boy)", entries: [{ key: "girl 0", value: "boy 0" }] },
            {
              kind: "vars",
              items: [
                { name: "accepted", value: "1" },
                { name: "girl 0", value: "taken by boy 0" },
              ],
            },
          ],
        },
        {
          title: "Boy 1 settles for girl 2",
          body: "Girl 1 is skipped (`grid[1][1] = 0`), girl 2 is free → `match[2] = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,0": "found", "1,0": "muted", "1,1": "muted", "1,2": "found" },
            },
            {
              kind: "hash",
              label: "match (girl → boy)",
              entries: [
                { key: "girl 0", value: "boy 0" },
                { key: "girl 2", value: "boy 1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "accepted", value: "2" }] },
          ],
        },
        {
          title: "Boy 2 is stranded",
          body:
            "Boy 2 can only invite girl 2, and she now belongs to boy 1. No free girl in his row, so the `if` never fires and his loop ends without a match.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: {
                "0,0": "found",
                "1,0": "muted",
                "1,1": "muted",
                "1,2": "found",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "compare",
              },
            },
            {
              kind: "hash",
              label: "match (girl → boy)",
              entries: [
                { key: "girl 0", value: "boy 0" },
                { key: "girl 2", value: "boy 1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "accepted", value: "2" },
                { name: "boy 2", value: "no free girl" },
              ],
            },
          ],
        },
        {
          title: "Greedy returns 2 - but 3 is possible",
          body:
            "`len(match) = 2`. Yet the highlighted assignment gives 3: boy 0 → girl 1, boy 1 → girl 0, boy 2 → girl 2.\n\nGreedy made an irreversible choice at the start. A matching algorithm has to be able to *reassign* - that is an augmenting path.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "2,2": "found", "0,0": "muted", "1,2": "muted" },
              caption: "the matching greedy missed",
            },
            { kind: "answer", label: "greedy returns", value: "2", sub: "the true maximum is 3" },
          ],
        },
      ],
    },
    {
      id: "augmenting-path",
      name: "Augmenting paths (Kuhn)",
      tagline: "If a boy's girl is taken, ask her partner to move - flip the chain and the matching grows.",
      time: "O(m² · n)",
      space: "O(n)",
      pseudocode: [
        "match = {}                      # girl -> boy",
        "def augment(boy, seen):",
        "    for girl in range(n):",
        "        if grid[boy][girl] and girl not in seen:",
        "            seen.add(girl)",
        "            if girl not in match or augment(match[girl], seen):",
        "                match[girl] = boy",
        "                return True",
        "    return False",
        "count = 0",
        "for boy in range(m):",
        "    if augment(boy, set()):",
        "        count += 1",
        "return count",
      ],
      code: `def maximum_invitations(grid):
    match = {}                      # girl -> boy

    def augment(boy, seen):
        for girl in range(len(grid[0])):
            if grid[boy][girl] and girl not in seen:
                seen.add(girl)
                if girl not in match or augment(match[girl], seen):
                    match[girl] = boy
                    return True
        return False

    count = 0
    for boy in range(len(grid)):
        if augment(boy, set()):
            count += 1
    return count`,
      steps: [
        {
          title: "Same matching, but with a rescue plan",
          body:
            "`match` and `count` are the same, but now every boy runs `augment`: a depth-first search for a free girl. If a girl is taken, her partner is asked to move - recursively.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
            },
            { kind: "hash", label: "match (girl → boy)", entries: [], emptyHint: "nobody matched yet" },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "augment(0): girl 0 is free",
          body:
            "Boy 0 tries girl 0. She is not in `match`, so the first half of line 8 is true and we assign `match[0] = 0`.\n\n`augment` returns True, so `count` becomes 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "augment(0)", args: "seen = {}", state: "active" }] },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,0": "found" },
            },
            { kind: "hash", label: "match (girl → boy)", entries: [{ key: "girl 0", value: "boy 0", state: "new" }] },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "augment(1): girl 0 is taken → recurse",
          body:
            "Boy 1 also starts at girl 0. She is matched to boy 0, so the second half of the condition runs: `augment(match[0], seen)` = `augment(0, seen)`.\n\nCan boy 0 find somewhere else? The call stack now holds both searches.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "augment(0)", args: "boy=0, seen={0}", state: "active" },
                { name: "augment(1)", args: "boy=1, seen={0}", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,0": "active", "1,0": "compare" },
            },
            { kind: "hash", label: "match (girl → boy)", entries: [{ key: "girl 0", value: "boy 0" }] },
            { kind: "vars", items: [{ name: "seen", value: "{0}" }] },
          ],
        },
        {
          title: "Boy 0 moves to girl 1",
          body:
            "Inside the recursive call, girl 0 is skipped (`girl not in seen` fails). Girl 1 is free, so `match[1] = 0` - boy 0 now points at girl 1.\n\nFor a moment girl 0 still points at boy 0 too: the reassignment is only half done.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "augment(0)", args: "boy=0, seen={0,1}", state: "active" },
                { name: "augment(1)", args: "boy=1, seen={0}", state: "waiting" },
              ],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,0": "muted", "0,1": "found" },
            },
            {
              kind: "hash",
              label: "match (girl → boy)",
              entries: [
                { key: "girl 0", value: "boy 0" },
                { key: "girl 1", value: "boy 0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Unwind: girl 0 becomes boy 1's",
          body:
            "`augment(0)` returned True, so `augment(1)` finishes its own assignment: `match[0] = 1`. The chain flipped - boy 1 got girl 0 because boy 0 moved to girl 1.\n\nNobody was unmatched: the matching grew by one. `count = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "augment(1)", args: "boy=1, seen={0}", state: "returning" }],
            },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "0,0": "out" },
            },
            {
              kind: "hash",
              label: "match (girl → boy)",
              entries: [
                { key: "girl 0", value: "boy 1", state: "new" },
                { key: "girl 1", value: "boy 0" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "augment(2): girl 2 is free",
          body:
            "Boy 2 can only invite girl 2, and she is unmatched - no recursion needed, `match[2] = 2`, and `count` reaches 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "augment(2)", args: "seen = {}", state: "active" }] },
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "2,2": "found" },
            },
            {
              kind: "hash",
              label: "match (girl → boy)",
              entries: [
                { key: "girl 0", value: "boy 1" },
                { key: "girl 1", value: "boy 0" },
                { key: "girl 2", value: "boy 2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Every boy is matched, so 3 is the maximum. The `seen` set keeps each search to O(m·n) - each girl is tried once per call - and m searches give O(m²·n).",
          pseudoLine: 14,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why the chain is safe",
            text:
              "Every flip keeps every girl matched exactly once: the recursion only moves a partner to a different girl before claiming the old one.",
          },
          visual: [
            {
              kind: "matrix",
              label: "grid",
              rows: [
                [1, 1, 1],
                [1, 0, 1],
                [0, 0, 1],
              ],
              states: { "0,1": "found", "1,0": "found", "2,2": "found" },
              caption: "a maximum matching",
            },
            { kind: "answer", label: "return", value: "3", sub: "all 3 boys matched" },
          ],
        },
      ],
    },
  ],
};
