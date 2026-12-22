import type { Lesson } from "../../lib/types";

export const substringsOfSizeThree: Lesson = {
  question: 1876,
  statement:
    "A substring of length 3 is **good** when its three characters are all distinct. Given a string `s`, return the number of good substrings of length 3.",
  example: {
    input: 's = "xyzzaz"',
    output: "1",
    explanation:
      'The four length-3 substrings are "xyz", "yzz", "zza" and "zaz" - only "xyz" has three distinct characters.',
  },
  tags: ["String", "Sliding Window"],
  approaches: [
    {
      id: "brute-force-slices",
      name: "Brute force: slice + set",
      tagline: "Take every 3-character slice and let a set tell you how many distinct letters it has.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for i from 0 to len(s) - 3:",
        "    window = s[i : i+3]",
        "    if len(set(window)) == 3:",
        "        result += 1",
        "return result",
      ],
      code: `def count_good_substrings(s):
    result = 0
    for i in range(len(s) - 2):
        window = s[i:i + 3]
        if len(set(window)) == 3:
            result += 1
    return result`,
      steps: [
        {
          title: "Start the first window",
          body:
            "`result` starts at 0, and the loop takes `i = 0` - the first possible start index. The window covers `s[0:3]`, the first three characters.\n\nWith `len(s) = 6` there are `6 - 2 = 4` windows to check.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "result", value: "0" },
                { name: "windows", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Slice out xyz",
          body:
            "The slice `s[0:3]` copies the first three characters into `window`.\n\nNothing is compared yet - we just grabbed the characters.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "window", value: "xyz" }] },
          ],
        },
        {
          title: "The set has size 3",
          body:
            "`set(window)` collapses duplicates, and x, y, z are all different, so the set keeps three entries.\n\n`len(...) = 3` - every character in this window is distinct.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 0, to: 2 },
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "set(window)", value: "{x, y, z}" },
                { name: "len", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Size 3 → count it",
          body:
            "The condition `len(set(window)) == 3` is true, so `result += 1` makes `result = 1`.\n\nOne window down, three to go.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 0, to: 2 },
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1 · window yzz",
          body:
            "Slide right: `s[1:4]` is y, z, z. The set is `{y, z}` - the double z collapses into one entry.\n\n`len = 2 ≠ 3`, so this window is not counted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 1, to: 3 },
              states: { 1: "active", 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: "yzz" },
                { name: "set(window)", value: "{y, z}" },
                { name: "len", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · window zza",
          body:
            "`s[2:5]` is z, z, a, so the set is `{z, a}` - length 2 again.\n\nStill no count.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 2, to: 4 },
              states: { 2: "active", 3: "active", 4: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: "zza" },
                { name: "set(window)", value: "{z, a}" },
                { name: "len", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · window zaz",
          body:
            "The last window `s[3:6]` is z, a, z - the set is `{z, a}`, length 2.\n\nNo count, and the loop is done.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 3, to: 5 },
              states: { 3: "active", 4: "active", 5: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "window", value: "zaz" },
                { name: "set(window)", value: "{z, a}" },
                { name: "len", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "All four windows were checked and exactly one qualified. Return `result = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: 'only "xyz" has three distinct characters',
            },
          ],
        },
      ],
    },
    {
      id: "pairwise-compares",
      name: "Pairwise comparisons",
      tagline: "Drop the set: three characters are distinct exactly when all three pairs differ.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "for i from 0 to len(s) - 3:",
        "    a, b, c = s[i], s[i+1], s[i+2]",
        "    if a != b and a != c and b != c:",
        "        result += 1",
        "return result",
      ],
      code: `def count_good_substrings(s):
    result = 0
    for i in range(len(s) - 2):
        a, b, c = s[i], s[i + 1], s[i + 2]
        if a != b and a != c and b != c:
            result += 1
    return result`,
      steps: [
        {
          title: "i = 0 · read three characters",
          body:
            "Instead of building a set, just name the three characters `a`, `b`, `c`.\n\nAt `i = 0`: `a = x`, `b = y`, `c = z`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
                { name: "c", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "x" },
                { name: "b", value: "y" },
                { name: "c", value: "z" },
              ],
            },
          ],
        },
        {
          title: "Check all three pairs",
          body:
            "Three characters are distinct only when **every pair** differs: `a ≠ b`, `a ≠ c` and `b ≠ c`.\n\n`x ≠ y`, `x ≠ z`, `y ≠ z` - all three are true.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "compare" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
                { name: "c", index: 2, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a ≠ b", value: "x ≠ y · true", state: "found" },
                { name: "a ≠ c", value: "x ≠ z · true", state: "found" },
                { name: "b ≠ c", value: "y ≠ z · true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All true → count",
          body:
            "The `and` chain is true, so `result` becomes 1. The loop then advances to `i = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Careful with chained comparisons",
            text: "Python's a != b != c means (a != b) and (b != c) - it never checks a != c. All three pairs must be written out.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
                { name: "c", index: 2, tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1 · repeated z",
          body:
            "`a = y`, `b = z`, `c = z`. The pair `b ≠ c` is `z = z` - false.\n\nOne false pair is enough: this window is not counted.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              states: { 1: "compare", 2: "compare", 3: "compare" },
              pointers: [
                { name: "a", index: 1 },
                { name: "b", index: 2, tone: "mint" },
                { name: "c", index: 3, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a ≠ b", value: "y ≠ z · true", state: "found" },
                { name: "a ≠ c", value: "y ≠ z · true", state: "found" },
                { name: "b ≠ c", value: "z = z · false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · a equals b",
          body:
            "`a = z`, `b = z`, `c = a`. The very first check `a ≠ b` is already false (`z = z`), so the `and` chain short-circuits.\n\nThe remaining pairs are never evaluated - no count.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              states: { 2: "compare", 3: "compare", 4: "compare" },
              pointers: [
                { name: "a", index: 2 },
                { name: "b", index: 3, tone: "mint" },
                { name: "c", index: 4, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a ≠ b", value: "z = z · false", state: "muted" },
                { name: "a ≠ c", value: "skipped", state: "muted" },
                { name: "b ≠ c", value: "skipped", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · a equals c",
          body:
            "`a = z`, `b = a`, `c = z`. Now `a ≠ b` is true, but `a ≠ c` is `z = z` - false.\n\nNo count for the last window.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              states: { 3: "compare", 4: "compare", 5: "compare" },
              pointers: [
                { name: "a", index: 3 },
                { name: "b", index: 4, tone: "mint" },
                { name: "c", index: 5, tone: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a ≠ b", value: "z ≠ a · true", state: "found" },
                { name: "a ≠ c", value: "z = z · false", state: "muted" },
                { name: "b ≠ c", value: "skipped", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Only the first window passed all three comparisons. Return `result = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "only the xyz window had no repeated character",
            },
          ],
        },
      ],
    },
    {
      id: "sliding-window-counter",
      name: "Sliding window + counter",
      tagline: "Keep a frequency map of a 3-wide window: add the new character, evict the old one, count when the map holds 3 keys.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = 0",
        "count = {}                # char -> occurrences in the window",
        "for i, ch in enumerate(s):",
        "    if i >= 3:            # window would grow to 4",
        "        count[s[i-3]] -= 1",
        "        if count[s[i-3]] == 0: del count[s[i-3]]",
        "    count[ch] += 1",
        "    if i >= 2 and len(count) == 3:",
        "        result += 1",
        "return result",
      ],
      code: `def count_good_substrings(s):
    result = 0
    count = {}
    for i, ch in enumerate(s):
        if i >= 3:
            count[s[i - 3]] -= 1
            if count[s[i - 3]] == 0:
                del count[s[i - 3]]
        count[ch] = count.get(ch, 0) + 1
        if i >= 2 and len(count) == 3:
            result += 1
    return result`,
      steps: [
        {
          title: "i = 0 · add x",
          body:
            "`count` tracks how many of each character sit in the current window. At `i = 0` there is nothing to evict (`i >= 3` is false), so just add x.\n\n`count = {x: 1}`. The window is one character wide, so `i >= 2` also fails - nothing is counted.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "x", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1 · add y",
          body:
            "Still no eviction needed. Add y: `count = {x: 1, y: 1}`.\n\nThe window now holds two characters, both distinct - but it is not yet size 3.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 0, to: 1 },
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "x", value: "1" },
                { key: "y", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · add z",
          body:
            "Add z: `count = {x: 1, y: 1, z: 1}`. The window `s[0:3]` is now exactly three characters wide.\n\nThe map has one key per distinct character - that is the whole trick of this approach.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 0, to: 2 },
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "x", value: "1" },
                { key: "y", value: "1" },
                { key: "z", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Three keys → count it",
          body:
            "`len(count) == 3` means the window xyz has no repeats, so `result += 1` makes `result = 1`.\n\nIf a character repeated, the map would hold fewer than 3 keys.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 0, to: 2 },
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "x", value: "1" },
                { key: "y", value: "1" },
                { key: "z", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 3 · evict x",
          body:
            "The window is about to become 4 wide, so the character leaving is `s[0] = x`. Decrement its count: `1 → 0`.\n\nA zero entry would pollute `len(count)`, so we keep it around just long enough to delete it next.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 1, to: 3 },
              states: { 0: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "x", value: "0", state: "active" },
                { key: "y", value: "1" },
                { key: "z", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Zero → delete the key",
          body:
            "`count[x]` is 0, so `del count[x]` removes it. Now `len(count) = 2` honestly reflects the two characters still present.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 1, to: 3 },
              states: { 0: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "y", value: "1" },
                { key: "z", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Add z → {y: 1, z: 2}",
          body:
            "Now add the incoming `s[3] = z`: `count[z]` goes from 1 to 2.\n\nThe map has 2 keys, not 3 - yzz repeats z - so no count.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 1, to: 3 },
              states: { 0: "out", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "y", value: "1" },
                { key: "z", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4 · evict y, add a",
          body:
            "Leaving character `s[1] = y`: `count[y]` is 1 → 0, so delete it. Then add `s[4] = a`.\n\n`count = {z: 2, a: 1}` - still 2 keys, so zza is not counted.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 2, to: 4 },
              states: { 1: "out", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "z", value: "2" },
                { key: "a", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 5 · evict z, add z",
          body:
            "`s[2] = z` leaves: `count[z]` 2 → 1. Then `s[5] = z` enters: `count[z]` 1 → 2. The two operations cancel out.\n\n`count = {z: 2, a: 1}` - 2 keys, so zaz is not counted either.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              window: { from: 3, to: 5 },
              states: { 2: "out", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "z", value: "2", state: "new" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "The scan is done and `result` holds 1 - only the first window had three distinct characters.\n\nEach character enters and leaves the window at most once, so the pass is O(n) with a map of at most 3 keys.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["x", "y", "z", "z", "a", "z"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "answer",
              label: "return",
              value: "1",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
