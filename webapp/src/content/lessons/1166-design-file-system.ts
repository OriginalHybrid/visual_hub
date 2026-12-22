import type { Lesson } from "../../lib/types";

export const designFileSystem: Lesson = {
  question: 1166,
  statement:
    "Design a file system that stores integer values at absolute paths. `createPath(path, value)` creates a new path holding `value` and returns `true` - or returns `false` if the path already exists or its parent path does not. `get(path)` returns the value stored at `path`, or `-1` if the path does not exist. Paths start with `/`, never end with `/`, and a parent is everything before the last `/`.",
  example: {
    input: 'ops = FileSystem · createPath("/a", 1) · get("/a") · createPath("/a", 2)',
    output: "[null, true, 1, false]",
    explanation:
      'The first createPath stores 1 at /a, get returns it, and the second createPath on the same path is rejected because /a already exists.',
  },
  tags: ["Design", "Hash Table", "String", "Trie"],
  approaches: [
    {
      id: "linear-list",
      name: "Linear list of paths",
      tagline: "Keep every (path, value) pair in one list and scan it for duplicates and parents.",
      time: "create O(n) · get O(n)",
      space: "O(n)",
      pseudocode: [
        "entries = []                    # list of (path, value)",
        "def create(path, value):",
        "    if path is already in entries: return False",
        '    parent = path up to the last "/"',
        '    if parent != "" and parent not in entries: return False',
        "    entries.append((path, value)); return True",
        "def get(path):",
        "    for stored, value in entries:",
        "        if stored == path: return value",
        "    return -1",
      ],
      code: `class FileSystem:
    def __init__(self):
        self.entries = []

    def create(self, path, value):
        if any(p == path for p, _ in self.entries):
            return False
        parent = path[:path.rfind("/")]
        if parent and not any(p == parent for p, _ in self.entries):
            return False
        self.entries.append((path, value))
        return True

    def get(self, path):
        for p, value in self.entries:
            if p == path:
                return value
        return -1`,
      steps: [
        {
          title: "Empty file system",
          body:
            "The whole store is one list of `(path, value)` pairs - no nesting, no index.\n\nEvery `create` and `get` will walk it from the front, which is simple but linear.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "hash", label: "entries (list)", entries: [], emptyHint: "no paths yet" }],
        },
        {
          title: 'createPath("/a", 1): is "/a" taken?',
          body:
            "The duplicate check scans the list comparing each stored path with `/a`.\n\n0 entries → 0 comparisons → no match, so the path is free.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "entries (list)", entries: [], emptyHint: "nothing to compare against" },
            {
              kind: "vars",
              items: [
                { name: "path", value: '"/a"' },
                { name: "scanned", value: "0" },
                { name: "exists", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Cut off the last name: parent = ""',
          body:
            "`path.rfind('/')` finds the last slash - index 0 for `/a` - so `path[:0]` is the empty string.\n\nAn empty parent means the path sits directly under the root.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["/", "a"],
              states: { 0: "active" },
              caption: 'rfind("/") = 0 → parent = path[:0]',
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: '"/a"' },
                { name: "parent", value: '""', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Root parent → store /a = 1",
          body:
            "The guard `if parent and ...` short-circuits: `\"\"` is falsy, so there is no parent to scan - the root always exists.\n\nAppend the pair and return `True`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "entries (list)", entries: [{ key: "/a", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "parent check", value: "skipped (root)" },
                { name: "returned", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'get("/a"): scan the list',
          body:
            "`get` walks the same list: compare `/a` with the first stored path - it matches - and return its value.\n\nOne entry, one comparison, result 1.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "entries (list)", entries: [{ key: "/a", value: "1", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "compared", value: '"/a"' },
                { name: "result", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'createPath("/a", 2): duplicate found',
          body:
            "The duplicate scan now meets `/a` on the first entry: one comparison, one match.\n\nThe probe returns True, so `create` returns `False` and the existing value 1 is left untouched.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "entries (list)", entries: [{ key: "/a", value: "1", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "exists", value: "True", state: "found" },
                { name: "returned", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Parent of "/a/b" is "/a"',
          body:
            "`rfind('/')` on `/a/b` finds the slash at index 2, so `path[:2]` is `/a`.\n\nThis is the path that must already exist before `/a/b` may be created.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["/", "a", "/", "b"],
              states: { 2: "active" },
              caption: 'rfind("/") = 2 → parent = path[:2]',
            },
            { kind: "vars", items: [{ name: "parent", value: '"/a"', state: "active" }] },
          ],
        },
        {
          title: 'Scan for "/a" → found',
          body:
            "The parent check scans the list for `/a`. The first entry matches, so the parent exists and creation may proceed.\n\nHad the list been `[/x]`, this scan would fail and the path would be rejected.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "entries (list)",
              entries: [{ key: "/a", value: "1", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "looking for", value: '"/a"' },
                { name: "found", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Store /a/b = 5",
          body:
            "Append `('/a/b', 5)` at the end of the list and return `True`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "entries (list)",
              entries: [
                { key: "/a", value: "1" },
                { key: "/a/b", value: "5", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "True", state: "found" }] },
          ],
        },
        {
          title: 'Parent of "/c/d" is "/c"',
          body: "Same slice again: the last slash sits at index 2, so the parent is `/c`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["/", "c", "/", "d"],
              states: { 2: "active" },
              caption: 'rfind("/") = 2 → parent = path[:2]',
            },
            { kind: "vars", items: [{ name: "parent", value: '"/c"', state: "active" }] },
          ],
        },
        {
          title: '"/c" missing → return False',
          body:
            "Scanning the list for `/c` compares against `/a` and `/a/b` - two misses. The guard returns `False` and nothing is appended, even though `/c/d` is a fine-looking string.\n\nThat is the whole rule: a path may only be created one level below something that exists.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "entries (list)",
              entries: [
                { key: "/a", value: "1", state: "muted" },
                { key: "/a/b", value: "5", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parent", value: '"/c"' },
                { name: "found", value: "False", state: "found" },
                { name: "returned", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'get("/x") → -1',
          body:
            "The loop compares `/x` with both stored paths and finds nothing, so it falls through to `return -1`.\n\nEvery operation scanned the same list - O(n) each. The dictionary version makes both operations O(path length).",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "entries (list)",
              entries: [
                { key: "/a", value: "1", state: "muted" },
                { key: "/a/b", value: "5", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "-1", sub: 'no path "/x"' },
          ],
        },
      ],
    },
    {
      id: "path-map",
      name: "Path map + parent check",
      tagline: "One dictionary from path to value - a new path is legal exactly when its parent is already a key.",
      time: "create O(l) · get O(1)",
      space: "O(n)",
      pseudocode: [
        'lookup = {"": -1}            # root sentinel',
        "def create(path, value):",
        "    if path in lookup: return False",
        '    parent = path[:path.rfind("/")]',
        "    if parent not in lookup: return False",
        "    lookup[path] = value",
        "    return True",
        "def get(path):",
        "    return lookup.get(path, -1)",
      ],
      code: `class FileSystem:
    def __init__(self):
        self.lookup = {"": -1}

    def create(self, path, value):
        if path in self.lookup:
            return False
        parent = path[:path.rfind("/")]
        if parent not in self.lookup:
            return False
        self.lookup[path] = value
        return True

    def get(self, path):
        return self.lookup.get(path, -1)`,
      steps: [
        {
          title: "Root sentinel",
          body:
            '`lookup` starts as `{"": -1}`. The empty string is not a real path - it is the parent of every top-level path like `/a` - so seeding it means the parent check needs no special case.\n\nOne dictionary from path to value, and the root always counts as existing.',
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "hash", label: "lookup", entries: [{ key: '""', value: "-1 (root)" }] }],
        },
        {
          title: 'createPath("/a", 1): is "/a" taken?',
          body:
            "Probe the map: `'/a' in lookup` compares against the only key, `\"\"` → no.\n\nNo duplicate, so continue to the parent check.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "lookup", entries: [{ key: '""', value: "-1 (root)", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "path", value: '"/a"' },
                { name: "exists", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Parent = "/a"[:0] = ""',
          body: "`rfind('/')` returns 0 for `/a`, so the parent slice is empty - the path hangs directly off the root.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["/", "a"],
              states: { 0: "active" },
              caption: 'rfind("/") = 0 → parent = path[:0]',
            },
            { kind: "vars", items: [{ name: "parent", value: '""', state: "active" }] },
          ],
        },
        {
          title: 'Parent "" is in lookup → yes',
          body:
            "`\"\" in lookup` is True thanks to the sentinel, so the guard does not reject. This is the same check that will fail for `/c/d` later.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "lookup", entries: [{ key: '""', value: "-1 (root)", state: "found" }] },
            {
              kind: "vars",
              items: [
                { name: "parent", value: '""' },
                { name: "exists", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Store /a = 1 → True",
          body: "`lookup['/a'] = 1` adds the new path and `create` returns `True`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: '""', value: "-1 (root)" },
                { key: "/a", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "True", state: "found" }] },
          ],
        },
        {
          title: 'get("/a") → 1',
          body: "`lookup.get('/a', -1)` finds the key and returns 1. One dictionary lookup - no scan at all.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: '""', value: "-1 (root)", state: "muted" },
                { key: "/a", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: "1", state: "found" }] },
          ],
        },
        {
          title: 'createPath("/a", 2): exists → False',
          body:
            "The first guard fires: `/a` is already a key. Return `False` immediately - the value 1 stays.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: '""', value: "-1 (root)", state: "muted" },
                { key: "/a", value: "1", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "exists", value: "True", state: "found" },
                { name: "returned", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Parent of "/a/b" is "/a"',
          body: "Last slash at index 2 → `path[:2]` = `/a`. That parent must be a key before the child can be created.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["/", "a", "/", "b"],
              states: { 2: "active" },
              caption: 'rfind("/") = 2 → parent = path[:2]',
            },
            { kind: "vars", items: [{ name: "parent", value: '"/a"', state: "active" }] },
          ],
        },
        {
          title: '"/a" exists → store /a/b = 5',
          body:
            "Probe: `'/a' in lookup` → True, the row stored earlier. Then `lookup['/a/b'] = 5` and return `True`.\n\nBecause a path is only created when its parent exists, every stored path has a valid chain up to the root - the invariant maintains itself.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: '""', value: "-1 (root)" },
                { key: "/a", value: "1" },
                { key: "/a/b", value: "5", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parent check", value: "True", state: "found" },
                { name: "returned", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Parent of "/c/d" is "/c"',
          body: "Same slice: the slash at index 2 gives `/c`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path",
              chars: true,
              values: ["/", "c", "/", "d"],
              states: { 2: "active" },
              caption: 'rfind("/") = 2 → parent = path[:2]',
            },
            { kind: "vars", items: [{ name: "parent", value: '"/c"', state: "active" }] },
          ],
        },
        {
          title: '"/c" not in lookup → False',
          body:
            "Probe: no `/c` key exists → the guard returns `False` and nothing is stored.\n\nOnly one dictionary probe was needed to reject it - no scanning of the other paths.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: '""', value: "-1 (root)", state: "muted" },
                { key: "/a", value: "1", state: "muted" },
                { key: "/a/b", value: "5", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "parent", value: '"/c"' },
                { name: "exists", value: "False", state: "found" },
                { name: "returned", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'get("/x") → -1',
          body:
            "`lookup.get('/x', -1)` misses and returns the default `-1`.\n\nBoth operations are O(path length `l`): slicing the path is linear, and every dictionary probe is O(1) on average.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: '""', value: "-1 (root)", state: "muted" },
                { key: "/a", value: "1", state: "muted" },
                { key: "/a/b", value: "5", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "-1", sub: 'get("/x") · default -1' },
          ],
        },
      ],
    },
  ],
};
