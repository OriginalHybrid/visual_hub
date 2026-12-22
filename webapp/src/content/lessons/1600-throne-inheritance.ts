import type { CellState, Lesson, TreeNodeSpec } from "../../lib/types";

const FAMILY: TreeNodeSpec[] = [
  { label: "king" },
  { label: "andy", parent: 0, side: "L" },
  { label: "matthew", parent: 1 },
  { label: "bob", parent: 0 },
  { label: "alex", parent: 3, side: "L" },
  { label: "asha", parent: 3, side: "R" },
  { label: "catherine", parent: 0, side: "R" },
];

/** The family tree with per-node states overlaid (indices match FAMILY). */
const family = (states: Record<number, CellState> = {}): TreeNodeSpec[] =>
  FAMILY.map((node, i) => ({ ...node, state: states[i] ?? node.state }));

export const throneInheritance: Lesson = {
  question: 1600,
  statement:
    "A kingdom's succession follows its family tree. Implement `ThroneInheritance(kingName)` with `birth(parentName, childName)` to record a new child, `death(name)` to mark a person dead, and `getInheritanceOrder()` to return every living person in preorder - a person before their descendants, siblings in birth order - skipping dead people but keeping their descendants.",
  example: {
    input:
      "ThroneInheritance('king'); birth('king','andy'); birth('king','bob'); birth('king','catherine'); birth('andy','matthew'); birth('bob','alex'); birth('bob','asha'); getInheritanceOrder(); death('bob'); getInheritanceOrder()",
    output:
      "[['king','andy','matthew','bob','alex','asha','catherine'], ['king','andy','matthew','alex','asha','catherine']]",
    explanation:
      "The first order is a preorder walk of the family tree. After bob dies he is skipped, but his children alex and asha still inherit in his place, so they keep their positions.",
  },
  tags: ["Hash Table", "Tree", "Depth-First Search", "Design"],
  approaches: [
    {
      id: "recursive-dfs",
      name: "Recursive preorder",
      tagline: "Store the family as parent → children and walk it with a plain recursive visit.",
      time: "O(n) per query",
      space: "O(n)",
      pseudocode: [
        "children = {}          # parent -> children in birth order",
        "dead = set()",
        "def birth(parent, child):",
        "    children.setdefault(parent, []).append(child)",
        "def death(name):",
        "    dead.add(name)",
        "def getInheritanceOrder():",
        "    order = []",
        "    def visit(name):",
        "        if name not in dead:",
        "            order.append(name)",
        "        for child in children.get(name, []):",
        "            visit(child)",
        "    visit(king)",
        "    return order",
      ],
      code: `class ThroneInheritance:
    def __init__(self, kingName):
        self.king = kingName
        self.children = {}          # parent -> children, birth order
        self.dead = set()

    def birth(self, parentName, childName):
        self.children.setdefault(parentName, []).append(childName)

    def death(self, name):
        self.dead.add(name)

    def getInheritanceOrder(self):
        order = []
        def visit(name):
            if name not in self.dead:
                order.append(name)
            for child in self.children.get(name, []):
                visit(child)
        visit(self.king)
        return order`,
      steps: [
        {
          title: "A kingdom is a tree",
          body:
            "`children` maps each person to their children **in birth order**, and `dead` is a set of names. `birth` and `death` are one-liners that only touch those two structures.\n\nAll the real work happens in `getInheritanceOrder`, which walks the tree from the king.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "tree", label: "family tree", nodes: [{ label: "king", state: "active" }], caption: "only the king so far" },
            { kind: "hash", label: "dead", entries: [], emptyHint: "everyone is alive" },
            { kind: "vars", items: [{ name: "king", value: "king" }] },
          ],
        },
        {
          title: "Six births",
          body:
            "Every birth appends to the parent's list, so birth order is preserved automatically: andy, bob, catherine for the king; matthew for andy; alex, asha for bob.\n\nA later child always goes to the back of its parent's list - exactly the succession priority among siblings.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "tree",
              label: "family tree",
              nodes: family({ 0: "active" }),
              caption: "birth order runs left to right under each parent",
            },
            { kind: "hash", label: "dead", entries: [], emptyHint: "everyone is alive" },
          ],
        },
        {
          title: "visit(king): alive, so append",
          body:
            "`getInheritanceOrder` creates an empty `order` and calls `visit(king)`. The first rule of preorder: a person comes **before** their descendants, so append king immediately.\n\nThe `frames` widget shows the call stack - index 0 is the call currently running.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "tree",
              label: "family tree",
              nodes: family({ 0: "active", 1: "muted", 3: "muted" }),
              caption: "visiting king · andy and bob wait their turn",
            },
            { kind: "frames", label: "call stack", frames: [{ name: "visit", args: "name='king'", state: "active" }] },
            { kind: "array", label: "order", values: ["king"], states: { 0: "found" } },
          ],
        },
        {
          title: "Recurse into andy",
          body:
            "After appending, the loop takes the king's first child: `visit(andy)`. The king's frame pauses at that line while andy runs on top.\n\nA whole subtree is finished before the next sibling starts - that is what makes it preorder.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "family tree",
              nodes: family({ 0: "found", 1: "active", 3: "muted" }),
              caption: "king appended · now inside andy's subtree",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "name='andy'", state: "active" },
                { name: "visit", args: "name='king'", state: "waiting" },
              ],
            },
            { kind: "array", label: "order", values: ["king"], states: { 0: "found" } },
          ],
        },
        {
          title: "andy is alive → append",
          body: "andy is not in `dead`, so it joins the order right after the king: `order = ['king', 'andy']`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "frames", label: "call stack", frames: [{ name: "visit", args: "name='andy'", state: "active" }, { name: "visit", args: "name='king'", state: "waiting" }] },
            { kind: "array", label: "order", values: ["king", "andy"], states: { 1: "found" } },
          ],
        },
        {
          title: "matthew: append, then unwind",
          body:
            "`visit(matthew)` appends matthew, then loops over `children.get('matthew', [])` - empty, so it returns at once.\n\nandy has no more children either, so its frame pops too, and the king resumes.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "tree",
              label: "family tree",
              nodes: family({ 0: "found", 1: "found", 2: "active", 3: "muted" }),
              caption: "matthew appended · andy's subtree is done",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "name='matthew'", state: "returning" },
                { name: "visit", args: "name='andy'", state: "waiting" },
                { name: "visit", args: "name='king'", state: "waiting" },
              ],
            },
            { kind: "array", label: "order", values: ["king", "andy", "matthew"], states: { 2: "found" } },
          ],
        },
        {
          title: "Next child: bob",
          body:
            "Back in the king's loop, the second child is next: `visit(bob)`. andy's whole subtree is already in the order.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "tree",
              label: "family tree",
              nodes: family({ 0: "found", 1: "found", 3: "active" }),
              caption: "andy done · now visiting bob",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "name='bob'", state: "active" },
                { name: "visit", args: "name='king'", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "bob is alive → append",
          body:
            "bob joins the order. Next, bob's own children are visited in birth order: alex first, then asha.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            { kind: "array", label: "order", values: ["king", "andy", "matthew", "bob"], states: { 3: "found" } },
          ],
        },
        {
          title: "bob's children: alex, asha",
          body:
            "`visit(alex)` appends alex, `visit(asha)` appends asha - both are leaves, so each call returns immediately.\n\nThey sit **between** bob and catherine because they are inside bob's subtree.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit", args: "name='asha'", state: "returning" },
                { name: "visit", args: "name='bob'", state: "waiting" },
                { name: "visit", args: "name='king'", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "order",
              values: ["king", "andy", "matthew", "bob", "alex", "asha"],
              states: { 4: "found", 5: "found" },
            },
          ],
        },
        {
          title: "catherine completes the first query",
          body:
            "The king's last child catherine is appended, the loop ends, all frames pop, and `getInheritanceOrder` returns the full preorder: seven names.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "order",
              values: ["king", "andy", "matthew", "bob", "alex", "asha", "catherine"],
              states: { 6: "found" },
            },
            { kind: "vars", items: [{ name: "returned", value: "7 names" }] },
          ],
        },
        {
          title: "death(bob)",
          body:
            "`death` only adds a name to the set - the tree is untouched. bob stays a node, so his children keep their place under him.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "dead", entries: [{ key: "bob", value: "dead", state: "new" }] },
            { kind: "tree", label: "family tree", nodes: family({ 3: "out" }), caption: "bob is dead but stays in the tree" },
          ],
        },
        {
          title: "Second query: skip bob",
          body:
            "`visit(bob)` finds bob in `dead`, so nothing is appended - but the loop over his children still runs, and alex and asha are appended as before.\n\nThe result is the first order with only bob removed.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "dead", entries: [{ key: "bob", value: "dead", state: "found" }] },
            {
              kind: "array",
              label: "order",
              values: ["king", "andy", "matthew", "alex", "asha", "catherine"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "['king', 'andy', 'matthew', 'alex', 'asha', 'catherine']",
              sub: "bob skipped, his children kept",
            },
          ],
        },
      ],
    },
    {
      id: "generator-dfs",
      name: "Generator preorder",
      tagline: "Turn the walk into a stream of names: yield each heir and delegate subtrees with yield from.",
      time: "O(n) per query",
      space: "O(h) generator chain",
      pseudocode: [
        "def dfs(name):                  # a generator",
        "    if name not in dead:",
        "        yield name",
        "    for child in children.get(name, []):",
        "        yield from dfs(child)   # splice the child's stream here",
        "def getInheritanceOrder():",
        "    return list(dfs(king))",
      ],
      code: `class ThroneInheritance:
    def __init__(self, kingName):
        self.king = kingName
        self.children = {}
        self.dead = set()

    def birth(self, parentName, childName):
        self.children.setdefault(parentName, []).append(childName)

    def death(self, name):
        self.dead.add(name)

    def getInheritanceOrder(self):
        def dfs(name):
            if name not in self.dead:
                yield name
            for child in self.children.get(name, []):
                yield from dfs(child)
        return list(dfs(self.king))`,
      steps: [
        {
          title: "A generator is a paused function",
          body:
            "`yield` produces one value and **freezes** the function; calling it again resumes right after that line. So `dfs` is not a list builder - it is a stream of heirs, produced lazily.\n\n`list(dfs(king))` pulls from the stream until it is exhausted.",
          pseudoLine: 1,
          codeLine: 14,
          visual: [
            {
              kind: "tree",
              label: "family tree",
              nodes: family({ 0: "active" }),
              caption: "dfs(king) starts the stream",
            },
            { kind: "frames", label: "generator chain", frames: [{ name: "dfs", args: "name='king'", state: "active" }] },
            { kind: "array", label: "order", values: [] },
          ],
        },
        {
          title: "king yields, then delegates to andy",
          body:
            "`dfs(king)` first yields `'king'`, then reaches `yield from dfs(andy)`: everything andy's stream produces is spliced into king's stream, in place.\n\nThe king's generator is paused inside that delegation.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "array", label: "order", values: ["king"], states: { 0: "found" } },
            {
              kind: "frames",
              label: "generator chain",
              frames: [
                { name: "dfs", args: "name='andy'", state: "active" },
                { name: "dfs", args: "name='king'", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "andy yields, delegates to matthew",
          body:
            "Same rule one level deeper: `'andy'` is yielded, then `yield from dfs(matthew)` hands control down again.\n\nThree generators are now stacked, exactly like three recursive calls.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "array", label: "order", values: ["king", "andy"], states: { 1: "found" } },
            {
              kind: "frames",
              label: "generator chain",
              frames: [
                { name: "dfs", args: "name='matthew'", state: "active" },
                { name: "dfs", args: "name='andy'", state: "waiting" },
                { name: "dfs", args: "name='king'", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "matthew yields and its frame ends",
          body:
            "matthew is yielded, the child loop finds nothing, and the generator returns - `StopIteration` for whoever pulls it.\n\nThe `yield from` in andy's frame receives that end signal; andy has no more children, so andy ends too, and the king resumes.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            { kind: "array", label: "order", values: ["king", "andy", "matthew"], states: { 2: "found" } },
            {
              kind: "frames",
              label: "generator chain",
              frames: [
                { name: "dfs", args: "name='matthew'", state: "returning" },
                { name: "dfs", args: "name='andy'", state: "waiting" },
                { name: "dfs", args: "name='king'", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "king resumes at bob",
          body:
            "The king's loop moves to its second child and delegates again: `yield from dfs(bob)`. andy's stream is fully drained.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "frames",
              label: "generator chain",
              frames: [
                { name: "dfs", args: "name='bob'", state: "active" },
                { name: "dfs", args: "name='king'", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "bob, alex, asha yield in turn",
          body:
            "bob yields, then delegates to alex, then to asha - each child is a nested stream inside bob's. Their names appear right after bob, before the king continues to catherine.",
          pseudoLine: 3,
          codeLine: 16,
          visual: [
            { kind: "array", label: "order", values: ["king", "andy", "matthew", "bob", "alex", "asha"], states: { 3: "found", 4: "found", 5: "found" } },
            {
              kind: "frames",
              label: "generator chain",
              frames: [
                { name: "dfs", args: "name='asha'", state: "returning" },
                { name: "dfs", args: "name='bob'", state: "waiting" },
                { name: "dfs", args: "name='king'", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "catherine ends the stream",
          body:
            "catherine is yielded and the king's loop ends. With every generator exhausted, `list()` has collected all seven names and returns them.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "order",
              values: ["king", "andy", "matthew", "bob", "alex", "asha", "catherine"],
              states: { 6: "found" },
            },
          ],
        },
        {
          title: "death only removes one yield",
          body:
            "After `death(bob)`, `dfs(bob)` skips its `yield` - but the child loop still runs, so alex and asha stay in the stream at bob's position.\n\nThe lazy stream makes this natural: skipping one yield does not cut off the delegation below it.",
          pseudoLine: 2,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "dead", entries: [{ key: "bob", value: "dead", state: "found" }] },
            {
              kind: "array",
              label: "order",
              values: ["king", "andy", "matthew", "alex", "asha", "catherine"],
              states: { 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "['king', 'andy', 'matthew', 'alex', 'asha', 'catherine']",
              sub: "generators: O(h) memory, no list copying between levels",
            },
          ],
        },
      ],
    },
    {
      id: "iterative-stack",
      name: "Iterative stack",
      tagline: "Pop the next person, append them, push their children reversed so the eldest pops first.",
      time: "O(n) per query",
      space: "O(n)",
      pseudocode: [
        "stack = [king]",
        "order = []",
        "while stack:",
        "    name = stack.pop()          # next in preorder",
        "    if name not in dead:",
        "        order.append(name)",
        "    for child in reversed(children.get(name, [])):",
        "        stack.append(child)     # eldest pushed last → popped first",
        "return order",
      ],
      code: `class ThroneInheritance:
    def __init__(self, kingName):
        self.king = kingName
        self.children = {}
        self.dead = set()

    def birth(self, parentName, childName):
        self.children.setdefault(parentName, []).append(childName)

    def death(self, name):
        self.dead.add(name)

    def getInheritanceOrder(self):
        order = []
        stack = [self.king]
        while stack:
            name = stack.pop()
            if name not in self.dead:
                order.append(name)
            for child in reversed(self.children.get(name, [])):
                stack.append(child)
        return order`,
      steps: [
        {
          title: "Start: king on the stack",
          body:
            "Recursion used the call stack to remember where to go back; here that pending work is an explicit list. `stack = ['king']`, `order = []`.\n\nThe top of the stack - the right end of the Python list - is always the next person to process.",
          pseudoLine: 1,
          codeLine: 15,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "king", state: "active" }],
              topLabel: "top",
            },
            { kind: "array", label: "order", values: [] },
          ],
        },
        {
          title: "Pop king → append",
          body:
            "`stack.pop()` returns king and removes it. king is alive, so `order.append('king')`.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "array", label: "order", values: ["king"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "popped", value: "king" }] },
          ],
        },
        {
          title: "Push children reversed",
          body:
            "We want andy - the eldest - to be processed first, and a stack serves the **last** pushed item first. So iterate `reversed(['andy', 'bob', 'catherine'])` and push catherine, bob, andy.\n\nandy ends on top; the birth order survives because of the reversal.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "children['king']",
              values: ["andy", "bob", "catherine"],
              pointers: [{ name: "pushed 1st", index: 2 }],
              caption: "reversed: push catherine, then bob, then andy",
            },
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "catherine" }, { value: "bob" }, { value: "andy", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop andy → append",
          body: "andy is next off the stack and is alive, so `order = ['king', 'andy']`.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "catherine" }, { value: "bob" }], topLabel: "top" },
            { kind: "array", label: "order", values: ["king", "andy"], states: { 1: "found" } },
          ],
        },
        {
          title: "Push matthew",
          body:
            "andy's children are just matthew: push him (a single child needs no reversal) and he becomes the top.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "catherine" }, { value: "bob" }, { value: "matthew", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop matthew → append",
          body:
            "matthew is popped and appended: `order = ['king', 'andy', 'matthew']`. He has no children, so nothing new is pushed and the stack shrinks.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "catherine" }, { value: "bob" }], topLabel: "top" },
            { kind: "array", label: "order", values: ["king", "andy", "matthew"], states: { 2: "found" } },
          ],
        },
        {
          title: "Pop bob → append",
          body:
            "bob is next. He is alive for now, so he is appended - his children will be pushed on top of the stack.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "catherine" }], topLabel: "top" },
            { kind: "array", label: "order", values: ["king", "andy", "matthew", "bob"], states: { 3: "found" } },
          ],
        },
        {
          title: "Push asha, then alex",
          body:
            "`reversed(['alex', 'asha'])` pushes asha first and alex second, so alex pops first - the elder child inherits first.",
          pseudoLine: 8,
          codeLine: 21,
          visual: [
            {
              kind: "stack",
              label: "stack (bottom → top)",
              items: [{ value: "catherine" }, { value: "asha" }, { value: "alex", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop alex, then asha",
          body:
            "Both are alive leaves: alex is appended, then asha is appended. Neither pushes anything, so the stack is back to just catherine.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "catherine" }], topLabel: "top" },
            { kind: "array", label: "order", values: ["king", "andy", "matthew", "bob", "alex", "asha"], states: { 4: "found", 5: "found" } },
          ],
        },
        {
          title: "Pop catherine → stack empty",
          body:
            "catherine is appended and the stack runs dry: the while loop ends and the full preorder is returned.",
          pseudoLine: 9,
          codeLine: 22,
          visual: [
            { kind: "stack", label: "stack", items: [] },
            {
              kind: "array",
              label: "order",
              values: ["king", "andy", "matthew", "bob", "alex", "asha", "catherine"],
              states: { 6: "found" },
            },
          ],
        },
        {
          title: "death(bob): skip, keep children",
          body:
            "With bob in `dead`, the pop still happens and the children are still pushed - only the append is skipped. alex and asha therefore keep their positions.\n\nEvery node is pushed and popped once, so a query is O(n) time with no recursion limit to worry about.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "dead", entries: [{ key: "bob", value: "dead", state: "found" }] },
            {
              kind: "stack",
              label: "stack after popping bob",
              items: [{ value: "catherine" }, { value: "asha" }, { value: "alex" }],
              topLabel: "top",
            },
            {
              kind: "answer",
              label: "return",
              value: "['king', 'andy', 'matthew', 'alex', 'asha', 'catherine']",
              sub: "O(n) time · no recursion depth limit",
            },
          ],
        },
      ],
    },
  ],
};
