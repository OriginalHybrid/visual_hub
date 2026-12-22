import type { Lesson } from "../../lib/types";

export const designBrowserHistory: Lesson = {
  question: 1472,
  statement:
    "Design a browser history: `BrowserHistory(homepage)` initializes it with a homepage, `visit(url)` opens a URL and clears all forward history, and `back(steps)` / `forward(steps)` travel at most `steps` pages and return the current URL.",
  example: {
    input:
      "BrowserHistory('leetcode.com'), visit('google.com'), visit('facebook.com'), visit('youtube.com'), back(1), back(1), forward(1), visit('linkedin.com'), forward(2)",
    output: "[null, null, null, null, 'facebook.com', 'google.com', 'facebook.com', null, 'linkedin.com']",
    explanation:
      "back and forward return the page they land on; visit returns nothing. Visiting linkedin.com erases the forward pages, so the last forward(2) stays on linkedin.com.",
  },
  tags: ["Design", "Array", "Stack"],
  approaches: [
    {
      id: "array-pointer",
      name: "Array + pointer",
      tagline: "Keep every page in one list with a current index; visit truncates the tail.",
      time: "visit O(n) · back/forward O(1)",
      space: "O(n)",
      pseudocode: [
        "history = [homepage]; curr = 0",
        "visit(url):",
        "    drop history after curr",
        "    history.append(url); curr += 1",
        "back(steps):",
        "    curr = max(curr - steps, 0)",
        "    return history[curr]",
        "forward(steps):",
        "    curr = min(curr + steps, len(history) - 1)",
        "    return history[curr]",
      ],
      code: `class BrowserHistory:
    def __init__(self, homepage):
        self.history = [homepage]
        self.curr = 0

    def visit(self, url):
        del self.history[self.curr + 1:]
        self.history.append(url)
        self.curr += 1

    def back(self, steps):
        self.curr = max(self.curr - steps, 0)
        return self.history[self.curr]

    def forward(self, steps):
        self.curr = min(self.curr + steps, len(self.history) - 1)
        return self.history[self.curr]`,
      steps: [
        {
          title: "Start on the homepage",
          body:
            "`history` holds the pages in visit order and `curr` is the index of the page currently shown. At the start there is one page and `curr = 0`.\n\nEvery operation is just a change to these two pieces of state.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com"],
              states: { 0: "found" },
              pointers: [{ name: "curr", index: 0 }],
            },
            { kind: "vars", items: [{ name: "curr", value: "0" }] },
          ],
        },
        {
          title: "visit('google.com')",
          body:
            "`visit` first drops everything after `curr` - nothing is after index 0 yet - then appends the URL and advances `curr`.\n\nThe new page becomes the rightmost page.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com", "google.com"],
              states: { 1: "active" },
              pointers: [{ name: "curr", index: 1 }],
            },
            { kind: "vars", items: [{ name: "curr", value: "1" }] },
          ],
        },
        {
          title: "visit('facebook.com')",
          body:
            "Append again: the list grows to the right and `curr` follows. Still no forward pages, so the truncation remains a no-op.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com", "google.com", "facebook.com"],
              states: { 2: "active" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "vars", items: [{ name: "curr", value: "2" }] },
          ],
        },
        {
          title: "visit('youtube.com')",
          body:
            "One more visit. Now `history` has four pages and `curr = 3` sits on the last one.\n\nThis is the state the example uses before it starts moving back.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com", "google.com", "facebook.com", "youtube.com"],
              states: { 3: "active" },
              pointers: [{ name: "curr", index: 3 }],
            },
            { kind: "vars", items: [{ name: "curr", value: "3" }] },
          ],
        },
        {
          title: "back(1): compute the target index",
          body:
            "Going back subtracts `steps`, but never below index 0, so the formula is `max(curr - steps, 0)`. Compute it first: `3 - 1 = 2`, and `max(2, 0) = 2`.\n\nIndex 2 is inside the list, so no clamping is needed here - the arrow shows the one-page jump.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com", "google.com", "facebook.com", "youtube.com"],
              pointers: [{ name: "curr", index: 3 }],
              connectors: [{ from: 3, to: 2, label: "back 1", tone: "muted" }],
            },
            { kind: "calc", label: "curr − steps", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "max(2, 0)", value: "2" }] },
          ],
        },
        {
          title: "Return history[2] = facebook.com",
          body:
            "Assign `curr = 2` and return the page stored there. The pointer jumps one cell left.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com", "google.com", "facebook.com", "youtube.com"],
              states: { 2: "found" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "vars", items: [{ name: "return", value: "facebook.com", state: "found" }] },
          ],
        },
        {
          title: "back(1) again → google.com",
          body:
            "`max(2 - 1, 0) = 1`, so `curr` moves to index 1 and `back` returns `google.com`.\n\nYoutube.com is still in the list - it has simply become a forward page.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com", "google.com", "facebook.com", "youtube.com"],
              states: { 1: "found" },
              pointers: [{ name: "curr", index: 1 }],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "return", value: "google.com", state: "found" }] },
          ],
        },
        {
          title: "forward(1) → facebook.com",
          body:
            "Forward is the mirror image, clamped by the last index: `min(curr + steps, len(history) - 1)`. Compute `1 + 1 = 2`, and 2 is at most 3, so `curr = 2`.\n\nThat page is facebook.com.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com", "google.com", "facebook.com", "youtube.com"],
              states: { 2: "found" },
              pointers: [{ name: "curr", index: 2 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "return", value: "facebook.com", state: "found" }] },
          ],
        },
        {
          title: "visit drops the forward pages",
          body:
            "Now the interesting part of `visit`: everything after `curr` is deleted. `curr + 1 = 3`, so `del history[3:]` removes youtube.com.\n\nThis is why a browser greys out the forward button after you open a new link - those pages no longer exist.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com", "google.com", "facebook.com", "youtube.com"],
              states: { 3: "out" },
              pointers: [{ name: "curr", index: 2 }],
              caption: "youtube.com is about to be dropped",
            },
            { kind: "calc", label: "first index to drop", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "Append linkedin.com, curr = 3",
          body:
            "After the truncation the list ends at facebook.com, so the append makes linkedin.com the new last page. `curr` advances to 3.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com", "google.com", "facebook.com", "linkedin.com"],
              states: { 3: "active" },
              pointers: [{ name: "curr", index: 3 }],
            },
            { kind: "vars", items: [{ name: "curr", value: "3" }] },
          ],
        },
        {
          title: "forward(2) has nowhere to go",
          body:
            "Compute `curr + steps = 3 + 2 = 5`, then clamp: `min(5, len - 1) = min(5, 3) = 3`. The pointer cannot leave the list, so it stays on linkedin.com.\n\n`forward` returns that page - the last value in the example output.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "history",
              values: ["leetcode.com", "google.com", "facebook.com", "linkedin.com"],
              states: { 3: "found" },
              pointers: [{ name: "curr", index: 3 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "2",
              result: "5",
              verdict: "too-big",
              verdictText: "5 > last index 3 → clamp to 3",
            },
            {
              kind: "answer",
              label: "forward(2) returns",
              value: "linkedin.com",
              sub: "clamped at the last page",
            },
          ],
        },
      ],
    },
    {
      id: "two-stacks",
      name: "Two stacks",
      tagline: "One stack of pages behind you, one ahead. back and forward just move the top between them.",
      time: "O(1) per operation",
      space: "O(n)",
      pseudocode: [
        "back_stack = [homepage]; forward_stack = []",
        "visit(url):",
        "    back_stack.append(url)",
        "    forward_stack.clear()",
        "back(steps):",
        "    steps = min(steps, len(back_stack) - 1)",
        "    repeat steps: move back_stack top -> forward_stack",
        "    return back_stack[-1]",
        "forward(steps):",
        "    steps = min(steps, len(forward_stack))",
        "    repeat steps: move forward_stack top -> back_stack",
        "    return back_stack[-1]",
      ],
      code: `class BrowserHistory:
    def __init__(self, homepage):
        self.back_stack = [homepage]
        self.forward_stack = []

    def visit(self, url):
        self.back_stack.append(url)
        self.forward_stack.clear()

    def back(self, steps):
        steps = min(steps, len(self.back_stack) - 1)
        for _ in range(steps):
            self.forward_stack.append(self.back_stack.pop())
        return self.back_stack[-1]

    def forward(self, steps):
        steps = min(steps, len(self.forward_stack))
        for _ in range(steps):
            self.back_stack.append(self.forward_stack.pop())
        return self.back_stack[-1]`,
      steps: [
        {
          title: "Two stacks, one for each direction",
          body:
            "`back_stack` holds the pages you can go back to, with the current page on top. `forward_stack` starts empty - there is nothing ahead of you.\n\nThere is no index to clamp: the top of `back_stack` is always the current page.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "back_stack", items: [{ value: "leetcode.com" }], topLabel: "top" },
            { kind: "stack", label: "forward_stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "visit('google.com')",
          body:
            "Push the new page onto `back_stack` - it becomes the current page. Then clear `forward_stack`: any page ahead of the old position is unreachable now.\n\nHere the forward stack was already empty.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "back_stack",
              items: [{ value: "leetcode.com" }, { value: "google.com", state: "active" }],
              topLabel: "top",
            },
            { kind: "stack", label: "forward_stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "visit('facebook.com')",
          body:
            "Another push, another clear. `back_stack` grows upward and the forward stack stays empty.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "back_stack",
              items: [{ value: "leetcode.com" }, { value: "google.com" }, { value: "facebook.com", state: "active" }],
              topLabel: "top",
            },
            { kind: "stack", label: "forward_stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "visit('youtube.com')",
          body:
            "Now `back_stack` is `[leetcode.com, google.com, facebook.com, youtube.com]` with youtube.com on top.\n\nFour pages behind, none ahead - the same state the array version had at `curr = 3`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "back_stack",
              items: [
                { value: "leetcode.com" },
                { value: "google.com" },
                { value: "facebook.com" },
                { value: "youtube.com", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "stack", label: "forward_stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "back(1): how many pages can move?",
          body:
            "The bottom of `back_stack` is the homepage and can never be popped - it is the current page in the worst case. So the real number of moves is `min(steps, len(back_stack) - 1)`.\n\nThat is `min(1, 3) = 1`. Compute the count first; nothing moves yet.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "back_stack",
              items: [
                { value: "leetcode.com" },
                { value: "google.com" },
                { value: "facebook.com" },
                { value: "youtube.com", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "calc", label: "pages that can be popped", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "min(1, 3)", value: "1" }] },
          ],
        },
        {
          title: "Pop youtube.com onto forward",
          body:
            "Each move pops the top of `back_stack` and pushes it onto `forward_stack`. After one move, youtube.com has switched sides.\n\nReturn the new top of `back_stack`: facebook.com.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "stack",
              label: "back_stack",
              items: [{ value: "leetcode.com" }, { value: "google.com" }, { value: "facebook.com", state: "found" }],
              topLabel: "top",
            },
            { kind: "stack", label: "forward_stack", items: [{ value: "youtube.com", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "return", value: "facebook.com", state: "found" }] },
          ],
        },
        {
          title: "back(1) again → google.com",
          body:
            "`min(1, 3 - 1) = 1`, so facebook.com moves to `forward_stack` too. It lands on top, because it is the most recently visited forward page.\n\n`back_stack` now returns google.com.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "back_stack",
              items: [{ value: "leetcode.com" }, { value: "google.com", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "stack",
              label: "forward_stack",
              items: [{ value: "youtube.com" }, { value: "facebook.com", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "return", value: "google.com", state: "found" }] },
          ],
        },
        {
          title: "forward(1) → facebook.com",
          body:
            "Forward is symmetric: `min(steps, len(forward_stack)) = min(1, 2) = 1` page moves from the forward stack back onto `back_stack`.\n\nThe popped page is facebook.com, so that is the return value.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "stack",
              label: "back_stack",
              items: [{ value: "leetcode.com" }, { value: "google.com" }, { value: "facebook.com", state: "found" }],
              topLabel: "top",
            },
            { kind: "stack", label: "forward_stack", items: [{ value: "youtube.com" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "min(1, 2)", value: "1" }] },
          ],
        },
        {
          title: "visit('linkedin.com') clears forward",
          body:
            "Push linkedin.com, then clear the forward stack - youtube.com is gone for good.\n\nThis is the same truncation as `del history[curr + 1:]` in the array version, just expressed as emptying a stack.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "back_stack",
              items: [
                { value: "leetcode.com" },
                { value: "google.com" },
                { value: "facebook.com" },
                { value: "linkedin.com", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "stack", label: "forward_stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "forward(2) cannot move",
          body:
            "`min(2, len(forward_stack)) = min(2, 0) = 0`, so the loop does nothing and the top of `back_stack` is returned unchanged.\n\nEvery operation touched at most one stack top - that is O(1) per call, the cleanest of the two designs.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "stack",
              label: "back_stack",
              items: [
                { value: "leetcode.com" },
                { value: "google.com" },
                { value: "facebook.com" },
                { value: "linkedin.com", state: "found" },
              ],
              topLabel: "top",
            },
            { kind: "stack", label: "forward_stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "min(2, 0)", value: "0" }] },
            {
              kind: "answer",
              label: "forward(2) returns",
              value: "linkedin.com",
              sub: "two stacks · O(1) per operation",
            },
          ],
        },
      ],
    },
  ],
};
