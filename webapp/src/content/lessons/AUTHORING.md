# Lesson authoring guide (VisualHub)

A lesson is one TypeScript file in `webapp/src/content/lessons/` named `NNNN-slug.ts`
(e.g. `0004-median-of-two-sorted-arrays.ts`). It is auto-discovered by `index.ts` via
`import.meta.glob` - **do not edit any registry**.

Export exactly one `Lesson` const:

```ts
import type { Lesson } from "../../lib/types";

export const medianOfTwoSortedArrays: Lesson = {
  question: 4,             // LeetCode number
  statement: "...",        // 1-3 sentences, inline `code` allowed
  example: { input: "...", output: "...", explanation: "..." },
  tags: ["Array", "Binary Search"],
  approaches: [ /* 2-3 approaches, easiest first, optimal last */ ],
};
```

## The three approaches (Python only)

1. **Easy approach** - brute force / the most literal solution.
2. **Better approach** - greedy, two pointers, sorting, or sliding window.
3. **Optimal approach** - the expected interview solution.
4. **Anything better** - if you feel there is a better solution than the ones
   above (lower complexity or a different optimal technique, e.g. Manacher for
   palindromic substrings), add it as an extra approach too. Keep easiest first.

If a problem genuinely has no middle approach, write two strong ones instead of
inventing filler. Each approach:

```ts
{
  id: "kebab-case-id",
  name: "Sort + two pointers",     // short, shown in a tab
  tagline: "One sentence on the idea.",
  time: "O(n log n)",
  space: "O(1)",
  pseudocode: ["line 1", "    indented line 2"], // 1-based lines used by steps
  code: `def solve(nums):
    ...`,                          // short Python, <= ~20 lines, real indentation
  steps: [ /* 6-12 steps */ ],
}
```

## Steps - the complete story rule

Every step must read like a story panel:

```ts
{
  title: "Add the two ends: 2 + 15",
  body: "Paragraph one explains what is about to happen.\n\nParagraph two explains why it matters.",
  pseudoLine: 4,      // 1-based index into pseudocode
  codeLine: 5,        // 1-based line of the Python code string
  note: { kind: "tip", title: "Why...", text: "..." }, // optional
  visual: [ /* widgets, top to bottom */ ],
}
```

Rules:

- **Compute before you decide.** Never jump from "pointers at 2 and 15" to "17 is
  too big". First a step that shows `2 + 15 = 17` (a `calc` widget), then a step
  that acts on it. The same applies to lookups, comparisons, swaps and recursion.
- Every step highlights the cells/rows it talks about. Pointer indices are
  auto-outlined, but explicit `states` describe the current situation too.
- `pseudoLine` and `codeLine` must match the operation in that step. Count lines
  carefully (the code string starts at line 1).
- Use short titles (2-6 words) and 1-2 short paragraphs per step.
- End approaches with an `answer` widget showing the returned value.

## Widgets

All widget types live in `webapp/src/lib/types.ts`:

| kind | use for |
|---|---|
| `array` | arrays, strings (`chars: true`), digits; `states`, `pointers`, `window`, `connectors` (curved arrows between indices), `indexLabels`, `caption` |
| `matrix` | 2D grid; `states` keyed `"row,col"`, `labels` (extra text per cell), `arrows`, `caption` |
| `tree` | binary trees, BSTs, tries, heaps: `nodes` with `parent`/`side`, states, `pointers`, `tag` under a node |
| `graph` | graphs: `nodes` by id + `edges` with optional `label`, `directed`, per-edge state |
| `queue` | queue / deque: horizontal row with `frontLabel`/`backLabel` |
| `ring` | circular arrays, ring buffers, circular games (Josephus): items on a circle with `pointers` |
| `buckets` | hash buckets, grouping problems: labeled groups of chips |
| `intervals` | intervals / timelines: bars on a shared axis with `markers` |
| `bits` | bit manipulation: an indexed row of 0/1, `group` inserts gaps every k bits |
| `hash` | dict/set contents as key → value rows; states `active/found/new/muted` |
| `vars` | scalar chips like `carry = 1`, `best = 3` |
| `stack` | stack contents, newest on top |
| `list` | linked list nodes with `pointers`, `cycleTo`, `arrows`, `doubly` |
| `bars` | histogram / water container style values |
| `calc` | arithmetic line `left op right = result` with optional `verdict` (`too-big`, `too-small`, `match`) and `verdictText` |
| `frames` | recursion call stack; index 0 is the top frame |
| `answer` | final returned value |

Cell states: `active`, `found`, `out`, `visited`, `compare`, `muted`.

## Pick the widget for the structure

- Tree-shaped data (tree, BST, trie, heap, quad-tree) → `tree`, never a level-order `array`.
- Interconnected nodes (graph, grid-as-graph, union-find visual) → `graph`.
- Grids / DP tables → `matrix` (use `labels` to show distances and `arrows` for dependencies).
- FIFO order matters → `queue`; LIFO → `stack`.
- Circular / wrap-around → `ring`.
- Grouping by key → `buckets`.
- Ranges over a line → `intervals`.
- Binary representation → `bits`.
- Linked structures → `list` (add `doubly: true` for a doubly linked list).

## Quality bar

- Python code must be correct and match the reference repo's approach
  (`solutions/<slug>.py`), cleaned up for teaching.
- Numbers in the text must agree with the widgets.
- No emojis in titles except a rare `✓`.
- Prefer the canonical LeetCode example in `example:` and trace it in the steps.
- Run `npx tsc --noEmit` in `webapp/` before declaring a lesson done.
