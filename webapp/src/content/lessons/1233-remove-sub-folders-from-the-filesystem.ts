import type { Lesson } from "../../lib/types";

export const removeSubFolders: Lesson = {
  question: 1233,
  statement:
    "Given a list of folders `folder`, remove every folder that is a sub-folder of another folder in the list, and return the remaining folders in any order. A folder is a sub-folder of `parent` when its path starts with `parent` followed by a `/`.",
  example: {
    input: 'folder = ["/a","/a/b","/c/d","/c/d/e","/c/f"]',
    output: '["/a","/c/d","/c/f"]',
    explanation: '`/a/b` lives inside `/a` and `/c/d/e` lives inside `/c/d`, so both are dropped.',
  },
  tags: ["Array", "String", "Trie"],
  approaches: [
    {
      id: "check-every-pair",
      name: "Check every pair",
      tagline: "For each folder, scan all the others and drop it if one of them is a parent.",
      time: "O(n² · L)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for path in folder:",
        "    is_sub = False",
        "    for other in folder:",
        "        if other != path and path.startswith(other + '/'):",
        "            is_sub = True",
        "            break",
        "    if not is_sub:",
        "        result.append(path)",
        "return result",
      ],
      code: `def remove_subfolders(folder):
    result = []
    for path in folder:
        is_sub = False
        for other in folder:
            if other != path and path.startswith(other + "/"):
                is_sub = True
                break
        if not is_sub:
            result.append(path)
    return result`,
      steps: [
        {
          title: "Five folders, nothing filtered yet",
          body:
            "A folder is a sub-folder when another entry is exactly its prefix **plus a slash**. So for each path we scan the whole list looking for such a parent.\n\n`result` starts empty and `path` starts at `/a`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "active" },
              pointers: [{ name: "path", index: 0 }],
            },
            { kind: "array", label: "result", values: [], caption: "kept folders" },
            { kind: "vars", items: [{ name: "is_sub", value: "False" }] },
          ],
        },
        {
          title: "Does /a sit inside /a/b?",
          body:
            "The first entry of the inner loop is `/a` itself - skipped by `other != path`. The next one is `/a/b`.\n\nThe candidate parent prefix is `other + '/'` = `/a/b/`. Does `/a` start with `/a/b/`? No - `/a` is shorter than the prefix itself.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "path", index: 0 },
                { name: "other", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "/a" },
                { name: "other", value: "/a/b" },
                { name: "other + '/'", value: "/a/b/" },
                { name: "startswith", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "No parent found → keep /a",
          body:
            "Every other folder fails the same test - `/c/d/`, `/c/d/e/` and `/c/f/` are not prefixes of `/a` either - so `is_sub` stays `False`.\n\n`if not is_sub` is true and `/a` is appended to `result`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "found" },
              pointers: [{ name: "path", index: 1 }],
            },
            { kind: "array", label: "result", values: ["/a"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "is_sub", value: "False" }] },
          ],
        },
        {
          title: "Now /a/b against /a",
          body:
            "`path = /a/b`, and the first `other` is `/a`. Candidate prefix: `/a + '/'` = `/a/`.\n\n`/a/b` starts with `/a/` - yes, the whole of `/a` is the beginning of the path, followed by a slash.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "path", index: 1 },
                { name: "other", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "/a/b" },
                { name: "other", value: "/a" },
                { name: "other + '/'", value: "/a/" },
                { name: "startswith", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "is_sub = True → break",
          body:
            "The `if` is true, so `is_sub` becomes `True` and the inner loop breaks immediately - there is no need to test `/c/d`, `/c/d/e` or `/c/f`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "compare", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "path", index: 1 }],
            },
            { kind: "vars", items: [{ name: "is_sub", value: "True", state: "found" }] },
          ],
        },
        {
          title: "not is_sub is False → /a/b is dropped",
          body:
            "The outer check `if not is_sub` is now `False`, so nothing is appended. `/a/b` never enters `result` - it is a sub-folder.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "path", index: 2 }],
            },
            { kind: "array", label: "result", values: ["/a"], states: { 0: "found" } },
          ],
        },
        {
          title: "/c/d/e against /c/d",
          body:
            "One level deeper the same thing happens: candidate prefix `/c/d/`, and `/c/d/e` starts with it → `True`.\n\nMeanwhile `/c/d` itself had no parent and is already in `result`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 2: "found", 3: "active" },
              pointers: [
                { name: "path", index: 3 },
                { name: "other", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "path", value: "/c/d/e" },
                { name: "other", value: "/c/d" },
                { name: "other + '/'", value: "/c/d/" },
                { name: "startswith", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Drop /c/d/e",
          body:
            "`is_sub` is `True` again, so `if not is_sub` skips the append and `/c/d/e` is dropped.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 1: "out", 2: "found", 3: "out" },
              pointers: [{ name: "path", index: 4 }],
            },
            { kind: "array", label: "result", values: ["/a", "/c/d"], states: { 1: "found" } },
          ],
        },
        {
          title: "/c/f has no parent → keep it",
          body:
            "For `/c/f` the inner loop finds no prefix among the other folders, so `is_sub` is `False` and the path is appended.\n\nFinal `result`: `/a`, `/c/d`, `/c/f`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 2: "found", 4: "found" },
              pointers: [{ name: "path", index: 4 }],
            },
            { kind: "array", label: "result", values: ["/a", "/c/d", "/c/f"], states: { 2: "found" } },
            { kind: "vars", items: [{ name: "is_sub", value: "False" }] },
          ],
        },
        {
          title: "Return the result",
          body:
            "The outer loop is finished. `result` holds exactly the folders that are not inside another folder, so it is returned directly.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "array", label: "result", values: ["/a", "/c/d", "/c/f"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: '["/a","/c/d","/c/f"]', sub: "the two sub-folders were removed" },
          ],
        },
      ],
    },
    {
      id: "sort-prefix",
      name: "Sort + prefix check",
      tagline: "Sort once: every sub-folder lands right after its parent, so one comparison with the last kept folder is enough.",
      time: "O(n log n · L)",
      space: "O(n)",
      pseudocode: [
        "folder.sort()",
        "result = []",
        "for path in folder:",
        "    if result and path.startswith(result[-1] + '/'):",
        "        continue",
        "    result.append(path)",
        "return result",
      ],
      code: `def remove_subfolders(folder):
    folder.sort()
    result = []
    for path in folder:
        if result and path.startswith(result[-1] + "/"):
            continue
        result.append(path)
    return result`,
      steps: [
        {
          title: "Sort the paths",
          body:
            "Lexicographic order groups a parent with its whole subtree: `/a` comes before `/a/b`, and `/c/d` before `/c/d/e`.\n\nSo a sub-folder can only hide behind the **last kept** folder - no need to rescan everything.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "Why the last kept folder is enough",
            text:
              "Paths only contain lowercase letters and '/', and '/' sorts before every letter - so all of '/a/...' comes before '/ab'. A parent's subtree is contiguous in sorted order.",
          },
          visual: [
            {
              kind: "array",
              label: "folder (sorted)",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              caption: "already sorted in this example",
            },
          ],
        },
        {
          title: "/a: result is empty → keep",
          body:
            "For the first path the condition `result and ...` short-circuits: `result` is `[]`, which is falsy, so `startswith` is never even called.\n\n`/a` is appended.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "found" },
              pointers: [{ name: "path", index: 0 }],
            },
            { kind: "array", label: "result", values: ["/a"], states: { 0: "active" } },
          ],
        },
        {
          title: "/a/b: candidate prefix /a/",
          body:
            "`result[-1]` is `/a`, so the candidate parent prefix is `/a` + `/` = `/a/`.\n\nWe compare it with the current path `/a/b`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "path", index: 1 }],
            },
            { kind: "array", label: "result", values: ["/a"] },
            {
              kind: "vars",
              items: [
                { name: "result[-1]", value: "/a" },
                { name: "candidate", value: "/a/" },
                { name: "path", value: "/a/b" },
              ],
            },
          ],
        },
        {
          title: "/a/b starts with /a/ → skip",
          body:
            "`/a/b`.startswith(`/a/`) is `True`, so `continue` jumps over the append. `/a/b` is a sub-folder of `/a` and never enters `result`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "path", index: 2 }],
            },
            { kind: "array", label: "result", values: ["/a"] },
            { kind: "vars", items: [{ name: "startswith", value: "True", state: "found" }] },
          ],
        },
        {
          title: "/c/d: /a/ does not match → keep",
          body:
            "Next path `/c/d`. Candidate is still `/a/`, and `/c/d` does not start with it - so the `if` is false and we fall through to the append.\n\n`result` becomes `/a`, `/c/d`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "found", 2: "found" },
              pointers: [{ name: "path", index: 2 }],
            },
            { kind: "array", label: "result", values: ["/a", "/c/d"], states: { 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "/a/" },
                { name: "startswith", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "/c/d/e: /c/d/ matches → skip",
          body:
            "Now `result[-1]` is `/c/d`, so the candidate is `/c/d/`. The path `/c/d/e` starts with it → `continue`, dropped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 2: "found", 3: "out" },
              pointers: [{ name: "path", index: 3 }],
            },
            { kind: "array", label: "result", values: ["/a", "/c/d"] },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "/c/d/" },
                { name: "startswith", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "/c/f: /c/d/ does not match → keep",
          body:
            "Last path `/c/f`: candidate `/c/d/` again, no match → appended.\n\nFinal `result`: `/a`, `/c/d`, `/c/f`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 2: "found", 4: "found" },
              pointers: [{ name: "path", index: 4 }],
            },
            { kind: "array", label: "result", values: ["/a", "/c/d", "/c/f"], states: { 2: "active" } },
          ],
        },
        {
          title: "Return the kept folders",
          body:
            "The loop is done and `result` contains exactly the folders that are not inside another one.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: '["/a","/c/d","/c/f"]', sub: "O(n log n · L) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "trie-dfs",
      name: "Trie + DFS",
      tagline: "Store the path segments in a tree, then walk it: a marked node is a folder, so print it and stop - nothing below it can survive.",
      time: "O(total length)",
      space: "O(total length)",
      pseudocode: [
        "trie = {}",
        "for path in folder:",
        "    node = trie",
        "    for part in path.split('/')[1:]:",
        "        node = node.setdefault(part, {})",
        "    node['#'] = True",
        "result = []",
        "def dfs(node, prefix):",
        "    if '#' in node:",
        "        result.append(prefix)",
        "        return",
        "    for part, child in node.items():",
        "        if part != '#':",
        "            dfs(child, prefix + '/' + part)",
        "dfs(trie, '')",
        "return result",
      ],
      code: `def remove_subfolders(folder):
    trie = {}
    for path in folder:
        node = trie
        for part in path.split("/")[1:]:
            node = node.setdefault(part, {})
        node["#"] = True
    result = []
    def dfs(node, prefix):
        if "#" in node:
            result.append(prefix)
            return
        for part, child in node.items():
            if part != "#":
                dfs(child, prefix + "/" + part)
    dfs(trie, "")
    return result`,
      steps: [
        {
          title: "Insert /a: split into segments",
          body:
            "`path.split('/')` on `/a` gives `['', 'a']` - the leading empty piece is dropped with `[1:]`.\n\n`node.setdefault('a', {})` creates the child `a` if it does not exist yet, and moves `node` into it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "active" },
              pointers: [{ name: "path", index: 0 }],
            },
            { kind: "stack", label: "segments walked", items: [{ value: "a" }], topLabel: "node" },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "→ a", state: "active" },
                { key: "a", value: "no folder mark yet", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Mark a as a folder end",
          body:
            "After the segment loop, `node['#'] = True` records that a complete folder ends here. The `#` key is a marker, not a path segment.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "→ a" },
                { key: "a", value: "# = folder", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "node['#']", value: "True", state: "new" }] },
          ],
        },
        {
          title: "Insert /a/b",
          body:
            "Walk `a` (already exists), then create `b`, and mark `b`. Note what this means: `a` is already a folder, so the later DFS will stop at `a` and never even reach `a/b` - but the trie still stores it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "folder",
              values: ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "path", index: 1 }],
            },
            { kind: "stack", label: "segments walked", items: [{ value: "a" }, { value: "b" }], topLabel: "node" },
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "a", value: "# = folder", state: "found" },
                { key: "a/b", value: "# = folder", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Insert the rest of the paths",
          body:
            "`/c/d`, `/c/d/e` and `/c/f` build the `c` branch: `c → d → e` and `c → f`, with `#` at `d`, `e` and `f`.\n\n`c` itself is not a folder, so the DFS will have to keep descending there.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "→ a, c" },
                { key: "a", value: "# = folder", state: "found" },
                { key: "a/b", value: "# = folder", state: "muted" },
                { key: "c", value: "→ d, f" },
                { key: "c/d", value: "# = folder", state: "found" },
                { key: "c/d/e", value: "# = folder", state: "muted" },
                { key: "c/f", value: "# = folder", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Start DFS at the root",
          body:
            "`dfs(trie, '')` starts at the root with an empty prefix. The root has no `#`, so the loop over its children runs.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs(root)", args: 'prefix = ""', state: "active" }],
            },
            { kind: "stack", label: "path segments", items: [], topLabel: "prefix" },
          ],
        },
        {
          title: "Descend into a",
          body:
            "The first child of the root is `a` - the `#` marker itself is skipped by `if part != '#'` - so we recurse with `prefix + '/a'`.\n\nWhether `a` is a folder is only checked once we are inside `dfs(a)`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(a)", args: 'prefix = "/a"', state: "active" },
                { name: "dfs(root)", args: 'prefix = ""', state: "waiting" },
              ],
            },
            { kind: "stack", label: "path segments", items: [{ value: "a" }], topLabel: "prefix" },
          ],
        },
        {
          title: "a is a folder → emit /a and return",
          body:
            "`if '#' in node` is true for `a`: append the prefix `/a` to `result` and return immediately.\n\nThe `return` is what prunes the tree - `a/b` is never visited.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(a)", args: "# found → emit /a", state: "returning" },
                { name: "dfs(root)", args: 'prefix = ""', state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: ["/a"], states: { 0: "found" } },
            { kind: "hash", label: "trie", entries: [{ key: "a", value: "# = folder", state: "found" }, { key: "a/b", value: "never visited", state: "muted" }] },
          ],
        },
        {
          title: "c is not a folder → descend to d",
          body:
            "Back at the root, the next child is `c` - no `#`, so recurse into `c`, and from there into `d` (also no `#` at `c`).\n\nThe prefix grows segment by segment.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(d)", args: 'prefix = "/c/d"', state: "active" },
                { name: "dfs(c)", args: 'prefix = "/c"', state: "waiting" },
                { name: "dfs(root)", args: 'prefix = ""', state: "waiting" },
              ],
            },
            { kind: "stack", label: "path segments", items: [{ value: "c" }, { value: "d" }], topLabel: "prefix" },
          ],
        },
        {
          title: "d is a folder → emit /c/d and return",
          body:
            "`d` has `#`, so append `/c/d` and return - `c/d/e` is pruned just like `a/b` was.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(d)", args: "# found → emit /c/d", state: "returning" },
                { name: "dfs(c)", args: 'prefix = "/c"', state: "waiting" },
                { name: "dfs(root)", args: 'prefix = ""', state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: ["/a", "/c/d"], states: { 1: "found" } },
            { kind: "hash", label: "trie", entries: [{ key: "c/d", value: "# = folder", state: "found" }, { key: "c/d/e", value: "never visited", state: "muted" }] },
          ],
        },
        {
          title: "f is a folder → emit /c/f",
          body:
            "The last child of `c` is `f`, which has `#`: append `/c/f`. Every branch is now done.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(f)", args: "# found → emit /c/f", state: "returning" },
                { name: "dfs(c)", args: 'prefix = "/c"', state: "waiting" },
                { name: "dfs(root)", args: 'prefix = ""', state: "waiting" },
              ],
            },
            { kind: "array", label: "result", values: ["/a", "/c/d", "/c/f"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Return the result",
          body:
            "`dfs` has finished, so `result` is returned. Each folder was inserted once and each trie node was visited at most once - linear in the total length of the paths.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            { kind: "answer", label: "return", value: '["/a","/c/d","/c/f"]', sub: "O(total length) time · O(total length) space" },
          ],
        },
      ],
    },
  ],
};
