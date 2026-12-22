import type { Lesson } from "../../lib/types";

export const synonymousSentences: Lesson = {
  question: 1258,
  statement:
    "You are given pairs of synonyms and a sentence `text`. Synonyms are symmetric and transitive, so any word may be replaced by any word in its synonym group. Return every sentence that can be built this way, sorted lexicographically.",
  example: {
    input:
      'synonyms = [["happy","joy"],["sad","sorrow"],["joy","cheerful"]], text = "I am happy today but was sad yesterday"',
    output:
      '["I am cheerful today but was sad yesterday","I am cheerful today but was sorrow yesterday","I am happy today but was sad yesterday","I am happy today but was sorrow yesterday","I am joy today but was sad yesterday","I am joy today but was sorrow yesterday"]',
    explanation:
      "happy, joy and cheerful form one group (joy links them), sad and sorrow another. 3 choices × 2 choices = 6 sentences, each with the untouched words in place.",
  },
  tags: ["Array", "Hash Table", "String", "Union Find", "Backtracking"],
  approaches: [
    {
      id: "graph-search-per-word",
      name: "Graph search per word",
      tagline: "For every word in the text, walk the synonym graph and collect everything reachable, then take the product.",
      time: "O(W·(V+E) + P·L)",
      space: "O(V+E + P·L)",
      pseudocode: [
        "graph = every synonym pair, both directions",
        "for word in text.split():",
        "    seen, stack = {word}, [word]",
        "    while stack:                # collect everything reachable",
        "        w = stack.pop()",
        "        for nxt in graph[w]: if nxt is new: push it",
        "    options.append(sorted(seen))",
        "return all combinations joined with spaces",
      ],
      code: `import itertools

def generate_sentences(synonyms, text):
    graph = {}
    for a, b in synonyms:
        graph.setdefault(a, []).append(b)
        graph.setdefault(b, []).append(a)
    options = []
    for word in text.split():
        seen, stack = {word}, [word]
        while stack:
            w = stack.pop()
            for nxt in graph.get(w, []):
                if nxt not in seen:
                    seen.add(nxt)
                    stack.append(nxt)
        options.append(sorted(seen))
    return [" ".join(c) for c in itertools.product(*options)]`,
      steps: [
        {
          title: "Three pairs, one hidden component",
          body:
            "`synonyms` lists three pairs. happy ↔ joy and joy ↔ cheerful: because joy appears twice, happy and cheerful end up connected even though no single pair mentions both.\n\nThe text has 8 words, but only happy and sad have alternatives.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "text (words)",
              values: ["I", "am", "happy", "today", "but", "was", "sad", "yesterday"],
              states: { 2: "active", 6: "active" },
            },
            {
              kind: "hash",
              label: "synonyms (pairs)",
              entries: [
                { key: "happy", value: "joy" },
                { key: "sad", value: "sorrow" },
                { key: "joy", value: "cheerful" },
              ],
            },
          ],
        },
        {
          title: "Adjacency for both directions",
          body:
            "For each pair, append the other word on both sides: `graph[happy] = [joy]`, `graph[joy] = [happy, cheerful]`, and so on. Synonyms can now be found by walking edges instead of rescanning the pair list.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "cheerful", value: "joy" },
                { key: "happy", value: "joy" },
                { key: "joy", value: "happy, cheerful" },
                { key: "sad", value: "sorrow" },
                { key: "sorrow", value: "sad" },
              ],
            },
          ],
        },
        {
          title: "word = happy: seed the search",
          body:
            "Each text word gets its own search. Start `seen = {happy}` and `stack = [happy]`: the stack holds words whose neighbours still need checking, the set holds everything already reached.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text (words)",
              values: ["I", "am", "happy", "today", "but", "was", "sad", "yesterday"],
              states: { 2: "active" },
              pointers: [{ name: "word", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "happy", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "happy", value: "✓" }],
            },
          ],
        },
        {
          title: "Pop happy → push joy",
          body:
            "Pop the top: `w = happy`. Its only neighbour is `graph[happy] = [joy]`; joy is not in `seen`, so it is added to the set and pushed on the stack.\n\nOne step of the walk, one new word.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "graph (row)",
              entries: [{ key: "happy", value: "joy", state: "active" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "joy", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "happy", value: "✓", state: "muted" },
                { key: "joy", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop joy → push cheerful",
          body:
            "`graph[joy] = [happy, cheerful]`. happy is already in `seen` so it is skipped; cheerful is new and gets pushed.\n\nThis is the transitivity in action: happy never listed cheerful, but the walk found it.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "graph (row)",
              entries: [{ key: "joy", value: "happy, cheerful", state: "active" }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "cheerful", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "happy", value: "✓", state: "muted" },
                { key: "joy", value: "✓", state: "muted" },
                { key: "cheerful", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Stack empty → options[2] recorded",
          body:
            "Pop cheerful: its neighbour joy is already seen, so nothing is pushed and the stack is empty. The search is over.\n\n`sorted(seen)` gives `[cheerful, happy, joy]` - the three words that can stand in for happy, sorted for a stable output order.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [],
            },
            {
              kind: "hash",
              label: "seen (final for happy)",
              entries: [
                { key: "cheerful", value: "✓", state: "found" },
                { key: "happy", value: "✓", state: "found" },
                { key: "joy", value: "✓", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "options[2]", value: "[cheerful, happy, joy]", state: "found" }],
            },
          ],
        },
        {
          title: "word = sad: another search",
          body:
            "From sad the walk finds `[sad, sorrow]`: pop sad → push sorrow, pop sorrow → sad is already seen. Every other word has no graph entry, so its search returns just itself.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [],
            },
            {
              kind: "hash",
              label: "seen (final for sad)",
              entries: [
                { key: "sad", value: "✓", state: "found" },
                { key: "sorrow", value: "✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "One option list per word",
          body:
            "After the loop over the text, `options` has 8 entries - one per word. Six of them are singletons: I, am, today, but, was, yesterday have no synonyms at all.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "options",
              entries: [
                { key: "I", value: "I", state: "muted" },
                { key: "am", value: "am", state: "muted" },
                { key: "happy", value: "cheerful, happy, joy", state: "found" },
                { key: "today", value: "today", state: "muted" },
                { key: "but", value: "but", state: "muted" },
                { key: "was", value: "was", state: "muted" },
                { key: "sad", value: "sad, sorrow", state: "found" },
                { key: "yesterday", value: "yesterday", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Multiply the choices",
          body:
            "A sentence picks one option for every position. happy contributes 3 choices, sad contributes 2, and the six fixed words contribute 1 each:\n\n`3 × 2 = 6` combinations - `itertools.product` enumerates exactly those.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "calc",
              label: "number of sentences",
              left: "3",
              op: "×",
              right: "2",
              result: "6",
            },
            {
              kind: "vars",
              items: [
                { name: "happy", value: "3 choices" },
                { name: "sad", value: "2 choices" },
                { name: "others", value: "1 choice each" },
              ],
            },
          ],
        },
        {
          title: "Join each combination",
          body:
            "`product` yields the tuples in order because every option list is sorted, so the joined sentences are already sorted - cheerful before happy before joy, and sad before sorrow.\n\nThe first sentence is \"I am cheerful today but was sad yesterday\" and the last is \"I am joy today but was sorrow yesterday\".",
          pseudoLine: 8,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why the output is sorted",
            text: "product varies the leftmost list slowest, and each list is sorted, so the tuples come out lexicographically - and joining preserves that order.",
          },
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "0", value: "I am cheerful today but was sad yesterday" },
                { key: "1", value: "I am cheerful today but was sorrow yesterday" },
                { key: "2", value: "I am happy today but was sad yesterday" },
                { key: "3", value: "I am happy today but was sorrow yesterday" },
                { key: "4", value: "I am joy today but was sad yesterday" },
                { key: "5", value: "I am joy today but was sorrow yesterday" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "6 sentences",
              sub: "sorted · happy/cheerful/joy × sad/sorrow",
            },
          ],
        },
      ],
    },
    {
      id: "components-then-product",
      name: "Group components once",
      tagline: "Traverse each connected component a single time, then reuse the group for every word in the text.",
      time: "O(V+E + P·L)",
      space: "O(V+E + P·L)",
      pseudocode: [
        "graph = every synonym pair, both directions",
        "group_of = {}                 # word → its group list",
        "for start in graph:",
        "    walk the component, collecting every member",
        "    sort the members once",
        "words = [group_of.get(w, [w]) for w in text.split()]",
        "return all combinations joined",
      ],
      code: `import itertools

def generate_sentences(synonyms, text):
    graph = {}
    for a, b in synonyms:
        graph.setdefault(a, []).append(b)
        graph.setdefault(b, []).append(a)
    group_of = {}
    for start in graph:
        members, stack = [], [start]
        while stack:
            w = stack.pop()
            if w in group_of:
                continue
            group_of[w] = members
            members.append(w)
            stack.extend(graph[w])
        members.sort()
    words = [group_of.get(w, [w]) for w in text.split()]
    return [" ".join(c) for c in itertools.product(*words)]`,
      steps: [
        {
          title: "Same adjacency map",
          body:
            "The graph is built exactly as in the first approach - each pair adds an edge in both directions.\n\nThe difference is what we do with it: instead of searching it again for every text word, we walk it once and label whole components.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "cheerful", value: "joy" },
                { key: "happy", value: "joy" },
                { key: "joy", value: "happy, cheerful" },
                { key: "sad", value: "sorrow" },
                { key: "sorrow", value: "sad" },
              ],
            },
          ],
        },
        {
          title: "Start a group at happy",
          body:
            "`group_of` will map every word to the list of its whole component. Start a fresh group at happy with an empty member list and a stack holding just that word.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "happy", state: "active" }],
              topLabel: "top",
            },
            { kind: "hash", label: "group_of", entries: [], emptyHint: "nothing grouped yet" },
            { kind: "vars", items: [{ name: "members", value: "[]" }] },
          ],
        },
        {
          title: "Pop happy: join the group",
          body:
            "happy is not in `group_of` yet, so it is assigned to the current member list and appended. Then its neighbours are pushed: `stack.extend(graph[happy])` adds joy.\n\nEvery member will point at the **same** list object, which is why sorting it once fixes the whole group.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "joy", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "group_of",
              entries: [{ key: "happy", value: "(members)", state: "new" }],
            },
            { kind: "vars", items: [{ name: "members", value: "[happy]" }] },
          ],
        },
        {
          title: "Pop joy → push cheerful",
          body:
            "joy joins the group too, and `stack.extend(graph[joy])` pushes happy and cheerful. happy is pushed again - the `if w in group_of` guard will skip it when it is popped.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [
                { value: "happy", state: "muted" },
                { value: "cheerful", state: "found" },
              ],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "group_of",
              entries: [
                { key: "happy", value: "(members)", state: "muted" },
                { key: "joy", value: "(members)", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "members", value: "[happy, joy]" }] },
          ],
        },
        {
          title: "Drain the stack, sort the group",
          body:
            "cheerful joins, then the repeated happy and joy are popped and skipped by the guard. When the stack is empty the component is complete: `[happy, joy, cheerful]`.\n\n`members.sort()` rewrites the shared list to `[cheerful, happy, joy]`.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "hash",
              label: "group_of",
              entries: [
                { key: "happy", value: "[cheerful, happy, joy]", state: "found" },
                { key: "joy", value: "[cheerful, happy, joy]", state: "found" },
                { key: "cheerful", value: "[cheerful, happy, joy]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Next start: sad; grouped ones skip",
          body:
            "The outer loop continues with sad, which is ungrouped, so a second component `[sad, sorrow]` is collected and sorted. The later starts sorrow and cheerful are already in `group_of`, so the guard continues immediately.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "group_of",
              entries: [
                { key: "happy", value: "[cheerful, happy, joy]", state: "muted" },
                { key: "joy", value: "[cheerful, happy, joy]", state: "muted" },
                { key: "cheerful", value: "[cheerful, happy, joy]", state: "muted" },
                { key: "sad", value: "[sad, sorrow]", state: "found" },
                { key: "sorrow", value: "[sad, sorrow]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Map every text word to its group",
          body:
            "For each word of the text: if it is in `group_of`, use its group list; otherwise wrap the word in a one-element list. The six words without synonyms stay singletons.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "text (words)",
              values: ["I", "am", "happy", "today", "but", "was", "sad", "yesterday"],
              states: { 2: "found", 6: "found" },
            },
            {
              kind: "hash",
              label: "words (options per position)",
              entries: [
                { key: "0", value: "[I]" },
                { key: "1", value: "[am]" },
                { key: "2", value: "[cheerful, happy, joy]", state: "found" },
                { key: "3", value: "[today]" },
                { key: "4", value: "[but]" },
                { key: "5", value: "[was]" },
                { key: "6", value: "[sad, sorrow]", state: "found" },
                { key: "7", value: "[yesterday]" },
              ],
            },
          ],
        },
        {
          title: "Multiply: 3 × 2 = 6",
          body:
            "The groups are already built, so the product costs no extra grouping work - the answer size is the only driver:\n\n`3 × 2 = 6` sentences.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "calc",
              label: "number of sentences",
              left: "3",
              op: "×",
              right: "2",
              result: "6",
            },
          ],
        },
        {
          title: "Join and return",
          body:
            "Joining each tuple with spaces gives the same 6 sorted sentences. Compared with the first approach, the graph was searched once instead of once per word.",
          pseudoLine: 7,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "0", value: "I am cheerful today but was sad yesterday" },
                { key: "1", value: "I am cheerful today but was sorrow yesterday" },
                { key: "2", value: "I am happy today but was sad yesterday" },
                { key: "3", value: "I am happy today but was sorrow yesterday" },
                { key: "4", value: "I am joy today but was sad yesterday" },
                { key: "5", value: "I am joy today but was sorrow yesterday" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "6 sentences",
              sub: "O(V+E + P·L) · each component walked once",
            },
          ],
        },
      ],
    },
    {
      id: "union-find-product",
      name: "Union-find + product",
      tagline: "Union each pair into one forest, bucket words by root, then multiply the sorted buckets.",
      time: "O((V+E)·α(V) + P·L)",
      space: "O(V+E + P·L)",
      pseudocode: [
        "parent = {}                  # union-find forest",
        "find(x) = root of x, compressing the path",
        "for a, b in synonyms:",
        "    ra, rb = find(a), find(b)",
        "    if ra != rb: parent[ra] = rb",
        "groups = every word bucketed by find(word)",
        "words = [sorted(group) for each text word]",
        "return all combinations joined",
      ],
      code: `import itertools

def generate_sentences(synonyms, text):
    parent = {}
    def find(x):
        parent.setdefault(x, x)
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for a, b in synonyms:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
    groups = {}
    for w in parent:
        groups.setdefault(find(w), []).append(w)
    words = [sorted(groups[find(w)]) if w in parent else [w] for w in text.split()]
    return [" ".join(c) for c in itertools.product(*words)]`,
      steps: [
        {
          title: "An empty forest",
          body:
            "Union-find stores one link per word: `parent[x]` points towards x's root. The forest starts empty - nothing is connected yet.\n\nEach synonym pair will add (at most) one link.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "parent", entries: [], emptyHint: "no links yet" },
            {
              kind: "hash",
              label: "synonyms (pairs)",
              entries: [
                { key: "1", value: "happy, joy" },
                { key: "2", value: "sad, sorrow" },
                { key: "3", value: "joy, cheerful" },
              ],
            },
          ],
        },
        {
          title: "happy and joy: link the roots",
          body:
            "First compute the roots: `find(happy) = happy` and `find(joy) = joy` - both are their own root, and they differ.\n\nSo the decision is to union: `parent[happy] = joy`.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "find(happy)", value: "happy" },
                { name: "find(joy)", value: "joy" },
                { name: "same root?", value: "no", state: "muted" },
              ],
            },
            { kind: "hash", label: "parent", entries: [{ key: "happy", value: "joy", state: "new" }] },
          ],
        },
        {
          title: "sad and sorrow: link the roots",
          body:
            "`find(sad) = sad`, `find(sorrow) = sorrow`, different roots - so `parent[sad] = sorrow`. Two separate trees now exist.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "find(sad)", value: "sad" },
                { name: "find(sorrow)", value: "sorrow" },
                { name: "same root?", value: "no", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "happy", value: "joy", state: "muted" },
                { key: "sad", value: "sorrow", state: "new" },
              ],
            },
          ],
        },
        {
          title: "joy and cheerful: link again",
          body:
            "`find(joy) = joy` and `find(cheerful) = cheerful` - still different, so `parent[joy] = cheerful`.\n\nhappy now points at joy, which points at cheerful: a chain with one root.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "find(joy)", value: "joy" },
                { name: "find(cheerful)", value: "cheerful" },
                { name: "same root?", value: "no", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "happy", value: "joy", state: "muted" },
                { key: "joy", value: "cheerful", state: "new" },
                { key: "sad", value: "sorrow", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "find(happy) compresses the chain",
          body:
            "Bucketing calls `find` for every word. For happy the walk is happy → joy → cheerful, and path compression rewrites `parent[happy] = cheerful` on the way back.\n\nLater finds from happy take one hop instead of three.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "find(happy) walk",
              values: ["happy", "joy", "cheerful"],
              pointers: [{ name: "root", index: 2 }],
            },
            {
              kind: "hash",
              label: "parent (after compression)",
              entries: [
                { key: "happy", value: "cheerful", state: "new" },
                { key: "joy", value: "cheerful" },
                { key: "cheerful", value: "cheerful" },
                { key: "sad", value: "sorrow" },
                { key: "sorrow", value: "sorrow" },
              ],
            },
          ],
        },
        {
          title: "Bucket every word by its root",
          body:
            "One pass over `parent`: `groups[find(w)].append(w)`. All three forms of happy land in the cheerful bucket, and sad and sorrow share the sorrow bucket.\n\nFrom here on the text only needs a bucket lookup per position - the synonym structure is frozen.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "cheerful", value: "happy, joy, cheerful", state: "found" },
                { key: "sorrow", value: "sad, sorrow", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sorted options per text word",
          body:
            "Each text word maps to its bucket, sorted, or to `[word]` if it never appeared in a pair. The sorted buckets are what makes the final product come out in order.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "happy →", value: "[cheerful, happy, joy]", state: "found" },
                { name: "sad →", value: "[sad, sorrow]", state: "found" },
                { name: "I, am, today, ... →", value: "[word]" },
              ],
            },
          ],
        },
        {
          title: "Multiply: 3 × 2 = 6",
          body:
            "The forest was built with a handful of near-constant-time unions, and now the product does the rest:\n\n`3 × 2 = 6` sentences.",
          pseudoLine: 8,
          codeLine: 19,
          visual: [
            {
              kind: "calc",
              label: "number of sentences",
              left: "3",
              op: "×",
              right: "2",
              result: "6",
            },
          ],
        },
        {
          title: "Join and return",
          body:
            "Joining the tuples gives the same 6 sorted sentences. Union-find groups every word with almost linear total work - this is the reference approach.",
          pseudoLine: 8,
          codeLine: 19,
          note: {
            kind: "tip",
            title: "Why union-find is optimal here",
            text: "Each pair is merged once and find() is amortised almost O(1) with path compression, so grouping never dominates the unavoidable cost of writing the output.",
          },
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "0", value: "I am cheerful today but was sad yesterday" },
                { key: "1", value: "I am cheerful today but was sorrow yesterday" },
                { key: "2", value: "I am happy today but was sad yesterday" },
                { key: "3", value: "I am happy today but was sorrow yesterday" },
                { key: "4", value: "I am joy today but was sad yesterday" },
                { key: "5", value: "I am joy today but was sorrow yesterday" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "6 sentences",
              sub: "O((V+E)·α(V) + P·L) time",
            },
          ],
        },
      ],
    },
  ],
};
