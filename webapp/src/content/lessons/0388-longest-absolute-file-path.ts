import type { Lesson } from "../../lib/types";

export const longestAbsoluteFilePath: Lesson = {
  question: 388,
  statement:
    "A file system is serialized into one string: entries are separated by `\\n`, and each entry starts with one `\\t` per level of nesting. An entry whose name contains a `.` is a file. Return the length of the longest absolute path to a file - names joined with `/` - or `0` if there is no file.",
  example: {
    input: 'input = "dir\\n\\tsubdir1\\n\\tsubdir2\\n\\t\\tfile.ext"',
    output: "20",
    explanation: 'The longest path is "dir/subdir2/file.ext": 3 + 1 + 7 + 1 + 8 = 20.',
  },
  tags: ["String", "Stack", "Depth-First Search"],
  approaches: [
    {
      id: "walk-up-every-file",
      name: "Walk up from every file",
      tagline: "For each file line, scan backwards for its parent at each depth, then join and measure.",
      time: "O(n²)",
      space: "O(d)",
      pseudocode: [
        'lines = input.split("\\n")',
        "best = 0",
        "for i, line in enumerate(lines):",
        '    name = line.lstrip("\\t")',
        '    if "." not in name: continue        # only files count',
        "    parts, depth = [name], len(line) - len(name)",
        "    for j in range(i - 1, -1, -1):",
        "        if depth == 0: break",
        '        other = lines[j].lstrip("\\t")',
        "        if len(lines[j]) - len(other) == depth - 1:",
        "            parts.append(other)",
        "            depth -= 1",
        '    best = max(best, len("/".join(reversed(parts))))',
        "return best",
      ],
      code: `def length_longest_path(input):
    lines = input.split("\\n")
    best = 0
    for i, line in enumerate(lines):
        name = line.lstrip("\\t")
        if "." not in name:
            continue
        parts, depth = [name], len(line) - len(name)
        for j in range(i - 1, -1, -1):
            if depth == 0:
                break
            other = lines[j].lstrip("\\t")
            if len(lines[j]) - len(other) == depth - 1:
                parts.append(other)
                depth -= 1
        best = max(best, len("/".join(reversed(parts))))
    return best`,
      steps: [
        {
          title: "Split into lines",
          body:
            "Each line is one entry, and its leading tabs give its depth: `dir` has depth 0, `\\tsubdir1` depth 1, `\\t\\tfile.ext` depth 2.\n\nOnly lines whose name contains a `.` are files - directories never count as an answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              caption: "dN = N leading tabs; the tab prefix is stripped into `name`",
            },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 3 · file.ext is the only file",
          body:
            "Walking in order: `dir`, `subdir1` and `subdir2` have no dot, so `continue` skips them. `file.ext` has one - it is the only line worth measuring.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "name", value: "'file.ext'" }] },
          ],
        },
        {
          title: "Depth = 10 − 8 = 2",
          body:
            "The raw line `\\t\\tfile.ext` is 10 characters and the stripped name is 8. The difference is exactly the number of tabs: **depth 2**.\n\nSo the path needs a parent at depth 1, and then one at depth 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 3: "active" },
            },
            { kind: "calc", label: "depth = len(line) − len(name)", left: "10", op: "−", right: "8", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "parts", value: "['file.ext']" },
                { name: "depth", value: "2" },
              ],
            },
          ],
        },
        {
          title: "j = 2 · subdir2 is the depth-1 parent",
          body:
            "Scan backwards from `j = 2`. Line 2 is `\\tsubdir2`: 8 − 7 = 1, exactly `depth - 1`. It is the parent - append it and set `depth = 1`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 0: "muted", 1: "muted", 2: "compare", 3: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "calc",
              label: "line depth",
              left: "8",
              op: "−",
              right: "7",
              result: "1",
              verdict: "match",
              verdictText: "needed depth 1 → parent found",
            },
            {
              kind: "vars",
              items: [
                { name: "parts", value: "['file.ext', 'subdir2']" },
                { name: "depth", value: "1" },
              ],
            },
          ],
        },
        {
          title: "j = 1 skips, j = 0 is the root",
          body:
            "Keep scanning back: `j = 1` is `\\tsubdir1` with depth 1 - not 0, skip it. `j = 0` is `dir`: 3 − 3 = 0, a match. Append it and `depth` becomes 0, so the loop stops.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 0: "compare", 1: "out", 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "calc",
              label: "line depth",
              left: "3",
              op: "−",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "needed depth 0 → root found",
            },
            {
              kind: "vars",
              items: [
                { name: "parts", value: "['file.ext', 'subdir2', 'dir']" },
                { name: "depth", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Join and measure: 20",
          body:
            "Reverse the collected names and join them with slashes: `dir/subdir2/file.ext`.\n\nMeasure it - 3 + 1 + 7 + 1 + 8 = **20** - and `best` becomes 20.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              label: "path",
              items: [
                { name: "path", value: "dir/subdir2/file.ext" },
                { name: "length", value: "20", state: "found" },
                { name: "best", value: "20", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 20",
          body:
            "No other line is a file, so the answer stays 20. The cost: every file rescans the lines above it, once per depth level - O(n²) on a deep tree.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "20", sub: "'dir/subdir2/file.ext'" }],
        },
      ],
    },
    {
      id: "stack-of-names",
      name: "Stack of names",
      tagline: "One pass with a stack of directories: push when you go deeper, pop when you climb back.",
      time: "O(n · d)",
      space: "O(d)",
      pseudocode: [
        "best = 0",
        "stack = []",
        'for line in input.split("\\n"):',
        '    depth = len(line) - len(line.lstrip("\\t"))',
        '    name = line.lstrip("\\t")',
        "    del stack[depth:]          # pop back to this depth",
        '    if "." in name:',
        '        best = max(best, len("/".join(stack + [name])))',
        "    else:",
        "        stack.append(name)",
        "return best",
      ],
      code: `def length_longest_path(input):
    best = 0
    stack = []
    for line in input.split("\\n"):
        depth = len(line) - len(line.lstrip("\\t"))
        name = line.lstrip("\\t")
        del stack[depth:]
        if "." in name:
            path = "/".join(stack + [name])
            best = max(best, len(path))
        else:
            stack.append(name)
    return best`,
      steps: [
        {
          title: "The current path as a stack",
          body:
            "Instead of searching backwards, read the lines once, top to bottom, and keep the directories of the current path in a stack: push when we go deeper, pop when we climb back up.\n\n`best` remembers the longest file path seen so far.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "line 0 · depth 0 → push dir",
          body:
            "`dir` has 3 − 3 = 0 tabs, so `del stack[0:]` has nothing to remove. It is a directory, so push its name: `stack = ['dir']`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "3", op: "−", right: "3", result: "0" },
            { kind: "stack", label: "stack", items: [{ value: "dir", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "line 1 · depth 1 → push subdir1",
          body:
            "`\\tsubdir1` has depth 1. The stack has exactly one entry, so `del stack[1:]` deletes nothing - the new directory simply goes on top: `['dir', 'subdir1']`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 1: "active" },
            },
            { kind: "calc", left: "8", op: "−", right: "7", result: "1" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "dir" }, { value: "subdir1", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "line 2 · depth 1 → pop subdir1",
          body:
            "Compute the depth first: `\\tsubdir2` is 8 − 7 = 1. Now `del stack[1:]` removes every entry from index 1 upward - `subdir1` is popped because `subdir2` is its sibling, not its child.\n\nThe depth decides how many entries survive: `depth = 1` keeps just one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 1: "out", 2: "active" },
            },
            { kind: "calc", left: "8", op: "−", right: "7", result: "1" },
            {
              kind: "stack",
              label: "stack before the pop",
              items: [{ value: "dir" }, { value: "subdir1", state: "out" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "keep", value: "depth = 1 entry" }] },
          ],
        },
        {
          title: "line 2 · push subdir2",
          body:
            "After the pop, push the current directory: `['dir', 'subdir2']`. The stack mirrors the real path again.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 1: "out", 2: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "dir" }, { value: "subdir2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "line 3 · file → join and measure",
          body:
            "`\\t\\tfile.ext` has depth 2, so `del stack[2:]` changes nothing. It is a file, so join the stack plus the name: `dir/subdir2/file.ext`.\n\nLength: 3 + 1 + 7 + 1 + 8 = 20 → `best = max(0, 20) = 20`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "active" },
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "dir" }, { value: "subdir2" }],
              topLabel: "top",
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "dir/subdir2/file.ext" },
                { name: "best", value: "20", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 20",
          body:
            "One pass over the lines, and each line is pushed and popped at most once. Joining strings costs the depth, which is why the next approach stores numbers instead. Answer: 20.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: "20", sub: "O(n · d) time · O(d) space" }],
        },
      ],
    },
    {
      id: "stack-of-lengths",
      name: "Stack of lengths",
      tagline: "Same stack, but store the path length at each depth - a file is then one addition.",
      time: "O(n)",
      space: "O(d)",
      pseudocode: [
        "best = 0",
        "stack = [0]        # stack[d] = path length through depth d, incl. trailing /",
        'for line in input.split("\\n"):',
        '    depth = len(line) - len(line.lstrip("\\t"))',
        '    name = line.lstrip("\\t")',
        "    del stack[depth + 1:]      # pop deeper entries",
        '    if "." in name:',
        "        best = max(best, stack[depth] + len(name))",
        "    else:",
        "        stack.append(stack[depth] + len(name) + 1)",
        "return best",
      ],
      code: `def length_longest_path(input):
    best = 0
    stack = [0]
    for line in input.split("\\n"):
        depth = len(line) - len(line.lstrip("\\t"))
        name = line.lstrip("\\t")
        del stack[depth + 1:]
        if "." in name:
            best = max(best, stack[depth] + len(name))
        else:
            stack.append(stack[depth] + len(name) + 1)
    return best`,
      steps: [
        {
          title: "Stack of path lengths",
          body:
            "Keep the depth-stack idea but store **numbers instead of names**: `stack[d]` is the length of the path through depth `d`, counting the trailing slash. `stack = [0]` means nothing is above the root yet.\n\nThen a file's path length is just `stack[depth] + len(name)` - no joins.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
            },
            { kind: "stack", label: "stack", items: [{ value: "d0 → 0" }], topLabel: "depth" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "line 0 · push 0 + 3 + 1 = 4",
          body:
            "`dir` is depth 0, so `del stack[1:]` keeps one entry. For a directory the new entry is `stack[0] + len('dir') + 1` = 0 + 3 + 1 = 4 - the `+ 1` is the slash that will follow it.\n\n`stack[1] = 4` means anything at depth 1 has a 4-character prefix `dir/`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0 + 3", op: "+", right: "1", result: "4" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d0 → 0" }, { value: "d1 → 4", state: "active" }],
              topLabel: "depth",
            },
          ],
        },
        {
          title: "line 1 · push 4 + 7 + 1 = 12",
          body:
            "`subdir1` sits at depth 1, so its prefix starts from `stack[1] = 4`. New entry: 4 + 7 + 1 = 12 - the full length of `dir/subdir1/`.\n\nThe stack is now `[0, 4, 12]`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 1: "active" },
            },
            { kind: "calc", left: "4 + 7", op: "+", right: "1", result: "12" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d0 → 0" }, { value: "d1 → 4" }, { value: "d2 → 12", state: "active" }],
              topLabel: "depth",
            },
          ],
        },
        {
          title: "line 2 · depth 1 → pop d2",
          body:
            "Compute the depth first: `\\tsubdir2` is 8 − 7 = 1. The stack holds entries for depths 0, 1 and 2, but this line lives at depth 1 - everything deeper belongs to another branch.\n\n`del stack[2:]` removes the stale `d2 → 12`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 1: "out", 2: "active" },
            },
            { kind: "calc", left: "8", op: "−", right: "7", result: "1" },
            {
              kind: "stack",
              label: "stack before the pop",
              items: [{ value: "d0 → 0" }, { value: "d1 → 4" }, { value: "d2 → 12", state: "out" }],
              topLabel: "depth",
            },
            { kind: "vars", items: [{ name: "keep", value: "depth + 1 = 2 entries" }] },
          ],
        },
        {
          title: "line 2 · push 4 + 7 + 1 = 12",
          body:
            "Recompute from the surviving top: `stack[1] = 4`, so the new entry is 4 + 7 + 1 = 12. It happens to equal the popped value - `subdir1` and `subdir2` have the same length - but it now describes `dir/subdir2/`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 1: "out", 2: "active" },
            },
            { kind: "calc", left: "4 + 7", op: "+", right: "1", result: "12" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d0 → 0" }, { value: "d1 → 4" }, { value: "d2 → 12", state: "active" }],
              topLabel: "depth",
            },
          ],
        },
        {
          title: "line 3 · file → 12 + 8 = 20",
          body:
            "`\\t\\tfile.ext` is depth 2, so `del stack[3:]` changes nothing. It is a file: the prefix is `stack[2] = 12` and the name adds 8 → 12 + 8 = **20**.\n\n`best = max(0, 20) = 20`. No string was ever built.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "lines",
              values: ["dir", "subdir1", "subdir2", "file.ext"],
              indexLabels: ["d0", "d1", "d1", "d2"],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "active" },
            },
            { kind: "calc", left: "12", op: "+", right: "8", result: "20", verdict: "match", verdictText: "candidate path length" },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d0 → 0" }, { value: "d1 → 4" }, { value: "d2 → 12", state: "active" }],
              topLabel: "depth",
            },
          ],
        },
        {
          title: "Return best = 20",
          body:
            "Every line does O(1) stack work (plus counting its tabs), so the whole scan is O(n) time with O(d) extra space. Answer: 20.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "20", sub: "O(n) time · O(d) space" }],
        },
      ],
    },
  ],
};
