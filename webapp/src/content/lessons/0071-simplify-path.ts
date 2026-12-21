import type { Lesson } from "../../lib/types";

export const simplifyPath: Lesson = {
  question: 71,
  statement:
    "Given an absolute Unix-style `path`, return its simplified canonical form: it starts with a single `/`, directories are separated by exactly one slash, it does not end with a slash (unless it is the root), and it contains no `.` or `..` components.",
  example: {
    input: 'path = "/a/./b/../../c/"',
    output: '"/c"',
    explanation:
      "`.` stays in `b`, the first `..` climbs back out of `b`, the second climbs out of `a`, and the trailing slash is dropped.",
  },
  tags: ["String", "Stack"],
  approaches: [
    {
      id: "resolve-dotdot",
      name: "Split, then delete `..` pairs",
      tagline: "Turn the path into a list, then repeatedly delete every `..` together with the segment before it.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        'parts = [p for p in path.split("/") if p and p != "."]',
        'while ".." in parts:',
        '    i = parts.index("..")',
        "    if i == 0:",
        "        parts.pop(0)            # at the root, .. goes nowhere",
        "    else:",
        "        del parts[i-1:i+1]      # drop the parent and the ..",
        'return "/" + "/".join(parts)',
      ],
      code: `def simplify_path(path):
    parts = [p for p in path.split("/") if p and p != "."]
    while ".." in parts:
        i = parts.index("..")
        if i == 0:
            parts.pop(0)
        else:
            del parts[i - 1:i + 1]
    return "/" + "/".join(parts)`,
      steps: [
        {
          title: "Split on / and drop junk",
          body:
            '`path.split("/")` cuts at every slash: `[\'\', \'a\', \'.\', \'b\', \'..\', \'..\', \'c\', \'\']`. Empty pieces come from the leading, trailing and doubled slashes, and `.` means "stay here" - none of them can change the final path.\n\nFilter both out and the path becomes a plain list of real moves: `[\'a\', \'b\', \'..\', \'..\', \'c\']`.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parts (filtered)",
              values: ["a", "b", "..", "..", "c"],
              caption: "the raw split had 8 pieces; empties and '.' are gone",
            },
          ],
        },
        {
          title: "First `..` sits at index 2",
          body:
            "Scan left to right: the first `..` is at index 2, and the segment right before it - `b` at index 1 - is the directory it wants to leave.\n\n`parts.index` finds that position; the deletion is the next step.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["a", "b", "..", "..", "c"],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "parent", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "i", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Delete b and ..",
          body:
            "`del parts[1:3]` removes the parent and the `..` together - one climb up. The list shrinks to `['a', '..', 'c']`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["a", "..", "c"],
              caption: "after del parts[1:3]",
            },
          ],
        },
        {
          title: "Next `..` at index 1",
          body:
            "The `while` condition is still true, so `index` runs again and returns 1. This `..`'s parent is `a` at index 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["a", "..", "c"],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 0, to: 1, label: "parent", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "i", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Delete a and ..",
          body:
            "`del parts[0:2]` leaves just `['c']` - the two climbs cancelled the two directories that were entered.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "`..` at the root",
            text: "When i == 0 there is no parent to delete, so the code pops the `..` alone: /../ simplifies to /.",
          },
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["c"],
              caption: "after del parts[0:2]",
            },
          ],
        },
        {
          title: "Join with slashes → /c",
          body:
            'No `..` remains, so the loop exits. `"/" + "/".join([\'c\'])` = `/c` - the leading slash is restored and repeated slashes never survive the split.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["c"],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: '"/c"' },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack of directories",
      tagline: "Push each real directory, pop on `..`, ignore `.` and empty pieces - the stack is the path.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        'for part in path.split("/"):',
        '    if part == "" or part == ".":',
        "        continue",
        '    if part == "..":',
        "        if stack:",
        "            stack.pop()",
        "    else:",
        "        stack.append(part)",
        'return "/" + "/".join(stack)',
      ],
      code: `def simplify_path(path):
    stack = []
    for part in path.split("/"):
        if part in ("", "."):
            continue
        if part == "..":
            if stack:
                stack.pop()
        else:
            stack.append(part)
    return "/" + "/".join(stack)`,
      steps: [
        {
          title: "Start: empty stack",
          body:
            "A canonical path is just the list of directories to keep - and a list you only push onto or pop from is a stack. `split` gives the pieces: 8 of them for this path, with empty strings wherever two slashes touch.\n\nThe pointer marks the next piece to read.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "pieces of path",
              values: ["", "a", ".", "b", "..", "..", "c", ""],
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "stack", label: "stack (directories kept)", items: [] },
          ],
        },
        {
          title: "a → push",
          body: "A normal name means \"enter this directory\": push it. The stack now holds one level.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pieces of path",
              values: ["", "a", ".", "b", "..", "..", "c", ""],
              states: { 1: "active" },
              pointers: [{ name: "next", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "a", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: ". → skip",
          body:
            "`.` is the current directory - staying put changes nothing, so `continue` jumps to the next piece. Pushing it would wrongly add a level.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Two kinds of junk",
            text: 'Empty pieces (from //) and . are the same case: both are skipped by the part in ("", ".") check.',
          },
          visual: [
            {
              kind: "array",
              label: "pieces of path",
              values: ["", "a", ".", "b", "..", "..", "c", ""],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "next", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "a" }], topLabel: "top" },
          ],
        },
        {
          title: "b → push",
          body: "`b` is another real directory, so it becomes the new top: `['a', 'b']` is the path so far.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pieces of path",
              values: ["", "a", ".", "b", "..", "..", "c", ""],
              states: { 3: "active" },
              pointers: [{ name: "next", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a" }, { value: "b", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: ".. → check the top first",
          body:
            "`..` means \"leave the most recent directory\". Before popping, look: the top is `b`, and the stack is not empty, so there is something to leave.\n\nThe guard `if stack` matters - at the root, `..` has nothing to pop.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pieces of path",
              values: ["", "a", ".", "b", "..", "..", "c", ""],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "next", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a" }, { value: "b", state: "compare" }],
              topLabel: "top = b",
            },
            { kind: "vars", items: [{ name: "..", value: "wants to go up" }] },
          ],
        },
        {
          title: "Pop b",
          body: "`stack.pop()` returns `b` and removes it. The stack is back to `['a']` - exactly one level up.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pieces of path",
              values: ["", "a", ".", "b", "..", "..", "c", ""],
              states: { 4: "visited" },
              pointers: [{ name: "next", index: 4 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "a" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "b", state: "muted" }] },
          ],
        },
        {
          title: ".. again → top is a",
          body:
            "The next piece is another `..`. Same reasoning: the top is `a` and the stack is non-empty, so popping is safe.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "pieces of path",
              values: ["", "a", ".", "b", "..", "..", "c", ""],
              states: { 5: "active" },
              pointers: [{ name: "next", index: 5 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "a", state: "compare" }],
              topLabel: "top = a",
            },
          ],
        },
        {
          title: "Pop a → empty",
          body:
            "Now the stack is empty. If one more `..` arrived here, the `if stack` guard would silently do nothing - climbing above the root stays at the root.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pieces of path",
              values: ["", "a", ".", "b", "..", "..", "c", ""],
              states: { 5: "visited" },
              pointers: [{ name: "next", index: 5 }],
            },
            { kind: "stack", label: "stack", items: [] },
            { kind: "vars", items: [{ name: "popped", value: "a", state: "muted" }] },
          ],
        },
        {
          title: "c → push",
          body: "After all that climbing, `c` is a normal name: push it. The stack is `['c']`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pieces of path",
              values: ["", "a", ".", "b", "..", "..", "c", ""],
              states: { 6: "active" },
              pointers: [{ name: "next", index: 6 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "c", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Trailing empty piece → skip",
          body: "The last piece is `\"\"`, created by the trailing slash. It is skipped like every other empty piece.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "pieces of path",
              values: ["", "a", ".", "b", "..", "..", "c", ""],
              states: { 7: "muted" },
              pointers: [{ name: "next", index: 7 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "c" }], topLabel: "top" },
          ],
        },
        {
          title: "Join → /c",
          body:
            '`"/" + "/".join([\'c\'])` = `/c`. Every piece enters and leaves the stack at most once, so the whole scan is O(n).',
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "stack (final)", items: [{ value: "c", state: "found" }] },
            { kind: "answer", label: "return", value: '"/c"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
