import type { Lesson } from "../../lib/types";

export const exclusiveTimeOfFunctions: Lesson = {
  question: 636,
  statement:
    "On a single-threaded CPU, `n` functions (ids `0..n-1`) take turns running, sometimes nested inside each other. Each log line `id:start:t` or `id:end:t` records a call starting or ending at timestamp `t`. Return the exclusive time of every function: the units it actually ran, excluding time spent inside calls it made. Timestamps are inclusive - a call from 2 to 5 lasts 4 units.",
  example: {
    input: 'n = 2, logs = ["0:start:0", "1:start:2", "1:end:5", "0:end:6"]',
    output: "[3, 4]",
    explanation: "Function 1 runs 2..5 = 4 units. Function 0 runs 0..6 = 7 units, minus those 4 = 3.",
  },
  tags: ["Stack", "Simulation"],
  approaches: [
    {
      id: "replay-every-unit",
      name: "Replay every unit of time",
      tagline: "Expand the timeline: for each unit of time, replay the logs and charge whoever is on top of the stack.",
      time: "O(T · m)",
      space: "O(n)",
      pseudocode: [
        "h = last timestamp + 1",
        "result = [0] * n",
        "for t in 0..h-1:                # unit of time [t, t+1)",
        "    stack = []",
        "    for (ts, kind, f) in events:",
        "        if ts > t: break",
        '        if kind == "start": push f',
        "        elif ts < t: pop",
        "    result[stack[-1]] += 1",
        "return result",
      ],
      code: `def exclusive_time(n, logs):
    events = []
    for log in logs:
        f, kind, t = log.split(":")
        events.append((int(t), kind, int(f)))
    result = [0] * n
    for t in range(events[-1][0] + 1):
        stack = []
        for ts, kind, f in events:
            if ts > t:
                break
            if kind == "start":
                stack.append(f)
            elif ts < t:
                stack.pop()
        result[stack[-1]] += 1
    return result`,
      steps: [
        {
          title: "Seven units to simulate",
          body:
            "The problem counts whole units: unit `[t, t+1)` belongs to whichever function is on top of the stack at time `t`. The last log is at timestamp 6, and an end at 6 still owns unit `[6, 7)` - so there are 7 units to simulate.\n\nFor every unit the code replays all logs from the beginning. That is the most literal reading of the problem, and the slowest.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "timeline length", left: "6", op: "+", right: "1", result: "7" },
            { kind: "vars", items: [{ name: "n", value: "2" }, { name: "result", value: "[0, 0]" }] },
          ],
        },
        {
          title: "t = 0 and t = 1: function 0 owns them",
          body:
            "At `t = 0` the replay meets `0:start:0` and pushes 0. No end is old enough to pop, so units 0 and 1 are both charged to 0.\n\n`result[0]` has grown to 2: `result = [2, 0]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            { kind: "stack", label: "replay at t = 1", items: [{ value: "0", state: "active" }], topLabel: "running" },
            { kind: "vars", items: [{ name: "t", value: "1" }, { name: "result", value: "[2, 0]" }] },
          ],
        },
        {
          title: "t = 2: 1 starts and takes over",
          body:
            "At `t = 2` the replay now also reaches `1:start:2`, pushing 1 above 0. The top of the stack is the innermost running call, so unit `[2, 3)` goes to 1.\n\n`result = [2, 1]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "replay at t = 2",
              items: [{ value: "0" }, { value: "1", state: "active" }],
              topLabel: "running",
            },
            { kind: "vars", items: [{ name: "t", value: "2" }, { name: "result", value: "[2, 1]" }] },
          ],
        },
        {
          title: "t = 3 and t = 4: still inside 1",
          body:
            "No log changes the stack at 3 or 4, so both units go to 1.\n\nTwo more units: `result = [2, 3]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "stack",
              label: "replay at t = 4",
              items: [{ value: "0" }, { value: "1", state: "active" }],
              topLabel: "running",
            },
            { kind: "vars", items: [{ name: "t", value: "4" }, { name: "result", value: "[2, 3]" }] },
          ],
        },
        {
          title: "t = 5: the end is inclusive",
          body:
            "The replay reaches `1:end:5`, but 1 ran **through** timestamp 5 - its last unit is `[5, 6)`. The pop only fires when `ts < t`, and `5 < 5` is false, so 1 stays on top and unit 5 is charged to it.\n\n`result = [2, 4]`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              label: "pop? ts < t",
              left: "5",
              op: "<",
              right: "5",
              result: "False",
              verdictText: "no pop yet - the unit still belongs to 1",
            },
            { kind: "stack", items: [{ value: "0" }, { value: "1", state: "compare" }], topLabel: "running" },
            { kind: "vars", items: [{ name: "t", value: "5" }, { name: "result", value: "[2, 4]" }] },
          ],
        },
        {
          title: "t = 6: pop 1, charge 0",
          body:
            "Now `5 < 6` is true, so 1 is popped before unit `[6, 7)` is charged. The `0:end:6` event does not pop yet - the same inclusive rule. The top is 0 again: `result = [3, 4]`.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              label: "pop? ts < t",
              left: "5",
              op: "<",
              right: "6",
              result: "True",
              verdictText: "pop function 1",
            },
            { kind: "stack", label: "replay at t = 6", items: [{ value: "0", state: "active" }], topLabel: "running" },
            { kind: "vars", items: [{ name: "t", value: "6" }, { name: "result", value: "[3, 4]" }] },
          ],
        },
        {
          title: "Return [3, 4]",
          body:
            "All 7 units are assigned: function 0 owns units {0, 1, 6} = 3, function 1 owns {2, 3, 4, 5} = 4.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "array", label: "result", values: [3, 4], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "[3, 4]", sub: "function 0: 3 units · function 1: 4 units" },
          ],
        },
      ],
    },
    {
      id: "stack-prev",
      name: "Stack + previous timestamp",
      tagline: "One sweep: charge the time since the last event to whoever is on top of the stack.",
      time: "O(m)",
      space: "O(n)",
      pseudocode: [
        "result = [0] * n",
        "stack, prev = [], 0",
        "for each log:",
        "    f, kind, t = parse(log)",
        '    if kind == "start":',
        "        if stack: result[top] += t - prev",
        "        push f; prev = t",
        "    else:",
        "        result[top] += t - prev + 1",
        "        pop; prev = t + 1",
        "return result",
      ],
      code: `def exclusive_time(n, logs):
    result = [0] * n
    stack, prev = [], 0
    for log in logs:
        f, kind, t = log.split(":")
        f, t = int(f), int(t)
        if kind == "start":
            if stack:
                result[stack[-1]] += t - prev
            stack.append(f)
            prev = t
        else:
            result[stack.pop()] += t - prev + 1
            prev = t + 1
    return result`,
      steps: [
        {
          title: "prev is the accounted frontier",
          body:
            "One pass over the logs is enough if we track `prev`: the first timestamp not yet charged. Everything before it is already assigned to some function.\n\nStart with an empty stack, `prev = 0` and `result = [0, 0]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "prev", value: "0" }, { name: "result", value: "[0, 0]" }] },
          ],
        },
        {
          title: "0:start:0 - nothing to charge yet",
          body:
            "A `start` first charges the function currently on top for `[prev, t)` - but the stack is empty, so nobody was running. The elapsed time is still computed: `t - prev = 0 - 0 = 0`.\n\nThen 0 is pushed and `prev` moves to 0.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "elapsed = t − prev", left: "0", op: "−", right: "0", result: "0" },
            { kind: "stack", label: "stack", items: [{ value: "0", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "prev", value: "0" }, { name: "result", value: "[0, 0]" }] },
          ],
        },
        {
          title: "1:start:2 - charge 2 to 0",
          body:
            "Now `t = 2`, `prev = 0` and the top is 0. Function 0 ran alone from 0 up to (not including) 2: `2 - 0 = 2` units.\n\n`result[0] += 2` → `[2, 0]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "elapsed = t − prev", left: "2", op: "−", right: "0", result: "2" },
            { kind: "stack", label: "stack", items: [{ value: "0", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "prev", value: "0" }, { name: "result", value: "[2, 0]" }] },
          ],
        },
        {
          title: "Push 1 and move prev",
          body:
            "1 becomes the running call: push it, then set `prev = 2`. From now on elapsed time is credited to 1 until it ends.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "0" }, { value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "prev", value: "2" }, { name: "result", value: "[2, 0]" }] },
          ],
        },
        {
          title: "1:end:5 - span is 5 − 2 + 1",
          body:
            "On an `end` the call ran over `[prev, t]` - both ends included - so the span is `t - prev + 1`. First `5 - 2 = 3`, then `3 + 1 = 4`.\n\n`result[1] += 4` → `[2, 4]`; pop 1 and set `prev = 6`, because timestamp 5 is fully consumed.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdictText: "span of function 1" },
            { kind: "stack", label: "stack after pop", items: [{ value: "0" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "prev", value: "6" }, { name: "result", value: "[2, 4]" }] },
          ],
        },
        {
          title: "0:end:6 - span is 6 − 6 + 1",
          body:
            "Function 0 ends at 6. `prev` is already 6, so it gets `6 - 6 + 1 = 1` unit - just timestamp 6 itself.\n\n`result[0] += 1` → `[3, 4]`; pop 0 and set `prev = 7`. The stack is empty and the logs are done.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "6", op: "−", right: "6", result: "0" },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1", verdictText: "span of function 0" },
            { kind: "stack", label: "stack after pop", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "prev", value: "7" }, { name: "result", value: "[3, 4]" }] },
          ],
        },
        {
          title: "Return [3, 4]",
          body:
            "Each log is processed once and does O(1) work, so the sweep is O(m) for m logs - a single pass instead of replaying time.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            { kind: "array", label: "result", values: [3, 4], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "[3, 4]", sub: "O(m) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "stack-start-times",
      name: "Stack of start times",
      tagline: "Push (id, start) on every start. On an end, credit the whole span - then subtract it from the parent.",
      time: "O(m)",
      space: "O(n)",
      pseudocode: [
        "result = [0] * n",
        "stack = []                    # (id, start)",
        "for each log:",
        "    f, kind, t = parse(log)",
        '    if kind == "start":',
        "        push (f, t)",
        "    else:",
        "        f, start = pop",
        "        span = t - start + 1",
        "        result[f] += span",
        "        if stack: result[parent] -= span",
        "return result",
      ],
      code: `def exclusive_time(n, logs):
    result = [0] * n
    stack = []
    for log in logs:
        f, kind, t = log.split(":")
        f, t = int(f), int(t)
        if kind == "start":
            stack.append((f, t))
        else:
            fid, start = stack.pop()
            span = t - start + 1
            result[fid] += span
            if stack:
                result[stack[-1][0]] -= span
    return result`,
      steps: [
        {
          title: "Stack of open calls",
          body:
            "This version never tracks `prev`. The stack holds open calls as `(id, start)`, so when a call ends we know its full span: `t - start + 1`.\n\n`result = [0, 0]` and the stack starts empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "open call" },
            { kind: "vars", items: [{ name: "result", value: "[0, 0]" }] },
          ],
        },
        {
          title: "0:start:0 → push (0, 0)",
          body:
            "The first call opens at time 0: push the pair `(0, 0)`. Nothing is charged yet - we only charge when a call closes.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "(0, 0)", state: "active" }], topLabel: "open call" },
            { kind: "vars", items: [{ name: "result", value: "[0, 0]" }] },
          ],
        },
        {
          title: "1:start:2 → push (1, 2)",
          body:
            "Function 1 starts at 2 while 0 is still open: push `(1, 2)` on top. The stack now reads bottom → top as `(0, 0), (1, 2)`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "(0, 0)" }, { value: "(1, 2)", state: "active" }],
              topLabel: "open call",
            },
          ],
        },
        {
          title: "1:end:5 → pop and compute span",
          body:
            "The end closes the innermost call: pop `(1, 2)`. Its span is `t - start + 1 = 5 - 2 + 1 = 4` - computed before anything is credited.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "span = t − start + 1", left: "5", op: "−", right: "2", result: "3" },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4", verdictText: "4 units for function 1" },
            { kind: "stack", label: "stack after pop", items: [{ value: "(0, 0)" }], topLabel: "open call" },
          ],
        },
        {
          title: "Credit 1, pre-charge 0",
          body:
            "Function 1 gets its 4 units: `result[1] = 4`. But 0's span will later be computed as 7 units **including** 1's 4 - so subtract 4 from 0 right now: `result[0] = -4`.\n\nThe negative value looks odd, but it is a placeholder that 0's own end will settle.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["-4", 4],
              states: { 0: "compare", 1: "found" },
            },
            { kind: "stack", label: "stack", items: [{ value: "(0, 0)", state: "active" }], topLabel: "parent" },
          ],
        },
        {
          title: "0:end:6 → pop and compute span",
          body:
            "Now 0 closes: pop `(0, 0)` and compute `6 - 0 + 1 = 7`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "span = t − start + 1", left: "6", op: "−", right: "0", result: "6" },
            { kind: "calc", left: "6", op: "+", right: "1", result: "7", verdictText: "7 units for function 0" },
            { kind: "stack", label: "stack after pop", items: [], topLabel: "open call" },
          ],
        },
        {
          title: "Settle 0: −4 + 7 = 3",
          body:
            "`result[0] += 7` turns the placeholder −4 into 3. The stack is empty, so there is no parent to subtract from.\n\nFinal: `result = [3, 4]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "calc", left: "-4", op: "+", right: "7", result: "3" },
            { kind: "array", label: "result", values: [3, 4], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Return [3, 4]",
          body:
            "Every call is pushed once and popped once, so the work is linear in the number of logs. No time is ever simulated unit by unit.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: "[3, 4]", sub: "O(m) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
