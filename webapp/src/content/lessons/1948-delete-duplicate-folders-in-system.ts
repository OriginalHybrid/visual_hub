import type { Lesson } from "../../lib/types";

export const deleteDuplicateFoldersInSystem: Lesson = {
  question: 1948,
  statement:
    "Given the paths of folders in a file system, delete every folder that is identical to another folder. Two folders are identical when they contain the same non-empty set of identical subfolders, recursively - a folder with no subfolders is never a duplicate. Deleting a folder deletes everything inside it. Return the paths of all folders that remain.",
  example: {
    input: 'paths = [["a"],["c"],["d"],["a","b"],["c","b"],["d","a"]]',
    output: '[["d"],["d","a"]]',
    explanation:
      "a and c both contain exactly the folder b, so both are deleted. d contains a, which no other folder contains, so d and d/a survive.",
  },
  tags: ["Array", "String", "Trie", "Hash Function"],
  approaches: [
    {
      id: "pairwise-compare",
      name: "Pairwise subtree compare",
      tagline: "Describe each folder by everything underneath it, then compare every pair.",
      time: "O(t³)",
      space: "O(t · depth)",
      pseudocode: [
        "folders = every prefix of every path",
        "for each folder f:",
        "    subs[f] = {p[len(f):] for p in folders below f}",
        "for every pair f < g:",
        "    if subs[f] is non-empty and subs[f] == subs[g]:",
        "        mark f and g dead",
        "keep f if neither f nor any ancestor is dead",
        "return kept folders as lists",
      ],
      code: `def delete_duplicate_folder(paths):
    folders = sorted({tuple(path[:i]) for path in paths for i in range(1, len(path) + 1)})
    subs = {f: frozenset(p[len(f):] for p in folders if p[:len(f)] == f and p != f) for f in folders}
    dead = set()
    for i in range(len(folders)):
        for j in range(i + 1, len(folders)):
            f, g = folders[i], folders[j]
            if subs[f] and subs[f] == subs[g]:
                dead |= {f, g}
    alive = [f for f in folders if not any(f[:i] in dead for i in range(1, len(f) + 1))]
    return [list(f) for f in alive]`,
      steps: [
        {
          title: "Every prefix of every path is a folder",
          body:
            "`[\"a\", \"b\"]` really means two folders: `a` and `a/b`. Expanding every path into all of its prefixes gives the complete folder list - here 6 folders.\n\nSorting them keeps later comparisons in a fixed order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "folders",
              values: ["a", "a/b", "c", "c/b", "d", "d/a"],
              caption: "sorted full paths - 6 folders in total",
            },
            {
              kind: "vars",
              items: [{ name: "paths", value: "6 input paths" }],
            },
          ],
        },
        {
          title: "Describe each folder by what is under it",
          body:
            "For a folder `f`, collect the relative paths of everything below it: `subs[f] = {p[len(f):] for p in folders below f}`.\n\nThat set is the folder's whole shape: `a` and `c` both become `{b}`, while `d` becomes `{a}`. Every leaf gets the empty set.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "subs",
              entries: [
                { key: "a", value: "{b}" },
                { key: "a/b", value: "{}" },
                { key: "c", value: "{b}" },
                { key: "c/b", value: "{}" },
                { key: "d", value: "{a}" },
                { key: "d/a", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "Pair a vs c: {b} == {b}",
          body:
            "Compare the first interesting pair. `subs[a] = {b}` and `subs[c] = {b}` - equal, and not empty. So `a` and `c` are duplicates and both go into `dead`.\n\nThis is the pair that decides the example.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "subs[a]", value: "{b}" },
                { name: "subs[c]", value: "{b}" },
                { name: "equal", value: "True", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "dead", value: "{a, c}", state: "new" }],
            },
          ],
        },
        {
          title: "Pair a/b vs c/b: {} == {} but empty",
          body:
            "Two leaves also have equal sets - both are `{}` - but the check requires `subs[f]` to be **non-empty**. Every folder without subfolders looks the same, so treating them as duplicates would delete them all.\n\nThe empty set is skipped and both leaves stay.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "The non-empty rule",
            text: "This is exactly the LeetCode definition: identical means the same non-empty set of identical subfolders.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "subs[a/b]", value: "{}" },
                { name: "subs[c/b]", value: "{}" },
                { name: "equal but empty", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pair d vs a: {a} ≠ {b}",
          body:
            "Most pairs disagree. For example `subs[d] = {a}` while `subs[a] = {b}` - different contents, so neither is marked.\n\nAfter all 15 pairs only the `a` / `c` pair has marked anything.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "subs[d]", value: "{a}" },
                { name: "subs[a]", value: "{b}" },
                { name: "equal", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Final dead set: {a, c}",
          body:
            "Collecting every marked folder gives `dead = {a, c}`. Note that `d/a` is not there: it is a leaf, and its empty set was skipped.\n\nDeleting `a` and `c` implicitly deletes their children `a/b` and `c/b`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dead",
              values: ["a", "c"],
              states: { 0: "out", 1: "out" },
              caption: "folders whose whole subtree is removed",
            },
          ],
        },
        {
          title: "Keep folders with no dead ancestor",
          body:
            "A folder survives only if neither it nor any of its ancestors is dead. `d` and `d/a` pass; `a`, `a/b`, `c` and `c/b` are removed.\n\nReturn the surviving paths as lists.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: ["d", "d/a"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '[["d"], ["d", "a"]]',
              sub: "pairwise comparison, O(t³)",
            },
          ],
        },
      ],
    },
    {
      id: "serialized-signatures",
      name: "Serialized subtree signatures",
      tagline: "Serialize each subtree bottom-up; equal strings mean identical folders.",
      time: "O(t · s)",
      space: "O(t · s)",
      pseudocode: [
        "build the trie from every path",
        "groups = {}                   # signature -> folders with that shape",
        "def sign(node, path):",
        '    sig = "(" + children sorted by name as name + sign(child) + ")"',
        '    if path and sig != "()":     # leaves are never duplicates',
        "        groups[sig].append(path)",
        "    return sig",
        "sign(root, [])",
        "dead = folders whose signature is shared",
        "sweep the trie, skipping dead folders",
        "return result",
      ],
      code: `def delete_duplicate_folder(paths):
    tree = {}
    for path in paths:
        node = tree
        for name in path:
            node = node.setdefault(name, {})
    groups = {}
    def sign(node, path):
        sig = "(" + "".join(name + sign(child, path + [name]) for name, child in sorted(node.items())) + ")"
        if path and sig != "()":
            groups.setdefault(sig, []).append(path)
        return sig
    sign(tree, [])
    dead = {tuple(p) for group in groups.values() if len(group) > 1 for p in group}
    result = []
    def sweep(node, path):
        for name, child in node.items():
            if tuple(path + [name]) not in dead:
                result.append(path + [name])
                sweep(child, path + [name])
    sweep(tree, [])
    return result`,
      steps: [
        {
          title: "Build the trie",
          body:
            "Insert every path into a nested dictionary - one node per folder. The trie is the file system: `root` has children `a`, `c`, `d`; `a` and `c` each have `b`; `d` has `a`.\n\nThe order of insertion is irrelevant here because every signature is built from **sorted** children.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "tree (folder → children)",
              entries: [
                { key: "root", value: "a, c, d" },
                { key: "a", value: "b" },
                { key: "c", value: "b" },
                { key: "d", value: "a" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "leaves", value: "a/b, c/b, d/a" },
                { name: "leaf signature", value: '"()"' },
              ],
            },
          ],
        },
        {
          title: "A leaf signs as \"()\" - and is ignored",
          body:
            "`sign` runs post-order: it needs its children's signatures before it can build its own. At the leaf `b` the child list is empty, so the signature is just `\"()\"`.\n\nBecause every leaf produces that same string, the code refuses to record it (`sig != \"()\"`). Otherwise all leaves would look like duplicates.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "frames",
              label: "call stack (top = current)",
              frames: [
                { name: "sign(b)", state: "active" },
                { name: "sign(a)", state: "waiting" },
                { name: "sign(root)", state: "waiting" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [],
              emptyHint: "nothing recorded yet",
            },
            {
              kind: "vars",
              items: [{ name: "sig(b)", value: '"()"' }],
            },
          ],
        },
        {
          title: "a signs as \"(b())\" - a new shape",
          body:
            "Back in `a`, its only child is `b` with signature `\"()\"`. The parent's signature wraps each child as `name + child signature`: `\"(\" + \"b\" + \"()\" + \")\"` = `\"(b())\"`.\n\nIt is new, so `groups[\"(b())\"] = [a]`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [{ key: "(b())", value: "a", state: "new" }],
            },
            {
              kind: "vars",
              items: [{ name: "sig(a)", value: '"(b())"' }],
            },
          ],
        },
        {
          title: "c signs as \"(b())\" too - duplicate!",
          body:
            "`c` has exactly the same child structure as `a`, so it produces exactly the same string. The signature is already in `groups`, which means the two folders are identical.\n\nBoth `a` and `c` will be deleted.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [{ key: "(b())", value: "a, c", state: "found" }],
            },
            {
              kind: "vars",
              items: [{ name: "collision", value: "a and c share a signature", state: "found" }],
            },
          ],
        },
        {
          title: "d signs as \"(a())\" - unique",
          body:
            "`d` contains only the leaf `a`, so its signature is `\"(a())\"`. No other folder has that shape, and it is added as its own group.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "(b())", value: "a, c", state: "found" },
                { key: "(a())", value: "d", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The root caps the recursion",
          body:
            "Finally the root combines everything: `\"(a(b())c(b())d(a()))\"`. It is unique - and note that the root itself is never recorded, because it is not a folder (its path is empty).\n\nThe full signature is literally the whole tree written as text.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [{ name: "sig(root)", value: '"(a(b())c(b())d(a()))"' }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "(b())", value: "a, c", state: "found" },
                { key: "(a())", value: "d" },
              ],
            },
          ],
        },
        {
          title: "Dead = every path in a shared group",
          body:
            "Only `\"(b())\"` has more than one owner, so `dead = {a, c}`. The set comprehension turns each stored path list into a tuple so it can be looked up later.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "dead",
              values: ["a", "c"],
              states: { 0: "out", 1: "out" },
            },
          ],
        },
        {
          title: "Sweep the trie → [d, d/a]",
          body:
            "A final DFS walks the trie and stops at any dead folder, so `a` and `c` are never entered and their children disappear with them. `d` and `d/a` are appended.\n\nSignatures turn a structural comparison into plain string equality - one hash lookup per folder instead of comparing subtrees pair by pair.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "tree after deletion",
              entries: [
                { key: "root", value: "d", state: "found" },
                { key: "d", value: "a", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["d"], ["d", "a"]]',
              sub: "one signature per folder",
            },
          ],
        },
      ],
    },
    {
      id: "interned-ids",
      name: "Interned subtree IDs",
      tagline: "Map each distinct subtree shape to a small integer ID so comparisons are O(1).",
      time: "O(t log t)",
      space: "O(t)",
      pseudocode: [
        "build the trie from every path",
        "ids = {}                      # structural key -> integer id",
        "groups = {}                   # id -> folders with that structure",
        "def intern(node, path):",
        "    key = sorted (name, intern(child)) pairs",
        "    if key is empty: return -1  # all leaves share it",
        "    node_id = ids.setdefault(key, len(ids))",
        "    if path: groups[node_id].append(path)",
        "    return node_id",
        "intern(root, [])",
        "dead = folders in groups of size > 1",
        "sweep the trie, skipping dead folders",
        "return result",
      ],
      code: `def delete_duplicate_folder(paths):
    tree = {}
    for path in paths:
        node = tree
        for name in path:
            node = node.setdefault(name, {})
    ids, groups = {}, {}
    def intern(node, path):
        key = tuple(sorted((name, intern(child, path + [name])) for name, child in node.items()))
        if not key:
            return -1                    # every leaf has the same empty key
        node_id = ids.setdefault(key, len(ids))
        if path:
            groups.setdefault(node_id, []).append(path)
        return node_id
    intern(tree, [])
    dead = {tuple(p) for group in groups.values() if len(group) > 1 for p in group}
    result = []
    def sweep(node, path):
        for name, child in node.items():
            if tuple(path + [name]) not in dead:
                result.append(path + [name])
                sweep(child, path + [name])
    sweep(tree, [])
    return result`,
      steps: [
        {
          title: "Same trie, same idea",
          body:
            "Serializing subtrees to strings works, but a deep tree builds long strings over and over. Instead, give every **distinct structure** a small integer ID: the same shape always maps to the same number.\n\nTwo dictionaries do the job: `ids` maps a structural key to its ID, and `groups` maps an ID to the folders that have it.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "tree (folder → children)",
              entries: [
                { key: "root", value: "a, c, d" },
                { key: "a", value: "b" },
                { key: "c", value: "b" },
                { key: "d", value: "a" },
              ],
            },
          ],
        },
        {
          title: "Every leaf interns to −1",
          body:
            "A leaf has no children, so its key is the empty tuple. The code returns `−1` immediately - a single shared ID that is never registered, so leaves can never form a duplicate group.\n\nThat is the same trick as the `\"()\"` check from the string version, but cheaper.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "ids",
              entries: [],
              emptyHint: "the empty key is never stored",
            },
            {
              kind: "vars",
              items: [
                { name: "key(b)", value: "()" },
                { name: "id(b)", value: "−1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "a: key ((b, −1),) → id 0",
          body:
            "For `a`, the key is the sorted list of its children as `(name, child_id)` pairs: `((b, −1),)`.\n\nIt is not in `ids`, so it gets the next free ID, 0. Then `groups[0] = [a]`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "key(a)", value: "((b, −1),)" },
                { name: "id(a)", value: "0", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [{ key: "id 0", value: "a", state: "new" }],
            },
          ],
        },
        {
          title: "c: same key → same id 0",
          body:
            "`c` also has only the leaf child `b`, so its key is identical. `ids.setdefault` returns the existing 0 instead of creating a new ID.\n\n`groups[0]` now holds `[a, c]` - a collision, exactly like the duplicate signature.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "key(c)", value: "((b, −1),)" },
                { name: "id(c)", value: "0 (reused)", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [{ key: "id 0", value: "a, c", state: "found" }],
            },
          ],
        },
        {
          title: "d: key ((a, −1),) → id 1",
          body:
            "`d` contains only the leaf `a`, so its key is `((a, −1),)` - a different tuple, hence a brand new ID, 1.\n\nThe ID is really a fingerprint of the shape, and it is tiny: two integers so far.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "key(d)", value: "((a, −1),)" },
                { name: "id(d)", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "id 0", value: "a, c", state: "found" },
                { key: "id 1", value: "d", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The root: key ((a, 0), (c, 0), (d, 1))",
          body:
            "At the root the children are `a` (id 0), `c` (id 0) and `d` (id 1) - note that `a` and `c` contribute the **same** ID, which is why their shapes are recognized as equal. The root gets id 2.\n\nThe root's path is empty, so `if path` is false and it is not added to `groups`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "key(root)", value: "((a, 0), (c, 0), (d, 1))" },
                { name: "id(root)", value: "2", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "ids",
              entries: [
                { key: "((b, −1),)", value: "0" },
                { key: "((a, −1),)", value: "1" },
                { key: "((a, 0), (c, 0), (d, 1))", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Groups with 2+ folders are dead",
          body:
            "Only id 0 has more than one folder, so `dead = {a, c}` - the same set the string signatures produced.\n\nInstead of comparing long strings, the algorithm compared tiny integer tuples, and each key was hashed once.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "id 0", value: "a, c", state: "found" },
                { key: "id 1", value: "d" },
              ],
            },
            {
              kind: "array",
              label: "dead",
              values: ["a", "c"],
              states: { 0: "out", 1: "out" },
            },
          ],
        },
        {
          title: "Sweep → [d, d/a]",
          body:
            "The final DFS skips dead folders and collects the rest: `d` and `d/a`. Total work is dominated by hashing the child tuples, about `O(t log t)` for `t` folders - and no long strings are ever built.",
          pseudoLine: 12,
          codeLine: 21,
          note: {
            kind: "tip",
            title: "Why interning is the strongest version",
            text: "Equal structures collapse to equal IDs, so a parent's key is just a sorted tuple of (name, id) pairs. That keeps every key short no matter how deep the tree is.",
          },
          visual: [
            {
              kind: "array",
              label: "remaining",
              values: ["d", "d/a"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '[["d"], ["d", "a"]]',
              sub: "interned IDs · O(t log t)",
            },
          ],
        },
      ],
    },
  ],
};
