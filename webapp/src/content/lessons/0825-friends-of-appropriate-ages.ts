import type { Lesson } from "../../lib/types";

export const friendsOfAppropriateAges: Lesson = {
  question: 825,
  statement:
    "`n` people are in a room, their ages given in `ages`. Person `x` will send a friend request to person `y` unless `y` is at most `0.5 * x + 7` (too young), `y` is older than `x` (too old), or `y` is over 100 while `x` is under 100. Return the total number of friend requests - a request from A to B and one from B to A are counted separately.",
  example: {
    input: "ages = [16,16]",
    output: "2",
    explanation:
      "0.5 * 16 + 7 = 15 < 16 and neither person is older, so each 16-year-old requests the other: 2 requests.",
  },
  tags: ["Array", "Counting", "Prefix Sum"],
  approaches: [
    {
      id: "every-pair",
      name: "Check every pair",
      tagline: "For each sender, test each receiver against the three rules.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in range(n):                 # sender",
        "    for j in range(n):             # receiver",
        "        if i == j: continue        # nobody friends themselves",
        "        x, y = ages[i], ages[j]",
        "        half = 0.5 * x + 7",
        "        if y <= half: continue     # rule 1: y is too young",
        "        if y > x: continue         # rule 2: y is too old",
        "        if y > 100 and x < 100: continue   # rule 3",
        "        requests += 1",
        "return requests",
      ],
      code: `def num_friend_requests(ages):
    requests = 0
    for i in range(len(ages)):
        for j in range(len(ages)):
            if i == j:
                continue
            x, y = ages[i], ages[j]
            half = 0.5 * x + 7
            if y <= half:
                continue
            if y > x:
                continue
            if y > 100 and x < 100:
                continue
            requests += 1
    return requests`,
      steps: [
        {
          title: "Every ordered pair: sender i, receiver j",
          body:
            "A request has a direction: 17 → 16 and 16 → 17 are two different pairs. The literal solution tries all `n × n` combinations with two nested loops.\n\nWith `n = 2` that is 4 pairs - two of them are a person with themselves. Pin `i = 0` as the sender and start `j = 0` as the receiver.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [16, 16],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "requests", value: "0" },
                { name: "n", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i == j → skip the self pair",
          body:
            "Sender and receiver are the same person, so there is nothing to send. `continue` jumps straight to the next `j`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [16, 16],
              states: { 0: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "i == j", value: "true → skip", state: "muted" }] },
          ],
        },
        {
          title: "j = 1: compute 0.5 × 16 + 7",
          body:
            "Now the pair is real: sender 16, receiver 16. Rule 1 needs `0.5 * x + 7`, so compute it first: `0.5 * 16 + 7 = 15`.\n\nOnly then can we ask whether the receiver is too young.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [16, 16],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "x = 16 → y = 16", tone: "amber" }],
            },
            { kind: "calc", left: "0.5 × 16", op: "+", right: "7", result: "15" },
          ],
        },
        {
          title: "16 ≤ 15? No → rule 1 passes",
          body:
            "Compare the receiver with the threshold: `16 <= 15` is false, so the receiver is **not** too young and this rule does not reject the pair.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [16, 16],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "y", value: "16" },
                { name: "half", value: "15" },
                { name: "y <= half", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "16 > 16? No → rule 2 passes",
          body:
            "The receiver may not be older than the sender: `16 > 16` is false. One rule left: the over-100 check.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [16, 16],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "y", value: "16" },
                { name: "x", value: "16" },
                { name: "y > x", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Nobody is over 100 → count it",
          body:
            "Rule 3 (`y > 100 and x < 100`) is false for these ages. All three rules passed, so `requests += 1` → 1.\n\nThe pair 0 → 1 is a friend request.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [16, 16],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "y > 100", value: "no" },
                { name: "requests", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1, j = 0: the mirror pair",
          body:
            "Swap roles: sender 16, receiver 16. The threshold is the same (`0.5 * 16 + 7 = 15`), `16 <= 15` is false and `16 > 16` is false - so this direction counts too: `requests = 2`.\n\nRequests are ordered, so both directions are counted separately.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [16, 16],
              states: { 0: "found", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "x = 16 → y = 16", tone: "amber" }],
            },
            { kind: "calc", left: "0.5 × 16", op: "+", right: "7", result: "15" },
            { kind: "vars", items: [{ name: "requests", value: "2", state: "found" }] },
          ],
        },
        {
          title: "j = 1 self pair → loops end",
          body:
            "The last combination is `i = 1, j = 1` - the same person again, skipped. All 4 pairs have been visited.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [16, 16],
              states: { 0: "visited", 1: "muted" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pairs checked", value: "4" },
                { name: "self pairs", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Both people can be friends with each other, so the brute force returns 2. It is correct, but it inspects every pair - O(n²) checks.\n\nWith 100,000 people that is 10 billion pairs, so we need to stop looking at people one by one.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [16, 16],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "both directions counted" },
          ],
        },
      ],
    },
    {
      id: "counter-of-ages",
      name: "Counter over ages",
      tagline: "People with the same age behave identically - count them once and multiply.",
      time: "O(a² + n), a = distinct ages",
      space: "O(a)",
      pseudocode: [
        "c = Counter(ages)                  # age -> how many people",
        "requests = 0",
        "for x in c:                        # sender age",
        "    for y in c:                    # receiver age",
        "        half = 0.5 * x + 7",
        "        if y <= half: continue     # rule 1",
        "        if y > x: continue         # rule 2",
        "        if y > 100 and x < 100: continue",
        "        same = 1 if x == y else 0",
        "        requests += c[x] * (c[y] - same)",
        "return requests",
      ],
      code: `from collections import Counter

def num_friend_requests(ages):
    c = Counter(ages)
    requests = 0
    for x in c:
        for y in c:
            if y <= 0.5 * x + 7:
                continue
            if y > x:
                continue
            if y > 100 and x < 100:
                continue
            same = 1 if x == y else 0
            requests += c[x] * (c[y] - same)
    return requests`,
      steps: [
        {
          title: "Group equal ages with a Counter",
          body:
            "Two people aged 16 behave identically, so there is no point in comparing them with everyone separately. `Counter(ages)` gives `{16: 2}`: two people, both 16.\n\nEvery rule depends only on the two **ages**, so one check per pair of ages is enough - then multiply by how many people share each age.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [16, 16],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "hash", label: "c", entries: [{ key: "16", value: "2 people", state: "new" }] },
            { kind: "vars", items: [{ name: "requests", value: "0" }] },
          ],
        },
        {
          title: "x = 16, y = 16: compute the threshold",
          body:
            "Loop over the **distinct ages**: sender age `x = 16`, receiver age `y = 16`. Compute rule 1's threshold first: `0.5 * 16 + 7 = 15`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "c", entries: [{ key: "16", value: "2", state: "active" }] },
            { kind: "calc", left: "0.5 × 16", op: "+", right: "7", result: "15" },
          ],
        },
        {
          title: "16 ≤ 15? No → rule 1 passes",
          body:
            "The receiver is not too young. Compare with the threshold we just computed: `16 <= 15` is false.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "c", entries: [{ key: "16", value: "2", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "y", value: "16" },
                { name: "half", value: "15" },
                { name: "y <= half", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "16 > 16? No → rule 2 passes",
          body:
            "The receiver is not older than the sender either. Rule 3 cannot fire here, so all 2 people aged 16 may request all 2 people aged 16.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "c", entries: [{ key: "16", value: "2", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "y > x", value: "16 > 16 → no", state: "found" },
                { name: "rule 3", value: "needs y > 100 → no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "same = 1: drop the person themselves",
          body:
            "`x == y`, so `same = 1`. Each of the 2 people can friend the other 1, not themselves.\n\nIf the ages were different, `same` would be 0 and nobody would be excluded.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "c", entries: [{ key: "16", value: "2", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "x == y", value: "true", state: "active" },
                { name: "same", value: "1", state: "new" },
                { name: "c[y] - same", value: "2 − 1 = 1" },
              ],
            },
          ],
        },
        {
          title: "requests += 2 × (2 − 1) = 2",
          body:
            "Multiply out: 2 senders × 1 receiver each = 2 requests. The whole age-pair was handled in one shot instead of 4 person-pairs.\n\nThere are no other distinct ages, so the loops end.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "requests += c[x] × (c[y] − same)",
              left: "2",
              op: "×",
              right: "1",
              result: "2",
              verdict: "match",
            },
            { kind: "vars", items: [{ name: "requests", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Same answer, far fewer checks: only pairs of **distinct ages** are compared, at most 120 × 120 of them. The multiplication by counts is the key idea the next approach pushes further.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "c (final)", entries: [{ key: "16", value: "2", state: "found" }] },
            { kind: "answer", label: "return", value: "2", sub: "O(a² + n) with a distinct ages" },
          ],
        },
      ],
    },
    {
      id: "bucket-prefix",
      name: "Age buckets + prefix sums",
      tagline: "Count people per age once, then answer each receiver with two prefix lookups.",
      time: "O(n + A), A = 121",
      space: "O(A)",
      pseudocode: [
        "count[a] = people aged a",
        "prefix[a] = people aged <= a",
        "for y, people in enumerate(count):    # receiver age",
        "    if people == 0: continue",
        "    high = min(120, 2*y - 15)         # x <= 2y - 15",
        "    if y <= high:",
        "        senders = prefix[high] - prefix[y - 1]",
        "        requests += people * (senders - 1)",
        "return requests",
      ],
      code: `def num_friend_requests(ages):
    count = [0] * 121
    for age in ages:
        count[age] += 1
    prefix = [0] * 121              # prefix[a] = people with age <= a
    for a in range(1, 121):
        prefix[a] = prefix[a - 1] + count[a]
    requests = 0
    for y, people in enumerate(count):
        if people == 0:
            continue
        high = min(120, 2 * y - 15)     # x < 2y - 14
        if y <= high:
            senders = prefix[high] - prefix[y - 1]
            requests += people * (senders - 1)
    return requests`,
      steps: [
        {
          title: "Bucket the ages: [20,30,100,110,120]",
          body:
            "Here is the second official example, which exercises the over-100 rule. First just count how many people have each age - a bucket per age from 0 to 120.\n\nOnly 5 of the 121 buckets are non-zero, but that tiny table now describes the whole room.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "ages",
              values: [20, 30, 100, 110, 120],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "20", value: "1", state: "new" },
                { key: "30", value: "1", state: "new" },
                { key: "100", value: "1", state: "new" },
                { key: "110", value: "1", state: "new" },
                { key: "120", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Prefix sums: people up to each age",
          body:
            "`prefix[a]` adds every bucket up to `a`, so it answers “how many people are at most a?” in O(1).\n\nWith it, any age range `[low, high]` is just `prefix[high] - prefix[low - 1]` - no scanning.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "prefix[a] = people aged ≤ a",
              rows: [
                ["0 – 19", "0"],
                ["20 – 29", "1"],
                ["30 – 99", "2"],
                ["100 – 109", "3"],
                ["110 – 119", "4"],
                ["120", "5"],
              ],
              caption: "each band shows the value of prefix[a] inside it",
            },
          ],
        },
        {
          title: "y = 20: how old may senders be?",
          body:
            "A sender `x` must satisfy `y > 0.5x + 7`, i.e. `x < 2y - 14`, or `x <= 2y - 15` for integers. The receiver must also not be older: `x >= y`.\n\nFor `y = 20`: `high = 2 * 20 - 15 = 25`, so senders are in `[20, 25]`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              left: "2 × 20",
              op: "−",
              right: "15",
              result: "25",
            },
            { kind: "vars", items: [{ name: "range of x", value: "[20, 25]" }] },
          ],
        },
        {
          title: "y = 20: senders = P(25) − P(19) = 1",
          body:
            "Look up both ends of the range: `prefix[25] = 1` (the 20-year-old) and `prefix[19] = 0`. So 1 person may send to a 20-year-old - themselves.\n\n`requests += 1 * (1 - 1) = 0`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "prefix lookups",
              entries: [
                { key: "P(25)", value: "1", state: "active" },
                { key: "P(19)", value: "0", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "senders", value: "1 − 0 = 1" },
                { name: "requests", value: "1 × (1 − 1) = 0" },
              ],
            },
          ],
        },
        {
          title: "y = 30: senders = P(45) − P(29) = 1",
          body:
            "`high = 2 * 30 - 15 = 45`. `prefix[45] = 2` (ages 20 and 30), `prefix[29] = 1` (just 20) - so again only the receiver themselves: 1 × (1 − 1) = 0 requests.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "2 × 30", op: "−", right: "15", result: "45" },
            {
              kind: "hash",
              label: "prefix lookups",
              entries: [
                { key: "P(45)", value: "2", state: "active" },
                { key: "P(29)", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "requests", value: "0 + 1 × (1 − 1) = 0" }] },
          ],
        },
        {
          title: "y = 100: clamp high to 120 → 2 requests",
          body:
            "`2 * 100 - 15 = 185` is past the maximum age, so `min(120, 185) = 120`. Senders are in `[100, 120]`.\n\n`prefix[120] - prefix[99] = 5 - 2 = 3` people (100, 110, 120), minus the receiver themselves: `1 × (3 − 1) = 2` requests (110 → 100 and 120 → 100).",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "2 × 100",
              op: "−",
              right: "15",
              result: "185",
              verdict: "too-big",
              verdictText: "beyond 120 → clamp to 120",
            },
            {
              kind: "hash",
              label: "prefix lookups",
              entries: [
                { key: "P(120)", value: "5", state: "active" },
                { key: "P(99)", value: "2", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "senders", value: "5 − 2 = 3" },
                { name: "requests", value: "0 + 2 = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "y = 110: senders = P(120) − P(109) = 2",
          body:
            "`high` clamps to 120 again. `prefix[120] - prefix[109] = 5 - 3 = 2` (110 and 120), minus self → 1 request (120 → 110). `requests` becomes 3.\n\nThis is where rule 3 hides: since `x >= y = 110`, every sender is automatically over 100, so the “y over 100, x under 100” ban can never fire.",
          pseudoLine: 8,
          codeLine: 15,
          note: {
            kind: "tip",
            title: "Rule 3 comes for free",
            text: "If y > 100 and x >= y then x > 100 too - the prefix range [y, high] already excludes every under-100 sender.",
          },
          visual: [
            {
              kind: "calc",
              left: "2 × 110",
              op: "−",
              right: "15",
              result: "205",
              verdict: "too-big",
              verdictText: "clamp to 120",
            },
            {
              kind: "hash",
              label: "prefix lookups",
              entries: [
                { key: "P(120)", value: "5", state: "active" },
                { key: "P(109)", value: "3", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "requests", value: "2 + 1 = 3", state: "found" }] },
          ],
        },
        {
          title: "y = 120: senders = P(120) − P(119) = 1",
          body:
            "Only the 120-year-old is in `[120, 120]`: `5 - 4 = 1`, minus self → 0 requests. Every receiver has now been processed in O(1).",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "2 × 120", op: "−", right: "15", result: "225", verdict: "too-big", verdictText: "clamp to 120" },
            {
              kind: "hash",
              label: "prefix lookups",
              entries: [
                { key: "P(120)", value: "5", state: "active" },
                { key: "P(119)", value: "4", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "requests", value: "3 + 0 = 3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Building the buckets costs O(n), the prefix pass O(121), and each of the 121 possible ages is answered in O(1) - O(n + A) overall, independent of how people are paired up.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "count (final)",
              entries: [
                { key: "20", value: "1" },
                { key: "30", value: "1" },
                { key: "100", value: "1" },
                { key: "110", value: "1" },
                { key: "120", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "120 → 110, 120 → 100, 110 → 100" },
          ],
        },
      ],
    },
  ],
};
