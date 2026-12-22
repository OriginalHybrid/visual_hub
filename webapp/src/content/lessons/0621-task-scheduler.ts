import type { Lesson } from "../../lib/types";

export const taskScheduler: Lesson = {
  question: 621,
  statement:
    "You are given a list of CPU `tasks` (each letter is one unit-time task) and a cooldown `n`. Two copies of the same task must be separated by at least `n` intervals, and the CPU may sit idle in between. Return the minimum number of intervals needed to finish every task.",
  example: {
    input: 'tasks = ["A","A","A","B","B","B"], n = 2',
    output: "8",
    explanation: "A B idle A B idle A B - 8 intervals, and the two idle slots are unavoidable because A must wait 2 intervals after each run.",
  },
  tags: ["Array", "Hash Table", "Greedy", "Sorting", "Heap (Priority Queue)", "Counting"],
  approaches: [
    {
      id: "simulate-seconds",
      name: "Simulate every second",
      tagline: "Model the CPU clock: each second run the most urgent ready task, or idle if nothing is ready.",
      time: "O(total × k)",
      space: "O(k)",
      pseudocode: [
        "remaining = counts of each task",
        "ready = {}               # task -> earliest time it can run again",
        "time = 0",
        "while remaining:",
        "    options = tasks whose cooldown has expired",
        "    if options:",
        "        t = option with the most copies left",
        "        remaining[t] -= 1",
        "        ready[t] = time + n + 1",
        "    time += 1",
        "return time",
      ],
      code: `from collections import Counter
def least_interval(tasks, n):
    remaining = Counter(tasks)
    ready = {}
    time = 0
    while remaining:
        options = [t for t in remaining if ready.get(t, 0) <= time]
        if options:
            t = max(options, key=lambda x: remaining[x])
            remaining[t] -= 1
            if remaining[t] == 0:
                del remaining[t]
            ready[t] = time + n + 1
        time += 1
    return time`,
      steps: [
        {
          title: "The CPU state",
          body:
            "This approach is the most literal reading of the problem: keep a clock and run one task per tick, exactly like a real CPU.\n\n`remaining` counts the copies of each task and `ready` stores, per task, the earliest time it may run again.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "remaining",
              entries: [
                { key: "A", value: "3" },
                { key: "B", value: "3" },
              ],
            },
            { kind: "hash", label: "ready", entries: [], emptyHint: "nothing is cooling yet" },
            { kind: "vars", items: [{ name: "time", value: "0" }] },
          ],
        },
        {
          title: "time 0: both tasks are ready",
          body:
            "At time 0 nothing has run, so `ready.get(t, 0)` returns the default 0 for both tasks and `0 <= 0` holds.\n\nThe options list is `[A, B]` - two tasks compete for this second.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              label: "cooldown check",
              left: "0",
              op: "<=",
              right: "0",
              result: "True",
              verdictText: "both tasks are options",
            },
            {
              kind: "hash",
              label: "remaining",
              entries: [
                { key: "A", value: "3", state: "active" },
                { key: "B", value: "3", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "options", value: "A, B" }] },
          ],
        },
        {
          title: "Pick A - most copies left",
          body:
            "When several tasks are ready, run the one with the most copies left: it is the hardest to fit later. A and B are tied at 3, and `max` keeps the first one it sees, which is A.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "copies left",
              left: "3",
              op: "=",
              right: "3",
              result: "True",
              verdictText: "tie → max() keeps A",
            },
            {
              kind: "hash",
              label: "remaining",
              entries: [
                { key: "A", value: "3", state: "active" },
                { key: "B", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Run A: 3 → 2",
          body: "A is executed this second, so one copy disappears: `3 - 1 = 2`. The timeline records the run.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdictText: "one copy of A done" },
            {
              kind: "hash",
              label: "remaining",
              entries: [
                { key: "A", value: "2", state: "found" },
                { key: "B", value: "3" },
              ],
            },
            { kind: "array", label: "timeline", chars: true, values: ["A"], indexLabels: [1] },
          ],
        },
        {
          title: "A cools until time 3",
          body:
            "After running, A may not run again for `n = 2` more intervals: `ready[A] = time + n + 1 = 0 + 2 + 1 = 3`.\n\nFrom now on the cooldown check compares against 3.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "ready[A]", value: "0 + 2 + 1 = 3" },
                { name: "time", value: "0" },
              ],
            },
            { kind: "hash", label: "ready", entries: [{ key: "A", value: "3", state: "new" }] },
            { kind: "array", label: "timeline", chars: true, values: ["A"], indexLabels: [1] },
          ],
        },
        {
          title: "time 1: A is blocked",
          body:
            "The clock advances. For A, `ready[A] = 3` and `3 <= 1` is False, so A is not an option; B is the only candidate.\n\nB runs: `3 - 1 = 2`, and it cools until `1 + 2 + 1 = 4`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "A available?", left: "3", op: "<=", right: "1", result: "False", verdictText: "A is skipped" },
            {
              kind: "hash",
              label: "remaining",
              entries: [
                { key: "A", value: "2", state: "muted" },
                { key: "B", value: "2", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "ready",
              entries: [
                { key: "A", value: "3" },
                { key: "B", value: "4", state: "new" },
              ],
            },
            { kind: "array", label: "timeline", chars: true, values: ["A", "B"], indexLabels: [1, 2] },
          ],
        },
        {
          title: "time 2: nothing ready → idle",
          body:
            "Now `3 <= 2` and `4 <= 2` are both False, so `options` is empty and the `if` body is skipped. The CPU idles for this second - only the clock moves, `time` becomes 3.\n\nThe timeline gets a gap.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "remaining",
              entries: [
                { key: "A", value: "2", state: "muted" },
                { key: "B", value: "2", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "ready",
              entries: [
                { key: "A", value: "3" },
                { key: "B", value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "options", value: "none" }, { name: "time", value: "2 → 3" }] },
            { kind: "array", label: "timeline", chars: true, values: ["A", "B", "·"], indexLabels: [1, 2, 3], states: { 2: "muted" } },
          ],
        },
        {
          title: "time 3: A is back - 2 → 1",
          body:
            "At time 3, `ready[A] = 3 <= 3` is True again, so A is runnable and runs: `2 - 1 = 1`. Its new cooldown ends at `3 + 2 + 1 = 6`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "A available?", left: "3", op: "<=", right: "3", result: "True", verdictText: "run A" },
            {
              kind: "hash",
              label: "remaining",
              entries: [
                { key: "A", value: "1", state: "found" },
                { key: "B", value: "2" },
              ],
            },
            { kind: "array", label: "timeline", chars: true, values: ["A", "B", "·", "A"], indexLabels: [1, 2, 3, 4] },
          ],
        },
        {
          title: "The rhythm repeats to time 8",
          body:
            "time 4: B runs (2 → 1). time 5: idle. time 6: A runs (1 → 0, deleted from `remaining`). time 7: B runs (1 → 0, deleted).\n\nWith `remaining` empty the while loop stops and the clock - already advanced to 8 - is returned. The process was correct but it ticked through every second, idles included.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "timeline",
              chars: true,
              values: ["A", "B", "·", "A", "B", "·", "A", "B"],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "muted", 5: "muted" },
              caption: "two idle slots",
            },
            { kind: "hash", label: "remaining", entries: [], emptyHint: "empty → loop ends" },
            { kind: "answer", label: "return", value: "8", sub: "A B idle A B idle A B" },
          ],
        },
      ],
    },
    {
      id: "rounds",
      name: "Fill rounds of n + 1",
      tagline: "One round is n + 1 slots: run the most frequent tasks once each, then repeat.",
      time: "O(rounds × k log k)",
      space: "O(k)",
      pseudocode: [
        "counts = frequencies of every task",
        "time = 0",
        "while counts:",
        "    sort counts from largest to smallest",
        "    k = min(number of tasks left, n + 1)",
        "    run the k most frequent tasks once",
        "    drop the tasks that reached 0",
        "    time += n + 1 if anything is left else k",
        "return time",
      ],
      code: `from collections import Counter
def least_interval(tasks, n):
    counts = list(Counter(tasks).values())
    time = 0
    while counts:
        counts.sort(reverse=True)
        k = min(len(counts), n + 1)
        for i in range(k):
            counts[i] -= 1
        counts = [c for c in counts if c > 0]
        time += n + 1 if counts else k
    return time`,
      steps: [
        {
          title: "Count the tasks",
          body:
            "Instead of tracking each second, run whole rounds. Within one round of `n + 1` slots every task can appear at most once - the cooldown forces that.\n\nStart with the two frequencies.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "3" },
                { key: "B", value: "3" },
              ],
            },
            { kind: "array", label: "counts as a list", values: [3, 3], indexLabels: ["A", "B"] },
          ],
        },
        {
          title: "Sort and size the round: k = 2",
          body:
            "Sorting descending keeps the most frequent tasks at the front. A round has `n + 1 = 3` slots, but there are only 2 tasks, so `k = min(2, 3) = 2` tasks run this round.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "counts (sorted)",
              values: [3, 3],
              indexLabels: ["A", "B"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", label: "k = min(len, n + 1)", left: "2", op: "min", right: "3", result: "2" },
          ],
        },
        {
          title: "Run the top 2: 3 → 2 each",
          body:
            "Each of the k tasks is executed once, so each count drops by 1. The round has 3 slots but only 2 real tasks - the third slot is idle.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2", verdictText: "for both A and B" },
            {
              kind: "array",
              label: "counts",
              values: [2, 2],
              indexLabels: ["A", "B"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "round 1",
              chars: true,
              values: ["A", "B", "·"],
              indexLabels: [1, 2, 3],
              states: { 2: "muted" },
              caption: "n + 1 = 3 slots, one of them idle",
            },
          ],
        },
        {
          title: "Nothing reached 0",
          body: "Both counts are still positive, so the filter keeps both tasks. Nothing is removed yet.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "array", label: "counts", values: [2, 2], indexLabels: ["A", "B"] },
            { kind: "vars", items: [{ name: "dropped", value: "none" }] },
          ],
        },
        {
          title: "time += 3 → 3",
          body:
            "Tasks remain, so the full round was used, idle slot included: `time = 0 + 3 = 3`.\n\nHad this been the last round, only `k` would be added - no trailing idle.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "3", result: "3", verdictText: "one full round" },
            { kind: "vars", items: [{ name: "time", value: "3" }] },
          ],
        },
        {
          title: "Round 2: [2, 2] → [1, 1]",
          body:
            "Sort again (same order), k = 2 again, decrement again: `[1, 1]`. Both tasks survive the filter, so `time` becomes 6.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "counts", values: [1, 1], indexLabels: ["A", "B"], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "time", value: "3 → 6" }] },
          ],
        },
        {
          title: "Round 3: [1, 1] → [0, 0]",
          body: "One more decrement empties both counts: `1 - 1 = 0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "array", label: "counts", values: [0, 0], indexLabels: ["A", "B"], states: { 0: "muted", 1: "muted" } },
          ],
        },
        {
          title: "Last round adds only k = 2",
          body:
            "The filter drops every zero, so `counts` is empty - and the `else` branch adds just `k = 2` instead of the full window: `6 + 2 = 8`.\n\nThe final round has no idle slot after it, which is exactly why the formula cannot blindly add 3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "counts", values: [], caption: "filtered out - the while loop ends" },
            { kind: "calc", left: "6", op: "+", right: "2", result: "8", verdict: "match", verdictText: "no trailing idle" },
            { kind: "vars", items: [{ name: "time", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Return 8",
          body: "Three rounds: two full windows of 3 and a final window of 2. `8` intervals in total.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "timeline",
              chars: true,
              values: ["A", "B", "·", "A", "B", "·", "A", "B"],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "muted", 5: "muted" },
            },
            { kind: "answer", label: "return", value: "8", sub: "O(rounds × k log k) time" },
          ],
        },
      ],
    },
    {
      id: "formula",
      name: "Idle-slot formula",
      tagline: "The busiest task forces a frame of (f - 1) windows plus a last row - count it directly.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "counts = frequencies of every task",
        "f = max(counts)",
        "m = counts.count(f)",
        "frame = (f - 1) * (n + 1) + m",
        "return max(frame, len(tasks))",
      ],
      code: `from collections import Counter
def least_interval(tasks, n):
    counts = list(Counter(tasks).values())
    f = max(counts)
    m = counts.count(f)
    frame = (f - 1) * (n + 1) + m
    return max(frame, len(tasks))`,
      steps: [
        {
          title: "Count the tasks",
          body:
            "The answer can be computed without simulating anything. Start from the frequencies - here A and B both appear 3 times.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "tasks",
              chars: true,
              values: ["A", "A", "A", "B", "B", "B"],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "3" },
                { key: "B", value: "3" },
              ],
            },
          ],
        },
        {
          title: "The busiest task: f = 3",
          body:
            "`f` is the largest frequency. The task that appears most often dictates the shape of the whole schedule, because its copies must be spread `n` apart.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "frequencies",
              values: [3, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "f", index: 0 }],
              caption: "A and B both appear 3 times",
            },
            { kind: "calc", label: "f = max", left: "3", op: "max", right: "3", result: "3" },
          ],
        },
        {
          title: "How many share it: m = 2",
          body:
            "`m` counts the tasks whose frequency equals `f`. They will all appear in the final row of the frame - here both A and B do.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "A", value: "3", state: "found" },
                { key: "B", value: "3", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "m", value: "2" }] },
          ],
        },
        {
          title: "Gaps after each busy run: f − 1 = 2",
          body:
            "Between the 3 copies of A there are `f - 1 = 2` stretches that must each hold at least `n = 2` other intervals.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "f − 1", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Each stretch is n + 1 = 3 slots",
          body:
            "A stretch is the cooldown plus the next A itself: 2 waiting slots and 1 A - a window of `n + 1 = 3`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "n + 1", left: "2", op: "+", right: "1", result: "3" },
            {
              kind: "array",
              label: "one window",
              chars: true,
              values: ["?", "?", "A"],
              indexLabels: [1, 2, 3],
              states: { 2: "active" },
              caption: "two slots for other work, then A again",
            },
          ],
        },
        {
          title: "Two windows: 2 × 3 = 6",
          body: "`(f - 1)` windows of `(n + 1)` slots each: `2 × 3 = 6` slots before the last row.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "(f − 1) × (n + 1)", left: "2", op: "×", right: "3", result: "6" },
          ],
        },
        {
          title: "Plus the final row: 6 + 2 = 8",
          body:
            "After the last window there is one final A - and any other task with frequency `m` sits next to it. That is the `+ m`: `6 + 2 = 8`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "frame", left: "6", op: "+", right: "2", result: "8", verdict: "match", verdictText: "size of the frame" },
            {
              kind: "array",
              label: "the frame",
              chars: true,
              values: ["A", "·", "·", "A", "·", "·", "A", "B"],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active", 3: "active", 6: "active", 7: "found" },
              caption: "A every n + 1 slots, and the last row holds the m = 2 frequent tasks",
            },
          ],
        },
        {
          title: "Never shorter than all tasks: max(8, 6) = 8",
          body:
            "If there are many distinct tasks, the idle slots get filled and the schedule is simply `len(tasks)` long. So the answer is the larger of the frame and the task count: `max(8, 6) = 8`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "final answer", left: "8", op: "vs", right: "6", result: "8", verdict: "match", verdictText: "the idle frame wins" },
          ],
        },
        {
          title: "The schedule: 8 intervals",
          body:
            "Filling the frame gives `A B · A B · A B`: every non-idle slot is used, and the two gaps remain because only two tasks exist. O(n) counting, no simulation.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "timeline",
              chars: true,
              values: ["A", "B", "·", "A", "B", "·", "A", "B"],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8],
              states: { 2: "muted", 5: "muted" },
              caption: "8 intervals - 6 tasks and 2 idle",
            },
            { kind: "answer", label: "return", value: "8", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
