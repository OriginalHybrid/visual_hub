import type { Lesson } from "../../lib/types";

export const findDuplicateFileInSystem: Lesson = {
  question: 609,
  statement:
    "You are given a list of directory entries. Each entry looks like `\"dir f1(content1) f2(content2)\"`: a directory, then files with their contents in parentheses. Return groups of full file paths (`dir/filename`) that share identical content - only content shared by at least two files forms a group. Groups may be returned in any order.",
  example: {
    input:
      'paths = ["root/a 1.txt(abcd) 2.txt(efgh)", "root/c 3.txt(abcd)", "root/c/d 4.txt(efgh)", "root 5.txt(efgh)"]',
    output:
      '[["root/a/2.txt","root/c/d/4.txt","root/5.txt"], ["root/a/1.txt","root/c/3.txt"]]',
    explanation:
      "abcd is shared by root/a/1.txt and root/c/3.txt; efgh is shared by root/a/2.txt, root/c/d/4.txt and root/5.txt.",
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "compare-with-groups",
      name: "Compare with every group",
      tagline: "Collect every file first, then test it against the leader of each group already built.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "files = []                       # (full path, content)",
        "for entry in paths:",
        "    parts = entry.split(\" \")",
        "    for item in parts[1:]:",
        "        name, content = item.split(\"(\")",
        "        files.append((parts[0] + \"/\" + name, content[:-1]))",
        "groups = []",
        "for path, content in files:",
        "    for group in groups:",
        "        if group[0][1] == content:",
        "            group.append((path, content))",
        "            break",
        "    else:",
        "        groups.append([(path, content)])",
        "return [[p for p, _ in g] for g in groups if len(g) > 1]",
      ],
      code: `def find_duplicate(paths):
    files = []
    for entry in paths:
        parts = entry.split(" ")
        for item in parts[1:]:
            name, content = item.split("(")
            files.append((parts[0] + "/" + name, content[:-1]))

    groups = []
    for path, content in files:
        for group in groups:
            if group[0][1] == content:
                group.append((path, content))
                break
        else:
            groups.append([(path, content)])

    return [[p for p, _ in g] for g in groups if len(g) > 1]`,
      steps: [
        {
          title: "Split the first entry",
          body:
            "Each entry begins with a folder, followed by file tokens written as `name(content)`. Splitting on spaces separates them.\n\nFor `\"root/a 1.txt(abcd) 2.txt(efgh)\"` the folder is `root/a` and there are two file tokens. The `files` list is still empty - nothing is parsed yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'entry.split(" ")',
              values: ["root/a", "1.txt(abcd)", "2.txt(efgh)"],
              states: { 0: "active" },
              caption: "cell 0 is the folder; the rest are files",
            },
            { kind: "hash", label: "files", entries: [], emptyHint: "no files yet" },
          ],
        },
        {
          title: "1.txt(abcd) → root/a/1.txt · abcd",
          body:
            "Split the token on `(`: the name is `1.txt` and the raw content is `abcd)`. Slicing with `content[:-1]` drops the closing parenthesis → `abcd`.\n\nOnly now - after computing the path and the clean content - append the pair to `files`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "name", value: "1.txt" },
                { name: "content", value: "abcd)" },
                { name: "content[:-1]", value: "abcd", state: "found" },
              ],
            },
            { kind: "hash", label: "files", entries: [{ key: "root/a/1.txt", value: "abcd", state: "new" }] },
          ],
        },
        {
          title: "2.txt(efgh) → root/a/2.txt · efgh",
          body:
            "The same parsing for the second token: name `2.txt`, content `efgh`. `files` now holds both files of the first entry, in input order.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "name", value: "2.txt" },
                { name: "content[:-1]", value: "efgh", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "files",
              entries: [
                { key: "root/a/1.txt", value: "abcd" },
                { key: "root/a/2.txt", value: "efgh", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Parsing done - five files",
          body:
            "`root/c 3.txt(abcd)` adds one file, `root/c/d 4.txt(efgh)` adds one, and `root 5.txt(efgh)` adds one. Five pairs sit in `files`, each path prefixed by its folder.\n\nNow `groups = []` and the second loop starts: every file is compared with the first file of every existing group.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "files (path → content)",
              entries: [
                { key: "root/a/1.txt", value: "abcd", state: "active" },
                { key: "root/a/2.txt", value: "efgh" },
                { key: "root/c/3.txt", value: "abcd" },
                { key: "root/c/d/4.txt", value: "efgh" },
                { key: "root/5.txt", value: "efgh" },
              ],
            },
            { kind: "vars", items: [{ name: "files", value: "5" }, { name: "groups", value: "0" }] },
          ],
        },
        {
          title: "1.txt (abcd): no groups → new group",
          body:
            "First file: `root/a/1.txt`, content `abcd`. The inner loop over `groups` has nothing to compare against, so the `else` branch runs: `groups.append([(path, content)])`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "files",
              entries: [
                { key: "root/a/1.txt", value: "abcd", state: "found" },
                { key: "root/a/2.txt", value: "efgh", state: "muted" },
                { key: "root/c/3.txt", value: "abcd", state: "muted" },
                { key: "root/c/d/4.txt", value: "efgh", state: "muted" },
                { key: "root/5.txt", value: "efgh", state: "muted" },
              ],
            },
            { kind: "hash", label: "groups (leader content → paths)", entries: [{ key: "abcd", value: "root/a/1.txt", state: "new" }] },
          ],
        },
        {
          title: "2.txt (efgh): efgh ≠ abcd → new group",
          body:
            "Compare with the first group's leader: `abcd == efgh` is false, and no other group exists. The `else` branch opens a second group with `root/a/2.txt`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [{ name: "abcd == efgh", value: "false", state: "muted" }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abcd", value: "root/a/1.txt", state: "muted" },
                { key: "efgh", value: "root/a/2.txt", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3.txt (abcd): match → append",
          body:
            "`abcd == abcd` - the first group matches, so append `root/c/3.txt` and `break` out of the inner loop. The group now holds two files.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [{ name: "abcd == abcd", value: "true", state: "found" }],
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abcd", value: "root/a/1.txt, root/c/3.txt", state: "found" },
                { key: "efgh", value: "root/a/2.txt" },
              ],
            },
          ],
        },
        {
          title: "4.txt (efgh): matches group 2",
          body:
            "Compare `efgh` with group 1: mismatch. With group 2: `efgh == efgh`, so append `root/c/d/4.txt` there.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abcd", value: "root/a/1.txt, root/c/3.txt", state: "muted" },
                { key: "efgh", value: "root/a/2.txt, root/c/d/4.txt", state: "found" },
              ],
            },
          ],
        },
        {
          title: "5.txt (efgh): group 2 again",
          body:
            "The last file is `efgh` too, so group 2 ends with three paths.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "abcd", value: "root/a/1.txt, root/c/3.txt" },
                { key: "efgh", value: "root/a/2.txt, root/c/d/4.txt, root/5.txt", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "groups", value: "2" }] },
          ],
        },
        {
          title: "Keep only groups with 2+ files",
          body:
            "The final comprehension keeps just the paths of every group whose size exceeds 1. Both groups qualify - 2 files and 3 files.\n\nNothing was grouped here, only compared: every file was tested against each group leader, which is the O(n²) cost.",
          pseudoLine: 15,
          codeLine: 18,
          visual: [
            {
              kind: "answer",
              label: "return",
              value:
                '[["root/a/1.txt","root/c/3.txt"], ["root/a/2.txt","root/c/d/4.txt","root/5.txt"]]',
              sub: "group order is arbitrary",
            },
          ],
        },
      ],
    },
    {
      id: "sort-by-content",
      name: "Sort by content",
      tagline: "Sort (content, path) pairs so equal contents sit next to each other, then harvest runs.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "files = []                       # (content, full path)",
        "for entry in paths:",
        "    folder, *items = entry.split(\" \")",
        "    for item in items:",
        "        name, content = item.split(\"(\")",
        "        files.append((content[:-1], folder + \"/\" + name))",
        "files.sort()",
        "result, i = [], 0",
        "while i < len(files):",
        "    j = i",
        "    while j < len(files) and files[j][0] == files[i][0]:",
        "        j += 1",
        "    if j - i > 1:",
        "        result.append([p for _, p in files[i:j]])",
        "    i = j",
        "return result",
      ],
      code: `def find_duplicate(paths):
    files = []
    for entry in paths:
        folder, *items = entry.split(" ")
        for item in items:
            name, content = item.split("(")
            files.append((content[:-1], folder + "/" + name))

    files.sort()

    result, i = [], 0
    while i < len(files):
        j = i
        while j < len(files) and files[j][0] == files[i][0]:
            j += 1
        if j - i > 1:
            result.append([path for _, path in files[i:j]])
        i = j

    return result`,
      steps: [
        {
          title: "Flip each file to (content, path)",
          body:
            "Same parsing as before, but store the pair the other way round: content first. That is the field we will sort on.\n\nEach cell below is `content · full path`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "files",
              values: [
                "abcd · root/a/1.txt",
                "efgh · root/a/2.txt",
                "abcd · root/c/3.txt",
                "efgh · root/c/d/4.txt",
                "efgh · root/5.txt",
              ],
              states: { 0: "active" },
            },
          ],
        },
        {
          title: "Sort - equal contents become neighbours",
          body:
            "Python sorts tuples lexicographically: by content first, then by path. Every file with content `abcd` now sits in one block, every `efgh` file in the next.\n\nNo dictionary needed - duplicates are simply adjacent.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "files after sort",
              values: [
                "abcd · root/a/1.txt",
                "abcd · root/c/3.txt",
                "efgh · root/5.txt",
                "efgh · root/a/2.txt",
                "efgh · root/c/d/4.txt",
              ],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "abcd block, then efgh block",
            },
          ],
        },
        {
          title: "Scan the abcd run",
          body:
            "`i = 0` starts a run. `j` compares `files[j][0]` with `files[i][0]`: index 0 equal, index 1 equal, index 2 is `efgh` ≠ `abcd` → stop.\n\nThe run length is computed as `j - i = 2 - 0 = 2` before deciding anything.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "files",
              values: [
                "abcd · root/a/1.txt",
                "abcd · root/c/3.txt",
                "efgh · root/5.txt",
                "efgh · root/a/2.txt",
                "efgh · root/c/d/4.txt",
              ],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "run length", value: "2 − 0 = 2" }] },
          ],
        },
        {
          title: "2 > 1 → emit the group",
          body:
            "The run length 2 is greater than 1, so both paths are appended as one group. Then `i = j = 2` jumps over the whole run.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [{ key: "abcd", value: "root/a/1.txt, root/c/3.txt", state: "found" }],
            },
            { kind: "vars", items: [{ name: "i next", value: "2" }] },
          ],
        },
        {
          title: "Scan the efgh run",
          body:
            "`i = 2` starts the second run. `j` walks 2 → 3 → 4, all `efgh`, then reaches 5 = `len(files)` and stops because the array ends, not because of a mismatch.\n\nThe run length is `j - i = 5 - 2 = 3`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "files",
              values: [
                "abcd · root/a/1.txt",
                "abcd · root/c/3.txt",
                "efgh · root/5.txt",
                "efgh · root/a/2.txt",
                "efgh · root/c/d/4.txt",
              ],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 4 },
            },
            { kind: "vars", items: [{ name: "j", value: "5 = len(files)" }, { name: "run length", value: "5 − 2 = 3" }] },
          ],
        },
        {
          title: "3 > 1 → emit the second group",
          body:
            "Again the run is longer than one, so the three paths are appended. `i` becomes 5 and the outer loop ends.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "abcd", value: "root/a/1.txt, root/c/3.txt" },
                { key: "efgh", value: "root/5.txt, root/a/2.txt, root/c/d/4.txt", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return result",
          body:
            "Sorting costs O(n log n); the run scan is linear. No hash table is used, only adjacency after the sort.",
          pseudoLine: 16,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value:
                '[["root/a/1.txt","root/c/3.txt"], ["root/5.txt","root/a/2.txt","root/c/d/4.txt"]]',
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
    {
      id: "content-hash-map",
      name: "Content hash map",
      tagline: "One pass: content is the key, so equal contents land in the same bucket instantly.",
      time: "O(n · l)",
      space: "O(n · l)",
      pseudocode: [
        "files = {}                       # content -> [paths]",
        "for entry in paths:",
        "    folder, *items = entry.split(\" \")",
        "    for item in items:",
        "        name, content = item.split(\"(\")",
        "        key = content[:-1]",
        "        files.setdefault(key, []).append(folder + \"/\" + name)",
        "return [g for g in files.values() if len(g) > 1]",
      ],
      code: `def find_duplicate(paths):
    files = {}
    for entry in paths:
        folder, *items = entry.split(" ")
        for item in items:
            name, content = item.split("(")
            key = content[:-1]
            files.setdefault(key, []).append(folder + "/" + name)
    return [g for g in files.values() if len(g) > 1]`,
      steps: [
        {
          title: "One dictionary: content → paths",
          body:
            "The sort approach grouped equal contents by making them neighbours. A dictionary does the same job directly: the content itself is the key, so equal contents always hit the same bucket.\n\nStart with `files = {}` and take the first entry's tokens.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'entry.split(" ")',
              values: ["root/a", "1.txt(abcd)", "2.txt(efgh)"],
              states: { 0: "active" },
            },
            { kind: "hash", label: "files", entries: [], emptyHint: "empty dictionary" },
          ],
        },
        {
          title: "1.txt → key abcd: new bucket",
          body:
            "Split the token: name `1.txt`, raw content `abcd)`. Trim the `)` → key `abcd`.\n\nLook the key up: it is missing, so `setdefault` creates an empty list and appends `root/a/1.txt`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "name", value: "1.txt" },
                { name: "content[:-1]", value: "abcd", state: "found" },
                { name: "lookup abcd", value: "miss", state: "muted" },
              ],
            },
            { kind: "hash", label: "files", entries: [{ key: "abcd", value: "root/a/1.txt", state: "new" }] },
          ],
        },
        {
          title: "2.txt → key efgh: new bucket",
          body:
            "The second token gives key `efgh`. Not in the map yet, so a second bucket is created with `root/a/2.txt`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "content[:-1]", value: "efgh", state: "found" },
                { name: "lookup efgh", value: "miss", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "files",
              entries: [
                { key: "abcd", value: "root/a/1.txt" },
                { key: "efgh", value: "root/a/2.txt", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3.txt → key abcd: append",
          body:
            "`root/c 3.txt(abcd)` gives key `abcd` again. This time the lookup hits, so the existing list grows: `root/a/1.txt, root/c/3.txt`.\n\nNo comparisons with other files - just one dictionary probe.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [{ name: "lookup abcd", value: "hit", state: "found" }],
            },
            {
              kind: "hash",
              label: "files",
              entries: [
                { key: "abcd", value: "root/a/1.txt, root/c/3.txt", state: "found" },
                { key: "efgh", value: "root/a/2.txt" },
              ],
            },
          ],
        },
        {
          title: "4.txt → key efgh: append",
          body: "`root/c/d 4.txt(efgh)` hits the `efgh` bucket and appends its path.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "files",
              entries: [
                { key: "abcd", value: "root/a/1.txt, root/c/3.txt" },
                { key: "efgh", value: "root/a/2.txt, root/c/d/4.txt", state: "found" },
              ],
            },
          ],
        },
        {
          title: "5.txt → key efgh: append again",
          body:
            "`root 5.txt(efgh)` is the last file. The `efgh` bucket now holds three paths.\n\nEvery file was inserted exactly once - the loop is done.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "files",
              entries: [
                { key: "abcd", value: "root/a/1.txt, root/c/3.txt" },
                { key: "efgh", value: "root/a/2.txt, root/c/d/4.txt, root/5.txt", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "buckets", value: "2" }] },
          ],
        },
        {
          title: "Keep buckets with 2+ paths",
          body:
            "Filter the values: both buckets have more than one path, so both are returned.\n\nOne parse and one hash operation per file - O(n · l) for n files of average content length l.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "answer",
              label: "return",
              value:
                '[["root/a/1.txt","root/c/3.txt"], ["root/a/2.txt","root/c/d/4.txt","root/5.txt"]]',
              sub: "O(n · l) time · O(n · l) space",
            },
          ],
        },
      ],
    },
  ],
};
