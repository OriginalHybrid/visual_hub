import type { Lesson } from "../../lib/types";

export const designInMemoryFileSystem: Lesson = {
  question: 588,
  statement:
    "Design an in-memory file system with four operations: `ls(path)` returns a directory's direct children in lexicographic order - or just the file's own name when `path` is a file - `mkdir(path)` creates a directory plus any missing parents, `addContentToFile(filePath, content)` creates a file or appends to it, and `readContentFromFile(filePath)` returns its text. Paths are absolute, start with `/`, and never end with `/` unless the path is `/`.",
  example: {
    input:
      'ops = FileSystem · ls("/") · mkdir("/a/b/c") · addContentToFile("/a/b/c/d", "hello") · ls("/") · ls("/a/b/c/d") · readContentFromFile("/a/b/c/d")',
    output: '[null, [], null, null, ["a"], ["d"], "hello"]',
    explanation:
      'The first ls runs on an empty file system, so it returns []. After mkdir and addContentToFile: listing / finds its one child a, listing the file path returns just ["d"], and reading it returns "hello". (This trace extends the official example with an extra ls of the file path.)',
  },
  tags: ["Design", "Trie", "Hash Table", "String"],
  approaches: [
    {
      id: "flat-path-map",
      name: "Flat path map",
      tagline: "One dictionary from full path to None-or-text. ls scans every stored path.",
      time: "ls O(P) · mkdir O(l) · add O(l + c)",
      space: "O(n + s)",
      pseudocode: [
        'nodes = {"/": None}          # path -> dir marker or file text',
        "def touch(path):            # create every prefix as a directory",
        '    for each prefix of path.split("/")[1:]:',
        "        nodes.setdefault(prefix, None)",
        "def mkdir(path): touch(path)",
        "def ls(path):",
        "    if nodes[path] is not None: return [last name of path]",
        "    scan stored paths for direct children under path",
        "    return sorted(children)",
        "def addContentToFile(filePath, content):",
        "    touch(filePath)",
        '    nodes[filePath] = (nodes[filePath] or "") + content',
        "def readContentFromFile(filePath): return nodes[filePath]",
      ],
      code: `class FileSystem:
    def __init__(self):
        self.nodes = {"/": None}

    def _touch(self, path):
        cur = ""
        for part in path.split("/")[1:]:
            cur += "/" + part
            self.nodes.setdefault(cur, None)

    def mkdir(self, path):
        self._touch(path)

    def ls(self, path):
        if self.nodes[path] is not None:
            return [path.split("/")[-1]]
        prefix = "/" if path == "/" else path + "/"
        names = {p[len(prefix):].split("/")[0]
                 for p in self.nodes
                 if p != path and p.startswith(prefix)}
        return sorted(names)

    def addContentToFile(self, filePath, content):
        self._touch(filePath)
        self.nodes[filePath] = (self.nodes[filePath] or "") + content

    def readContentFromFile(self, filePath):
        return self.nodes[filePath]`,
      steps: [
        {
          title: "Init: one entry for the root",
          body:
            "The whole file system is a single dictionary: **full path → value**. A directory maps to `None`; a file maps to its text.\n\nRight after `FileSystem()` the only path that exists is the root `/`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "hash", label: "nodes", entries: [{ key: "/", value: "dir (None)" }] }],
        },
        {
          title: 'ls("/"): first, is it a file?',
          body:
            "`ls` starts by looking the path up: `nodes['/']` is `None`, so `/` is a directory. Only after that check do we list its children.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "nodes", entries: [{ key: "/", value: "dir (None)", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "path", value: '"/"' },
                { name: "nodes[path]", value: "None → directory", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Scan for direct children → none",
          body:
            "For a directory we walk **every** stored path and keep the first name after the prefix. With prefix `/` and only `/` stored - excluded, it is the directory itself - nothing is found: `sorted({}) = []`.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "nodes", entries: [{ key: "/", value: "dir (None)" }] },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: '"/"' },
                { name: "children", value: "{}" },
                { name: "result", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'mkdir("/a/b/c"): split the path',
          body:
            "A path is just text, so the first job is splitting it into names: `'/a/b/c'.split('/')[1:]` = `['a', 'b', 'c']`.\n\nEach prefix of those names is a directory that must exist.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "path names",
              values: ["a", "b", "c"],
              states: { 0: "active" },
              indexLabels: [1, 2, 3],
              caption: "path.split('/')[1:] · index 0 is the first name",
            },
          ],
        },
        {
          title: "Create /a, /a/b and /a/b/c",
          body:
            "`setdefault` adds each prefix only if it is missing: `/a`, then `/a/b`, then `/a/b/c`. Existing entries are left untouched, so calling `mkdir` twice is harmless.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "/", value: "dir" },
                { key: "/a", value: "dir", state: "new" },
                { key: "/a/b", value: "dir", state: "new" },
                { key: "/a/b/c", value: "dir", state: "new" },
              ],
            },
          ],
        },
        {
          title: "addContentToFile: touch the file path",
          body:
            "`addContentToFile` reuses the same helper on the **file** path, so the folders - and the file entry itself - are created if they are missing.\n\nNothing about the content happens yet.",
          pseudoLine: 11,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "/", value: "dir" },
                { key: "/a", value: "dir" },
                { key: "/a/b", value: "dir" },
                { key: "/a/b/c", value: "dir" },
                { key: "/a/b/c/d", value: "dir (None)", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "filePath", value: '"/a/b/c/d"' },
                { name: "content", value: '"hello"' },
              ],
            },
          ],
        },
        {
          title: "Append the text",
          body:
            "A missing entry reads as `None`, so `(nodes[filePath] or '') + content` becomes `'' + 'hello' = 'hello'`.\n\nA second call with `'!'` would produce `'hello!'` - that expression is exactly how append works.",
          pseudoLine: 12,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "/", value: "dir" },
                { key: "/a", value: "dir" },
                { key: "/a/b", value: "dir" },
                { key: "/a/b/c", value: "dir" },
                { key: "/a/b/c/d", value: '"hello"', state: "found" },
              ],
            },
            { kind: "calc", label: "file value", left: '""', op: "+", right: '"hello"', result: '"hello"' },
          ],
        },
        {
          title: "ls('/') finds a real child",
          body:
            "Now the scan has something to find: every stored path starts with `/`, and the first name after the prefix is `a` for `/a`, `/a/b`, ... The set of direct children is `{a}` → `['a']`.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "/", value: "dir" },
                { key: "/a", value: 'dir → child "a"', state: "found" },
                { key: "/a/b", value: "dir" },
                { key: "/a/b/c", value: "dir" },
                { key: "/a/b/c/d", value: '"hello"' },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "prefix", value: '"/"' },
                { name: "children", value: "{a}" },
                { name: "result", value: '["a"]', state: "found" },
              ],
            },
          ],
        },
        {
          title: 'ls("/a/b/c/d") → ["d"]',
          body:
            "Here `nodes[path]` is the string `'hello'`, not `None` - so the path is a **file**. Files are listed as just their own name: the part after the last slash.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "nodes",
              entries: [
                { key: "/a/b/c", value: "dir" },
                { key: "/a/b/c/d", value: '"hello"', state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "nodes[path]", value: '"hello" → file', state: "active" },
                { name: "result", value: '["d"]', state: "found" },
              ],
            },
          ],
        },
        {
          title: "read returns the stored text",
          body:
            "Reading is one dictionary lookup: the text stored at the path is returned as-is.\n\nThe weakness of this design: `ls` scans **all** stored paths, so it is O(P) in the number of nodes. The trie approach fixes that.",
          pseudoLine: 13,
          codeLine: 28,
          visual: [
            { kind: "hash", label: "nodes", entries: [{ key: "/a/b/c/d", value: '"hello"', state: "found" }] },
            { kind: "answer", label: "return", value: '"hello"', sub: "nodes['/a/b/c/d']" },
          ],
        },
      ],
    },
    {
      id: "trie-dicts",
      name: "Trie of nested dicts",
      tagline: "Directories become dicts and files become strings - walk the path one name at a time.",
      time: "ls O(l + k log k) · others O(l)",
      space: "O(n + s)",
      pseudocode: [
        "root = {}                    # dir -> dict of children, file -> text",
        "def walk(path, create=False):",
        "    node = root",
        "    for name in path parts:",
        "        if create and name missing: node[name] = {}",
        "        node = node[name]",
        "    return node",
        "def mkdir(path): walk(path, create=True)",
        "def ls(path):",
        "    node = walk(path)",
        "    if node is text: return [last name]",
        "    return sorted(node keys)",
        "def addContentToFile(filePath, content):",
        "    parent_path, name = folder and last name of filePath",
        "    parent = walk(parent_path, create=True)",
        '    parent[name] = parent.get(name, "") + content',
        "def readContentFromFile(filePath): return walk(filePath)",
      ],
      code: `class FileSystem:
    def __init__(self):
        self.root = {}

    def _walk(self, path, create=False):
        node = self.root
        for name in filter(None, path.split("/")):
            if create and name not in node:
                node[name] = {}
            node = node[name]
        return node

    def ls(self, path):
        node = self._walk(path)
        if isinstance(node, str):
            return [path.split("/")[-1]]
        return sorted(node)

    def mkdir(self, path):
        self._walk(path, create=True)

    def addContentToFile(self, filePath, content):
        parent_path, name = filePath.rsplit("/", 1)
        parent = self._walk(parent_path, create=True)
        parent[name] = parent.get(name, "") + content

    def readContentFromFile(self, filePath):
        return self._walk(filePath)`,
      steps: [
        {
          title: "Init: an empty root dictionary",
          body:
            "Model the file system as a **trie of nested dicts**: a directory is a dict of names, and a file is a plain string. The root starts as `{}`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "hash", label: "root", entries: [], emptyHint: "empty directory" }],
        },
        {
          title: 'ls("/"): split the path',
          body:
            "`filter(None, '/'.split('/'))` drops the empty pieces, so `/` has **no parts** at all. There is nothing to descend into.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "path", value: '"/"' },
                { name: "parts", value: "[]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "walk returns the root → []",
          body:
            "With zero parts, `node` stays at the root. It is a dict, not a string, so `ls` returns `sorted({}) = []`.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "hash", label: "root", entries: [], emptyHint: "empty directory" },
            {
              kind: "vars",
              items: [
                { name: "node", value: "root" },
                { name: "result", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'mkdir("/a/b/c") walks with create',
          body:
            "`mkdir` is just `walk(path, create=True)`: the same walk, but allowed to create missing nodes along the way.\n\nFirst split the path: `['a', 'b', 'c']`.",
          pseudoLine: 8,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "path parts",
              values: ["a", "b", "c"],
              states: { 0: "active" },
              caption: "filter(None, path.split('/'))",
            },
          ],
        },
        {
          title: "Create 'a' under the root",
          body:
            "At name `a`: `create` is true and `a` is missing, so `node['a'] = {}` - a brand-new empty directory. Then descend into it.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "tree (path → contents)",
              entries: [{ key: "/", value: "{ a: {} }", state: "new" }],
            },
            { kind: "vars", items: [{ name: "node", value: "/a (just created)", state: "active" }] },
          ],
        },
        {
          title: "Same for 'b' and 'c'",
          body:
            "The loop repeats: `b` is missing inside `/a`, then `c` is missing inside `/a/b`. After three iterations the chain `/a/b/c` exists, each level an empty dict.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "tree (path → contents)",
              entries: [
                { key: "/", value: "{ a }" },
                { key: "/a", value: "{ b }", state: "new" },
                { key: "/a/b", value: "{ c }", state: "new" },
                { key: "/a/b/c", value: "{ }", state: "new" },
              ],
            },
          ],
        },
        {
          title: "add: split folder and name",
          body:
            "A file path is one name deeper than its folder. `'/a/b/c/d'.rsplit('/', 1)` gives `('/a/b/c', 'd')`.\n\nEverything except the last name must already be a directory.",
          pseudoLine: 14,
          codeLine: 23,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "parent_path", value: '"/a/b/c"', state: "active" },
                { name: "name", value: '"d"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Walk the folder - every part exists",
          body:
            "`_walk('/a/b/c', create=True)` descends `a → b → c`. Nothing is missing, so `create` never fires; it returns the node for `/a/b/c`.",
          pseudoLine: 15,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "tree (path → contents)",
              entries: [
                { key: "/", value: "{ a }" },
                { key: "/a", value: "{ b }" },
                { key: "/a/b", value: "{ c }" },
                { key: "/a/b/c", value: "{ }", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "parent", value: "node /a/b/c" }] },
          ],
        },
        {
          title: "Store the file: '' + 'hello'",
          body:
            "`parent.get('d', '')` is `''` for a new file, so `parent['d']` becomes `'hello'`. If `d` already existed, the old text would be kept and the new content appended.",
          pseudoLine: 16,
          codeLine: 25,
          visual: [
            {
              kind: "hash",
              label: "tree (path → contents)",
              entries: [
                { key: "/a/b/c", value: "{ d: 'hello' }" },
                { key: "/a/b/c/d", value: '"hello"', state: "new" },
              ],
            },
            { kind: "calc", label: "file value", left: '""', op: "+", right: '"hello"', result: '"hello"' },
          ],
        },
        {
          title: "ls('/') → ['a']",
          body:
            "Walk to the root - it has exactly one key, `a` - then sort: `['a']`. The trie lists a directory's children without looking at unrelated paths.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "tree (path → contents)",
              entries: [
                { key: "/", value: "{ a }", state: "found" },
                { key: "/a", value: "{ b }" },
                { key: "/a/b", value: "{ c }" },
                { key: "/a/b/c", value: "{ d }" },
              ],
            },
          ],
        },
        {
          title: 'ls(file) → ["d"]',
          body:
            "Walking `/a/b/c/d` lands on the string `'hello'`. `isinstance(node, str)` is true, so the path is a file and the answer is the last path name.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "tree (path → contents)",
              entries: [{ key: "/a/b/c/d", value: '"hello"', state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "node", value: '"hello" (str)', state: "active" },
                { name: "result", value: '["d"]', state: "found" },
              ],
            },
          ],
        },
        {
          title: "read walks and returns the text",
          body:
            "`readContentFromFile` is the same walk with no listing: it returns the string stored at the node.\n\nEvery operation costs one step per path component - `l` - plus sorting `k` children for `ls`.",
          pseudoLine: 17,
          codeLine: 28,
          visual: [
            {
              kind: "hash",
              label: "tree (path → contents)",
              entries: [{ key: "/a/b/c/d", value: '"hello"', state: "found" }],
            },
            { kind: "answer", label: "return", value: '"hello"', sub: "walk('/a/b/c/d')" },
          ],
        },
      ],
    },
    {
      id: "dual-index",
      name: "Path map + children index",
      tagline: "Keep the flat path map, but also store each directory's child names - ls becomes a set lookup.",
      time: "ls O(k log k) · mkdir O(l) · add O(l + c)",
      space: "O(n + s)",
      pseudocode: [
        'content = {"/": None}        # path -> dir marker or text',
        'children = {"/": set()}      # dir -> direct child names',
        "def ensure(path):           # create missing prefixes, return deepest",
        '    cur = ""',
        "    for name in path parts:",
        '        parent, cur = cur or "/", cur + "/" + name',
        "        if cur not in content:",
        "            content[cur] = None",
        "            children[parent].add(name)",
        '    return cur or "/"',
        "def ls(path):",
        "    if content[path] is not None: return [last name]",
        "    return sorted(children[path])",
        "def mkdir(path): ensure(path)",
        "def addContentToFile(filePath, content):",
        "    parent_path, name = folder and last name of filePath",
        "    parent = ensure(parent_path)",
        "    children[parent].add(name)",
        '    content[filePath] = content.get(filePath, "") + content',
        "def readContentFromFile(filePath): return content[filePath]",
      ],
      code: `class FileSystem:
    def __init__(self):
        self.content = {"/": None}
        self.children = {"/": set()}

    def _ensure(self, path):
        cur = ""
        for name in filter(None, path.split("/")):
            parent = cur or "/"
            cur += "/" + name
            if cur not in self.content:
                self.content[cur] = None
                self.children.setdefault(parent, set()).add(name)
        return cur or "/"

    def ls(self, path):
        if self.content[path] is not None:
            return [path.rsplit("/", 1)[-1]]
        return sorted(self.children.get(path, set()))

    def mkdir(self, path):
        self._ensure(path)

    def addContentToFile(self, filePath, content):
        parent_path, name = filePath.rsplit("/", 1)
        parent = self._ensure(parent_path)
        if filePath not in self.content:
            self.children.setdefault(parent, set()).add(name)
        self.content[filePath] = self.content.get(filePath, "") + content

    def readContentFromFile(self, filePath):
        return self.content[filePath]`,
      steps: [
        {
          title: "Init: two indexes",
          body:
            "Keep the path map from approach 1, but add a second index: `children[dir]` is the set of names directly inside. `ls` becomes a set lookup instead of a full scan.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "content", entries: [{ key: "/", value: "dir (None)" }] },
            { kind: "hash", label: "children", entries: [{ key: "/", value: "∅" }] },
          ],
        },
        {
          title: "ls('/'): directory → sorted children",
          body:
            "`content['/']` is `None`, so `/` is not a file. Return `sorted(children['/'])` = `sorted(∅)` = `[]` - no scanning of other paths.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "content", entries: [{ key: "/", value: "dir (None)", state: "active" }] },
            { kind: "hash", label: "children", entries: [{ key: "/", value: "∅" }] },
            { kind: "vars", items: [{ name: "result", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: 'mkdir("/a/b/c"): split the path',
          body:
            "The names to ensure are `['a', 'b', 'c']`. `_ensure` walks the prefixes left to right, creating whatever is missing.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "path names",
              values: ["a", "b", "c"],
              states: { 0: "active" },
              caption: "filter(None, path.split('/'))",
            },
          ],
        },
        {
          title: "ensure '/a': create and register it",
          body:
            "First iteration: `parent = '/'` and `cur = '/a'`. It is not in `content`, so we add `content['/a'] = None` **and** register `a` in `children['/']` - both indexes stay in sync.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "content",
              entries: [
                { key: "/", value: "dir" },
                { key: "/a", value: "dir", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "/", value: "{ a }", state: "new" },
                { key: "/a", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "ensure '/a/b' and '/a/b/c'",
          body:
            "The loop repeats: `b` is created under `/a`, then `c` under `/a/b`. Just like `mkdir -p`, the whole chain exists at the end.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "content",
              entries: [
                { key: "/a", value: "dir" },
                { key: "/a/b", value: "dir", state: "new" },
                { key: "/a/b/c", value: "dir", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "/", value: "{ a }" },
                { key: "/a", value: "{ b }" },
                { key: "/a/b", value: "{ c }", state: "new" },
                { key: "/a/b/c", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "add: split folder and name",
          body:
            "`'/a/b/c/d'.rsplit('/', 1)` gives the folder `/a/b/c` and the name `d`.\n\nThe folder is ensured first; the name is handled after that.",
          pseudoLine: 16,
          codeLine: 25,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "parent_path", value: '"/a/b/c"', state: "active" },
                { name: "name", value: '"d"', state: "active" },
              ],
            },
          ],
        },
        {
          title: "Register 'd' under its folder",
          body:
            "`_ensure('/a/b/c')` finds every prefix present, so it creates nothing and returns `/a/b/c`. Since `/a/b/c/d` is new, add `d` to `children['/a/b/c']`.",
          pseudoLine: 18,
          codeLine: 28,
          visual: [
            {
              kind: "hash",
              label: "children",
              entries: [
                { key: "/a/b/c", value: "{ d }", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "parent", value: '"/a/b/c"' }] },
          ],
        },
        {
          title: "Store the text",
          body:
            "`content.get(filePath, '') + 'hello'` = `'hello'` for a new file. For an existing file the old text is the base, so the new text is appended.",
          pseudoLine: 19,
          codeLine: 29,
          visual: [
            {
              kind: "hash",
              label: "content",
              entries: [{ key: "/a/b/c/d", value: '"hello"', state: "new" }],
            },
            { kind: "calc", label: "file value", left: '""', op: "+", right: '"hello"', result: '"hello"' },
          ],
        },
        {
          title: "ls('/') → ['a']",
          body:
            "`children['/']` is `{'a'}` - already exactly the direct children, no scanning. Sort it: `['a']`.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "children", entries: [{ key: "/", value: "{ a }", state: "found" }] },
            { kind: "vars", items: [{ name: "result", value: '["a"]', state: "found" }] },
          ],
        },
        {
          title: 'ls(file) → ["d"]',
          body:
            "`content['/a/b/c/d']` is text, so the path is a file: return its name, the part after the last slash.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "content", entries: [{ key: "/a/b/c/d", value: '"hello"', state: "found" }] },
            { kind: "vars", items: [{ name: "result", value: '["d"]', state: "found" }] },
          ],
        },
        {
          title: "read → one hash lookup",
          body:
            "`readContentFromFile` just returns `content[filePath]`.\n\nEvery operation is O(path length `l`), and `ls` is O(k log k) for `k` children - the best of both indexes.",
          pseudoLine: 20,
          codeLine: 32,
          visual: [
            { kind: "hash", label: "content", entries: [{ key: "/a/b/c/d", value: '"hello"', state: "found" }] },
            { kind: "answer", label: "return", value: '"hello"', sub: "O(l) lookup · no scan" },
          ],
        },
      ],
    },
  ],
};
