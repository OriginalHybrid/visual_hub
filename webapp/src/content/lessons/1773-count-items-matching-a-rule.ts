import type { Lesson } from "../../lib/types";

export const countItemsMatchingARule: Lesson = {
  question: 1773,
  statement:
    "You are given `items`, where `items[i] = [type, color, name]` describes the i-th item, and a rule `ruleKey` / `ruleValue`. An item matches when the field named by `ruleKey` equals `ruleValue`. Return the number of items that match.",
  example: {
    input:
      'items = [["phone","blue","pixel"],["computer","silver","phone"],["phone","gold","iphone"]], ruleKey = "color", ruleValue = "silver"',
    output: "1",
    explanation: 'Only items[1] has color "silver".',
  },
  tags: ["Array", "String"],
  approaches: [
    {
      id: "if-elif-chain",
      name: "If/elif chain",
      tagline: "Branch on ruleKey for every item, then compare the chosen field.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for item in items:",
        '    if ruleKey == "type":',
        "        match = item[0] == ruleValue",
        '    elif ruleKey == "color":',
        "        match = item[1] == ruleValue",
        "    else:",
        "        match = item[2] == ruleValue",
        "    if match:",
        "        count += 1",
        "return count",
      ],
      code: `def count_matches(items, rule_key, rule_value):
    count = 0
    for item in items:
        if rule_key == "type":
            match = item[0] == rule_value
        elif rule_key == "color":
            match = item[1] == rule_value
        else:
            match = item[2] == rule_value
        if match:
            count += 1
    return count`,
      steps: [
        {
          title: "The rule names one field",
          body:
            'Each item is a row of three strings: `[type, color, name]`. The rule picks one of those columns: `ruleKey = "color"` with `ruleValue = "silver"`.\n\n`count` starts at 0 - nothing has matched yet.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              caption: "columns: 0 type · 1 color · 2 name",
            },
            {
              kind: "vars",
              items: [
                { name: "ruleKey", value: "color" },
                { name: "ruleValue", value: "silver" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Item 0: not type, but color",
          body:
            'The chain is evaluated top to bottom. `rule_key == "type"` is False, so the `elif` runs - `rule_key == "color"` is True. That is the branch that compares.\n\nColumn 0 is greyed out; column 1 is the live one.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,0": "muted", "0,1": "active", "0,2": "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "item", value: "0" },
                { name: "branch", value: "color", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Compare blue with silver",
          body:
            '`item[1]` is `"blue"` and the rule wants `"silver"` - they differ, so `match = False`. Nothing has been counted yet.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "item[1]", value: "blue" },
                { name: "ruleValue", value: "silver" },
                { name: "match", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "No match → count stays 0",
          body:
            "`if match` is False, so `count += 1` is skipped and the loop moves on to item 1. The checked cell is greyed out.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,1": "out" },
            },
            { kind: "vars", items: [{ name: "count", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Item 1: silver equals silver",
          body:
            'Same branch, new row: `item[1]` is `"silver"` - exactly `ruleValue`. Now `match = True`.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,1": "out", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "item[1]", value: "silver", state: "found" },
                { name: "ruleValue", value: "silver" },
                { name: "match", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Match → count = 1",
          body: "`if match` is True this time, so `count` becomes 1.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,1": "out", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Item 2: gold ≠ silver",
          body:
            'The last row takes the same color branch: `item[1]` is `"gold"`, not `"silver"` - no match.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,1": "out", "1,1": "found", "2,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "item[1]", value: "gold" },
                { name: "ruleValue", value: "silver" },
                { name: "match", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "The loop is over and exactly one item matched, so the function returns `1`.\n\nIt works, but every item re-runs the same three-way branch - the chain tests `ruleKey` again and again even though it never changes.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "one item has color silver" },
          ],
        },
      ],
    },
    {
      id: "index-map",
      name: "Attribute index map",
      tagline: "Resolve ruleKey to a column once, then every item is a single comparison.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        'columns = {"type": 0, "color": 1, "name": 2}',
        "index = columns[ruleKey]",
        "count = 0",
        "for item in items:",
        "    if item[index] == ruleValue:",
        "        count += 1",
        "return count",
      ],
      code: `def count_matches(items, rule_key, rule_value):
    columns = {"type": 0, "color": 1, "name": 2}
    index = columns[rule_key]
    count = 0
    for item in items:
        if item[index] == rule_value:
            count += 1
    return count`,
      steps: [
        {
          title: "Map every field to a column",
          body:
            "A dictionary turns the three field names into their positions. The rule can now be resolved once, before the loop, instead of on every item.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "columns",
              entries: [
                { key: "type", value: "0" },
                { key: "color", value: "1" },
                { key: "name", value: "2" },
              ],
            },
          ],
        },
        {
          title: "color → index 1",
          body:
            '`columns["color"]` is `1`, so `index = 1` for the whole run. Every item will be judged by its second cell.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "columns",
              entries: [
                { key: "type", value: "0" },
                { key: "color", value: "1", state: "found" },
                { key: "name", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "index", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Item 0: item[1] = blue",
          body:
            'The `if` compares the cell at `index` with the rule value: `"blue"` vs `"silver"`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,1": "compare" },
              caption: "column 1 is the one the map selected",
            },
            {
              kind: "vars",
              items: [
                { name: "item[index]", value: "blue" },
                { name: "ruleValue", value: "silver" },
              ],
            },
          ],
        },
        {
          title: "Different → next item",
          body:
            "The comparison is False, so `count += 1` is skipped and the `for` loop advances to item 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,1": "out" },
            },
            { kind: "vars", items: [{ name: "count", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Item 1: silver == silver",
          body:
            '`item[1]` is `"silver"` - equal - so the body of the `if` runs.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,1": "out", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "item[index]", value: "silver", state: "found" },
                { name: "equal", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count = 1",
          body: "One item matched so far.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,1": "out", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Item 2: gold ≠ silver",
          body: "Last row: the cell at index 1 is `\"gold\"`, so no increment.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "0,1": "out", "1,1": "found", "2,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "item[index]", value: "gold" },
                { name: "equal", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Same answer, but the branch on `ruleKey` happened exactly once. Each item now costs one index lookup and one comparison.\n\n`index` is just an integer, so `item[index]` is O(1) - this is the reference solution.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "items",
              rows: [
                ["phone", "blue", "pixel"],
                ["computer", "silver", "phone"],
                ["phone", "gold", "iphone"],
              ],
              states: { "1,1": "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
