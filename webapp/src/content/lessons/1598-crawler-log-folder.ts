import type { Lesson } from "../../lib/types";

export const crawlerLogFolder: Lesson = {
  question: 1598,
  statement:
    'The file system starts in the main folder and replays `logs`: `"x/"` enters child folder x, `"../"` moves up to the parent folder (a no-op at the main folder), and `"./"` stays put. Return the minimum number of operations needed to get back to the main folder - exactly the depth of the folder the replay ends in.',
  example: {
    input: 'logs = ["d1/","d2/","../","d21/","./"]',
    output: "2",
    explanation: "The replay ends in main/d1/d21, so two `../` operations lead back to main.",
  },
  tags: ["Array", "String", "Stack"],
  approaches: [
    {
      id: "folder-stack",
      name: "Folder stack",
      tagline: "Push every folder entered, pop on ../ - the stack is the path you are standing in.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []                # folders inside, bottom to top",
        "for log in logs:",
        '    if log == "../":',
        "        if stack: stack.pop()",
        '    elif log != "./":',
        "        stack.append(log)",
        "return len(stack)         # one ../ per level",
      ],
      code: `def min_operations(logs):
    stack = []
    for log in logs:
        if log == "../":
            if stack:
                stack.pop()
        elif log != "./":
            stack.append(log)
    return len(stack)`,
      steps: [
        {
          title: "Start at the main folder",
          body:
            "The stack mirrors the folders we are inside: the bottom item is the first folder entered, the top is the deepest one. At the main folder it is empty.\n\nEach log entry is one navigation - the pointer marks the entry being replayed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              pointers: [{ name: "log", index: 0 }],
            },
            { kind: "stack", label: "stack (path inside)", items: [] },
          ],
        },
        {
          title: "d1/ → enter d1",
          body:
            "`d1/` is neither `../` nor `./`, so it is a real child folder: push it. The stack `['d1']` means we are now inside main/d1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 0: "active" },
              pointers: [{ name: "log", index: 0 }],
            },
            {
              kind: "stack",
              label: "stack (path inside)",
              items: [{ value: "d1", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "d2/ → enter d2",
          body:
            "Another child folder: push `d2`. The stack `['d1', 'd2']` reads bottom to top as main/d1/d2 - the top is always where we are.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "log", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack (path inside)",
              items: [{ value: "d1" }, { value: "d2", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "../ → look before popping",
          body:
            "The entry is `../`, so we want to go up one level. Check the stack first: it holds 2 folders, so there is something to leave.\n\nThe guard matters - at the main folder the stack is empty and `../` must do nothing.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 2: "active" },
              pointers: [{ name: "log", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d1" }, { value: "d2", state: "compare" }],
              topLabel: "top = d2",
            },
            {
              kind: "vars",
              items: [
                { name: "log", value: '"../"' },
                { name: "len(stack)", value: "2" },
                { name: "empty?", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pop d2 → back in d1",
          body:
            "`pop()` removes the top entry, so the stack is `['d1']` again - exactly one level up. The popped name is gone; the next `../` will pop `d1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 2: "visited" },
              pointers: [{ name: "log", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "d1" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "popped", value: "d2", state: "muted" }] },
          ],
        },
        {
          title: "d21/ → enter d21",
          body:
            "A normal folder name pushes again: the stack becomes `['d1', 'd21']`. Note how `../` earlier really removed `d2` - it cannot come back.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "log", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d1" }, { value: "d21", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "./ → stay put",
          body:
            "`./` means the current folder. The `elif` check `log != './'` is false, so nothing is pushed or popped - the stack still has 2 entries.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "log", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "d1" }, { value: "d21" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Return the depth: 2",
          body:
            "Every folder left on the stack needs exactly one `../` to undo, so the answer is `len(stack) = 2`: d1/d21 → d1 → main.\n\nEach log is processed once: O(n) time. The stack can hold every folder, so O(n) space.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "stack",
              label: "stack (final)",
              items: [
                { value: "d1", state: "found" },
                { value: "d21", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "two levels above the main folder" },
          ],
        },
      ],
    },
    {
      id: "depth-counter",
      name: "Depth counter",
      tagline: "Only the number of levels matters - one integer replaces the whole stack.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "depth = 0                    # folders above main",
        "for log in logs:",
        '    if log == "../":',
        "        if depth > 0: depth -= 1",
        '    elif log != "./":',
        "        depth += 1",
        "return depth",
      ],
      code: `def min_operations(logs):
    depth = 0
    for log in logs:
        if log == "../":
            if depth > 0:
                depth -= 1
        elif log != "./":
            depth += 1
    return depth`,
      steps: [
        {
          title: "Only the number of levels matters",
          body:
            "We never need the folder names - `../` always undoes the most recent entry. So replace the stack with a single counter `depth`, starting at 0 (main folder).\n\nSame replay, same pointer, much less memory.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              pointers: [{ name: "log", index: 0 }],
            },
            { kind: "vars", label: "state", items: [{ name: "depth", value: "0" }] },
          ],
        },
        {
          title: "d1/ → depth 0 + 1 = 1",
          body: "A real child folder adds one level: `depth += 1`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 0: "active" },
              pointers: [{ name: "log", index: 0 }],
            },
            { kind: "calc", label: "depth += 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "depth", value: "1", state: "new" }] },
          ],
        },
        {
          title: "d2/ → depth 1 + 1 = 2",
          body:
            "Entering `d2` raises the counter to 2 - we are two levels below main, just like the two-item stack said.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "log", index: 1 }],
            },
            { kind: "calc", label: "depth += 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "depth", value: "2", state: "new" }] },
          ],
        },
        {
          title: "../ → can we go up?",
          body:
            "At `../` the counter decides: `depth = 2` is greater than 0, so one level can be removed. If it were 0 we would already be at main and the move would be ignored.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 2: "active" },
              pointers: [{ name: "log", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "log", value: '"../"' },
                { name: "depth", value: "2" },
                { name: "depth > 0", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "depth 2 − 1 = 1",
          body: "The guard passed, so decrement: leaving `d2` puts us back at depth 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 2: "visited" },
              pointers: [{ name: "log", index: 2 }],
            },
            { kind: "calc", label: "depth -= 1", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "depth", value: "1", state: "new" }] },
          ],
        },
        {
          title: "d21/ → depth 1 + 1 = 2",
          body: "Entering `d21` brings the counter back to 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "log", index: 3 }],
            },
            { kind: "calc", label: "depth += 1", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "depth", value: "2", state: "new" }] },
          ],
        },
        {
          title: "./ → nothing changes",
          body:
            "`./` is the current folder: `log != './'` is false, so neither branch runs and `depth` stays 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "logs",
              values: ["d1/", "d2/", "../", "d21/", "./"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "log", index: 4 }],
            },
            { kind: "vars", items: [{ name: "depth", value: "2" }] },
          ],
        },
        {
          title: "Answer: depth = 2",
          body:
            "The counter ends at 2, which is exactly the number of `../` operations needed. One pass, one integer: O(n) time and O(1) extra space.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "vars", label: "final state", items: [{ name: "depth", value: "2", state: "found" }] },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
