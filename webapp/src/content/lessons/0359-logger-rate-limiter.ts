import type { Lesson } from "../../lib/types";

export const loggerRateLimiter: Lesson = {
  question: 359,
  statement:
    "Design a logger that receives a stream of messages with timestamps in non-decreasing order. A message printed at time `t` must not be printed again before `t + 10`, so `shouldPrintMessage(timestamp, message)` returns `True` only if that message has not been printed within the last 10 seconds - and then records it as printed. Implement the `Logger` class.",
  example: {
    input:
      'Logger(); shouldPrintMessage(1, "foo"); shouldPrintMessage(2, "bar"); shouldPrintMessage(3, "foo"); shouldPrintMessage(8, "bar"); shouldPrintMessage(10, "foo"); shouldPrintMessage(11, "foo")',
    output: "[null, true, true, false, false, false, true]",
    explanation:
      "foo prints at t=1, so it is blocked at t=3 (2 seconds later) and at t=10 (9 seconds later); at t=11 exactly 10 seconds have passed and it prints again. bar printed at t=2 is still blocked at t=8.",
  },
  tags: ["Hash Table", "Design", "Data Stream", "Queue"],
  approaches: [
    {
      id: "scan-the-log",
      name: "Scan the log",
      tagline: "Keep every printed (timestamp, message) pair and walk the whole log on each call.",
      time: "O(n) per call",
      space: "O(n)",
      pseudocode: [
        "printed = []      # every printed (timestamp, message)",
        "def shouldPrintMessage(timestamp, message):",
        "    for ts, msg in printed:",
        "        if msg == message and timestamp - ts < 10:",
        "            return False",
        "    printed.append((timestamp, message))",
        "    return True",
      ],
      code: `class Logger:
    def __init__(self):
        self.printed = []          # (timestamp, message)

    def shouldPrintMessage(self, timestamp, message):
        for ts, msg in self.printed:
            if msg == message and timestamp - ts < 10:
                return False
        self.printed.append((timestamp, message))
        return True`,
      steps: [
        {
          title: "Remember everything that was printed",
          body:
            "The most literal design: keep a list of every message that was actually printed, together with its timestamp. On each call, walk the list and look for the same message printed less than 10 seconds ago.\n\nThe log starts empty. Nothing is filtered, nothing expires - it only grows.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
            },
            { kind: "hash", label: "printed", entries: [], emptyHint: "nothing printed yet" },
            { kind: "vars", items: [{ name: "returns", value: "[]" }] },
          ],
        },
        {
          title: "t = 1, foo: nothing to compare",
          body:
            "The log is empty, so the loop body never runs - there is no earlier timestamp to subtract. The message is printed and stored: `printed = [(1, foo)]`.\n\nReturn `True`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "active" },
              pointers: [{ name: "call", index: 0 }],
            },
            { kind: "hash", label: "printed", entries: [{ key: "(1, foo)", value: "printed at 1", state: "new" }] },
            { kind: "vars", items: [{ name: "returns", value: "[true]" }] },
          ],
        },
        {
          title: "t = 2, bar: different message",
          body:
            "Scan the single entry `(1, foo)`: the message is `bar`, not `foo`, so the blocking condition is false no matter the timestamps. Append `(2, bar)` and return `True`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "call", index: 1 }],
            },
            {
              kind: "hash",
              label: "printed",
              entries: [
                { key: "(1, foo)", value: "printed at 1" },
                { key: "(2, bar)", value: "printed at 2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "[true, true]" }] },
          ],
        },
        {
          title: "t = 3, foo: 3 − 1 = 2",
          body:
            "The scan finds `(1, foo)`: same message. Now the timestamp difference decides: `3 - 1 = 2`, and `2 < 10`.\n\nToo soon - return `False` and print nothing. The log stays unchanged.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "call", index: 2 }],
            },
            {
              kind: "hash",
              label: "printed",
              entries: [
                { key: "(1, foo)", value: "printed at 1", state: "found" },
                { key: "(2, bar)", value: "printed at 2" },
              ],
            },
            { kind: "calc", label: "now − printed at", left: "3", op: "−", right: "1", result: "2", verdict: "too-small", verdictText: "2 < 10 → 'foo' is blocked" },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false]" }] },
          ],
        },
        {
          title: "t = 8, bar: 8 − 2 = 6",
          body:
            "The match is `(2, bar)`: `8 - 2 = 6 < 10` - still inside the 10-second window.\n\nReturn `False`. Notice the list keeps growing while most entries are far too old to matter - that waste is exactly what the next two approaches remove.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "call", index: 3 }],
            },
            {
              kind: "hash",
              label: "printed",
              entries: [
                { key: "(1, foo)", value: "printed at 1" },
                { key: "(2, bar)", value: "printed at 2", state: "found" },
              ],
            },
            { kind: "calc", left: "8", op: "−", right: "2", result: "6", verdict: "too-small", verdictText: "6 < 10 → 'bar' is blocked" },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false, false]" }] },
          ],
        },
        {
          title: "t = 10, foo: 10 − 1 = 9",
          body:
            "One second short! `10 - 1 = 9 < 10`, so `foo` is still blocked even though the call is 9 seconds after the first one.\n\nReturn `False`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "call", index: 4 }],
            },
            {
              kind: "hash",
              label: "printed",
              entries: [
                { key: "(1, foo)", value: "printed at 1", state: "found" },
                { key: "(2, bar)", value: "printed at 2" },
              ],
            },
            { kind: "calc", left: "10", op: "−", right: "1", result: "9", verdict: "too-small", verdictText: "9 < 10 → still blocked" },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false, false, false]" }] },
          ],
        },
        {
          title: "t = 11, foo: 11 − 1 = 10 → print",
          body:
            "`11 - 1 = 10`, and 10 is **not** less than 10 - the window is exactly over. The condition fails, the loop ends, and `(11, foo)` is appended.\n\nReturn `True`. The boundary is inclusive: a message may print again exactly 10 seconds later.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "call", index: 5 }],
            },
            {
              kind: "hash",
              label: "printed",
              entries: [
                { key: "(1, foo)", value: "printed at 1" },
                { key: "(2, bar)", value: "printed at 2" },
                { key: "(11, foo)", value: "printed at 11", state: "new" },
              ],
            },
            { kind: "calc", left: "11", op: "−", right: "1", result: "10", verdict: "match", verdictText: "10 ≥ 10 → allowed" },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false, false, false, true]" }] },
          ],
        },
        {
          title: "Six calls, six scans",
          body:
            "The full return sequence is `[true, true, false, false, false, true]`.\n\nEvery call rescans the entire history, so with a long stream the cost grows linearly per call - even though at most a handful of entries can ever be relevant.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "The waste",
            text: "The log never shrinks. An entry from hours ago is still compared on every future call.",
          },
          visual: [
            { kind: "answer", label: "returns", value: "[true, true, false, false, false, true]", sub: "O(n) per call · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "queue-plus-set",
      name: "Queue + set (10-second window)",
      tagline: "Keep only the messages of the last 10 seconds in a queue, and their names in a set.",
      time: "O(1) amortized per call",
      space: "O(k), k = messages in the last 10 seconds",
      pseudocode: [
        "window, recent = deque(), set()",
        "def shouldPrintMessage(timestamp, message):",
        "    while window and window[0][0] <= timestamp - 10:",
        "        window.popleft(); recent.remove(old)",
        "    if message in recent:",
        "        return False",
        "    window.append((timestamp, message))",
        "    recent.add(message)",
        "    return True",
      ],
      code: `class Logger:
    def __init__(self):
        self.window = deque()      # (timestamp, message) inside the last 10s
        self.recent = set()        # messages inside the window

    def shouldPrintMessage(self, timestamp, message):
        while self.window and self.window[0][0] <= timestamp - 10:
            _, old = self.window.popleft()
            self.recent.remove(old)
        if message in self.recent:
            return False
        self.window.append((timestamp, message))
        self.recent.add(message)
        return True`,
      steps: [
        {
          title: "A sliding 10-second window",
          body:
            "Instead of remembering everything, remember only what can still block a message: prints from the last 10 seconds. A queue keeps them in timestamp order (timestamps never decrease), and a set answers `is this message recent?` in O(1).\n\nBoth start empty.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
            },
            { kind: "vars", items: [{ name: "window", value: "[]" }, { name: "recent", value: "{}" }, { name: "returns", value: "[]" }] },
          ],
        },
        {
          title: "t = 1, foo: print and enter the window",
          body:
            "The window is empty, so the `while` has nothing to expire. `foo` is not in `recent`, so it prints: append `(1, foo)` and add `foo`.\n\nReturn `True`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "active" },
              pointers: [{ name: "call", index: 0 }],
            },
            {
              kind: "array",
              label: "window (oldest first)",
              values: ["(1, foo)"],
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "hash", label: "recent", entries: [{ key: "foo", value: "printed at 1", state: "new" }] },
            { kind: "vars", items: [{ name: "returns", value: "[true]" }] },
          ],
        },
        {
          title: "t = 2, bar: front is 1 second old",
          body:
            "Before printing anything, expire: the front `(1, foo)` is `2 - 1 = 1` second old, far less than 10 - so it stays.\n\n`bar` is not in `recent`, so it will print; this step is only the expiry check.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "call", index: 1 }],
            },
            {
              kind: "array",
              label: "window (oldest first)",
              values: ["(1, foo)"],
              states: { 0: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "now − front", left: "2", op: "−", right: "1", result: "1", verdict: "too-small", verdictText: "1 < 10 → keep (1, foo)" },
            { kind: "hash", label: "recent", entries: [{ key: "foo", value: "printed at 1" }] },
          ],
        },
        {
          title: "t = 2, bar: print",
          body:
            "The expiry loop did nothing, and `bar` is not in `recent`. Append `(2, bar)` and add `bar`.\n\nReturn `True`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "call", index: 1 }],
            },
            {
              kind: "array",
              label: "window (oldest first)",
              values: ["(1, foo)", "(2, bar)"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "hash",
              label: "recent",
              entries: [
                { key: "foo", value: "printed at 1" },
                { key: "bar", value: "printed at 2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "[true, true]" }] },
          ],
        },
        {
          title: "t = 3, foo: 3 − 1 = 2 < 10, foo recent → False",
          body:
            "Expiry check: `3 - 1 = 2 < 10`, the front stays. Then `foo` is already in `recent` - the same message inside the window.\n\nReturn `False`; nothing is appended.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "call", index: 2 }],
            },
            {
              kind: "array",
              label: "window (oldest first)",
              values: ["(1, foo)", "(2, bar)"],
              states: { 0: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "now − front", left: "3", op: "−", right: "1", result: "2", verdict: "too-small", verdictText: "2 < 10 → keep front" },
            {
              kind: "hash",
              label: "recent",
              entries: [
                { key: "foo", value: "printed at 1", state: "found" },
                { key: "bar", value: "printed at 2" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false]" }] },
          ],
        },
        {
          title: "t = 8, bar: 8 − 1 = 7 < 10, bar recent → False",
          body:
            "Front check: `8 - 1 = 7 < 10`, so `(1, foo)` stays. `bar` is in `recent` (printed at 2).\n\nReturn `False`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "call", index: 3 }],
            },
            {
              kind: "array",
              label: "window (oldest first)",
              values: ["(1, foo)", "(2, bar)"],
              states: { 0: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "now − front", left: "8", op: "−", right: "1", result: "7", verdict: "too-small", verdictText: "7 < 10 → keep front" },
            {
              kind: "hash",
              label: "recent",
              entries: [
                { key: "foo", value: "printed at 1" },
                { key: "bar", value: "printed at 2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false, false]" }] },
          ],
        },
        {
          title: "t = 10, foo: 10 − 1 = 9 < 10, foo recent → False",
          body:
            "`10 - 1 = 9 < 10` - one second short again, the front stays. `foo` is still in `recent`.\n\nReturn `False`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "call", index: 4 }],
            },
            {
              kind: "array",
              label: "window (oldest first)",
              values: ["(1, foo)", "(2, bar)"],
              states: { 0: "compare" },
              pointers: [{ name: "front", index: 0 }],
            },
            { kind: "calc", label: "now − front", left: "10", op: "−", right: "1", result: "9", verdict: "too-small", verdictText: "9 < 10 → keep front" },
            {
              kind: "hash",
              label: "recent",
              entries: [
                { key: "foo", value: "printed at 1", state: "found" },
                { key: "bar", value: "printed at 2" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false, false, false]" }] },
          ],
        },
        {
          title: "t = 11: 11 − 1 = 10 → expire foo",
          body:
            "Now `11 - 1 = 10 >= 10`: `(1, foo)` leaves the window, and `foo` is removed from `recent`.\n\nThis is the eviction the first approach never did - old entries are gone forever.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "call", index: 5 }],
            },
            {
              kind: "array",
              label: "window (oldest first)",
              values: ["(2, bar)"],
              pointers: [{ name: "front", index: 0 }],
              caption: "(1, foo) was popped",
            },
            { kind: "calc", label: "now − front", left: "11", op: "−", right: "1", result: "10", verdict: "match", verdictText: "10 ≥ 10 → pop (1, foo)" },
            { kind: "hash", label: "recent", entries: [{ key: "bar", value: "printed at 2" }] },
          ],
        },
        {
          title: "t = 11, foo: print again",
          body:
            "The new front is `(2, bar)`: `11 - 2 = 9 < 10`, so it stays. `foo` is no longer in `recent`, so it prints: append `(11, foo)`, add `foo`.\n\nReturn `True`. Each entry enters and leaves the queue once, so the total work is O(1) amortized per call.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "window (oldest first)",
              values: ["(2, bar)", "(11, foo)"],
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "hash",
              label: "recent",
              entries: [
                { key: "bar", value: "printed at 2" },
                { key: "foo", value: "printed at 11", state: "new" },
              ],
            },
            { kind: "answer", label: "returns", value: "[true, true, false, false, false, true]", sub: "O(1) amortized per call · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "last-timestamp",
      name: "Last timestamp per message",
      tagline: "One dict entry per message: when was it last printed? Compare, decide, overwrite.",
      time: "O(1) per call",
      space: "O(m), m = distinct messages",
      pseudocode: [
        "last = {}      # message -> last printed timestamp",
        "def shouldPrintMessage(timestamp, message):",
        "    if message in last and timestamp - last[message] < 10:",
        "        return False",
        "    last[message] = timestamp",
        "    return True",
      ],
      code: `class Logger:
    def __init__(self):
        self.last = {}             # message -> last printed timestamp

    def shouldPrintMessage(self, timestamp, message):
        if message in self.last and timestamp - self.last[message] < 10:
            return False
        self.last[message] = timestamp
        return True`,
      steps: [
        {
          title: "Only the latest timestamp matters",
          body:
            "Why keep a queue or a log? For one message, an older timestamp is always weaker than a newer one: if the newest print is more than 10 seconds old, every earlier print is too. So store just `message -> last printed timestamp`.\n\n`last` starts empty.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
            },
            { kind: "hash", label: "last", entries: [], emptyHint: "no message seen yet" },
            { kind: "vars", items: [{ name: "returns", value: "[]" }] },
          ],
        },
        {
          title: "t = 1, foo: first time",
          body:
            "`foo` is not in `last` - the first half of the condition is already false, so there is no subtraction to do. Store `last[foo] = 1` and return `True`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "active" },
              pointers: [{ name: "call", index: 0 }],
            },
            { kind: "hash", label: "last", entries: [{ key: "foo", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "returns", value: "[true]" }] },
          ],
        },
        {
          title: "t = 2, bar: first time too",
          body:
            "`bar` is new as well, so it prints: `last = {foo: 1, bar: 2}`.\n\nReturn `True`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "call", index: 1 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "foo", value: "1" },
                { key: "bar", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "[true, true]" }] },
          ],
        },
        {
          title: "t = 3, foo: 3 − 1 = 2",
          body:
            "`foo` is in `last`, so now the arithmetic decides: `3 - 1 = 2`, and `2 < 10`.\n\nReturn `False` - and do **not** update `last[foo]`; a blocked attempt is not a print.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "call", index: 2 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "foo", value: "1", state: "found" },
                { key: "bar", value: "2" },
              ],
            },
            { kind: "calc", label: "now − last[foo]", left: "3", op: "−", right: "1", result: "2", verdict: "too-small", verdictText: "2 < 10 → return False" },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false]" }] },
          ],
        },
        {
          title: "t = 8, bar: 8 − 2 = 6",
          body:
            "`8 - 2 = 6 < 10` → `bar` is blocked.\n\nReturn `False`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "call", index: 3 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "foo", value: "1" },
                { key: "bar", value: "2", state: "found" },
              ],
            },
            { kind: "calc", label: "now − last[bar]", left: "8", op: "−", right: "2", result: "6", verdict: "too-small", verdictText: "6 < 10 → return False" },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false, false]" }] },
          ],
        },
        {
          title: "t = 10, foo: 10 − 1 = 9",
          body:
            "`10 - 1 = 9 < 10` → `foo` is still blocked.\n\nReturn `False`. One more second and the answer flips.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "call", index: 4 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "foo", value: "1", state: "found" },
                { key: "bar", value: "2" },
              ],
            },
            { kind: "calc", label: "now − last[foo]", left: "10", op: "−", right: "1", result: "9", verdict: "too-small", verdictText: "9 < 10 → return False" },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false, false, false]" }] },
          ],
        },
        {
          title: "t = 11, foo: 11 − 1 = 10 → print",
          body:
            "`11 - 1 = 10` is not less than 10, so the condition fails: overwrite `last[foo] = 11` and return `True`.\n\nOverwriting is safe - the old timestamp can only block less than the new one.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "calls",
              values: ["(1, foo)", "(2, bar)", "(3, foo)", "(8, bar)", "(10, foo)", "(11, foo)"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "call", index: 5 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "foo", value: "11", state: "new" },
                { key: "bar", value: "2" },
              ],
            },
            { kind: "calc", label: "now − last[foo]", left: "11", op: "−", right: "1", result: "10", verdict: "match", verdictText: "10 ≥ 10 → allowed" },
            { kind: "vars", items: [{ name: "returns", value: "[true, true, false, false, false, true]" }] },
          ],
        },
        {
          title: "One dict lookup per call",
          body:
            "The final map is `{foo: 11, bar: 2}` and the returns are `[true, true, false, false, false, true]`.\n\nEach call does one membership test and one subtraction - O(1). The queue version uses less memory for long streams (it forgets old messages), while this dict is simpler and keeps one entry per distinct message forever.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Trade-off",
            text: "Dict: O(1) time, O(distinct messages) space. Queue + set: O(1) amortized, O(messages in the last 10s) space.",
          },
          visual: [
            {
              kind: "hash",
              label: "last (final)",
              entries: [
                { key: "foo", value: "11" },
                { key: "bar", value: "2" },
              ],
            },
            { kind: "answer", label: "returns", value: "[true, true, false, false, false, true]", sub: "O(1) per call · O(m) space" },
          ],
        },
      ],
    },
  ],
};
