import type { Lesson } from "../../lib/types";

export const printInOrder: Lesson = {
  question: 1114,
  statement:
    "Three threads share one `Foo` object and call `first()`, `second()` and `third()` in some arbitrary order. Each method receives a print function. Design `Foo` so that `\"first\"` is printed before `\"second\"`, and `\"second\"` before `\"third\"`, no matter how the scheduler interleaves the threads.",
  example: {
    input: "calls = [1, 2, 3]",
    output: '"firstsecondthird"',
    explanation:
      "The array is the order the threads are fired: thread A calls first(), B calls second(), C calls third(). They still run asynchronously, yet the printed text must always be firstsecondthird.",
  },
  tags: ["Concurrency"],
  approaches: [
    {
      id: "spin-on-flags",
      name: "Spin on flags",
      tagline: "Two booleans and two busy loops - the most literal way to enforce an order.",
      time: "O(1) work, but wasted CPU",
      space: "O(1)",
      pseudocode: [
        "init: done1 = done2 = False",
        "first():  print 'first';  done1 = True",
        "second(): while not done1: spin",
        "          print 'second'; done2 = True",
        "third():  while not done2: spin",
        "          print 'third'",
      ],
      code: `class Foo:
    def __init__(self):
        self.done1 = False
        self.done2 = False

    def first(self, printFirst):
        printFirst()
        self.done1 = True

    def second(self, printSecond):
        while not self.done1:
            pass
        printSecond()
        self.done2 = True

    def third(self, printThird):
        while not self.done2:
            pass
        printThird()`,
      steps: [
        {
          title: "Three threads, zero guarantees",
          body:
            "`first`, `second` and `third` run on separate threads, and the scheduler may start them in any order - even one at a time. The only shared state is two booleans, both False.\n\nNothing is printed yet. A thread that arrives too early must wait for its flag to flip. CPython's GIL makes each simple flag read and write atomic; in other languages you would need volatile or atomic variables.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "printed", values: [], caption: "nothing printed yet" },
            {
              kind: "vars",
              items: [
                { name: "done1", value: "False" },
                { name: "done2", value: "False" },
              ],
            },
          ],
        },
        {
          title: "third() checks done2 first",
          body:
            "Suppose the scheduler runs `third()` first. Its guard is `while not self.done2`: compute `not False = True`, so the loop body runs and the thread keeps spinning.\n\nIt re-checks the flag on every iteration until `done2` becomes True.",
          pseudoLine: 5,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "done2", value: "False" },
                { name: "not done2", value: "True", state: "active" },
                { name: "third()", value: "keeps spinning", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "third()", value: "spinning on done2", state: "active" },
                { key: "second()", value: "runnable" },
                { key: "first()", value: "runnable" },
              ],
            },
          ],
        },
        {
          title: "second() checks done1",
          body:
            "The scheduler switches to `second()`. Its guard is `while not self.done1`: `not False = True` again, so it spins too.\n\nBoth waiting threads now burn CPU while `first()` has not run yet.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "done1", value: "False" },
                { name: "not done1", value: "True", state: "active" },
                { name: "second()", value: "keeps spinning", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "second()", value: "spinning on done1", state: "active" },
                { key: "third()", value: "spinning on done2", state: "muted" },
                { key: "first()", value: "runnable" },
              ],
            },
          ],
        },
        {
          title: "first() prints 'first'",
          body:
            "`first()` has no guard at all - it is the thread that starts the chain. It calls `printFirst()` immediately, so the output becomes `[\"first\"]`.\n\nImmediately after that it will set `done1 = True`.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            { kind: "array", label: "printed", values: ["first"], states: { 0: "found" } },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "first()", value: "printFirst()", state: "active" },
                { key: "second()", value: "still spinning", state: "muted" },
                { key: "third()", value: "still spinning", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "done1 = True unlocks second",
          body:
            "`first` writes `done1 = True`. On its next spin `second` computes `not True = False`, so its while loop exits.\n\nThe flag is the only thing that changed - no lock is involved.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "done1", value: "True", state: "found" },
                { name: "not done1", value: "False" },
                { name: "second()", value: "leaves the loop", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "second()", value: "guard is False → continue", state: "active" },
                { key: "third()", value: "still spinning", state: "muted" },
                { key: "first()", value: "finished", state: "found" },
              ],
            },
          ],
        },
        {
          title: "second() prints 'second'",
          body:
            "Past the loop, `printSecond()` runs and the output becomes `[\"first\", \"second\"]`.\n\nThen `done2 = True`, which is the only thing `third` is watching.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "printed",
              values: ["first", "second"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "done2", value: "True", state: "found" },
                { name: "third()", value: "next check passes", state: "new" },
              ],
            },
          ],
        },
        {
          title: "done2 = True → third prints",
          body:
            "Now `third` computes `not True = False` and leaves its loop. It calls `printThird()` and the output is complete: `[\"first\", \"second\", \"third\"]`.",
          pseudoLine: 6,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "printed",
              values: ["first", "second", "third"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "third()", value: "printThird()", state: "active" },
                { key: "second()", value: "finished", state: "found" },
                { key: "first()", value: "finished", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Every schedule gives firstsecondthird",
          body:
            "Whichever thread the scheduler runs first, the two guards force the order. The cost: a spinning thread never sleeps, it just wastes CPU slices.",
          note: {
            kind: "warn",
            title: "Why spinning is wasteful",
            text: "The thread stays runnable the whole time, so the OS keeps scheduling it even though it has nothing to do. On one core it competes with the thread that could actually make progress.",
          },
          visual: [
            {
              kind: "matrix",
              label: "timeline",
              rows: [
                ["print", "done1", "", "", ""],
                ["spin", "spin", "print", "done2", ""],
                ["spin", "spin", "spin", "spin", "print"],
              ],
              states: {
                "0,0": "found",
                "1,2": "found",
                "2,4": "found",
                "1,0": "muted",
                "1,1": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
                "2,3": "muted",
              },
              caption: "rows are threads, columns are moments in time →",
            },
            { kind: "answer", label: "output", value: "firstsecondthird", sub: "order enforced by two flags" },
          ],
        },
      ],
    },
    {
      id: "events",
      name: "Two events",
      tagline: "An Event is a flag with wait(): sleep until set, no spinning.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "init: first_done = Event(); second_done = Event()",
        "first():  print 'first';  first_done.set()",
        "second(): first_done.wait();  print 'second';  second_done.set()",
        "third():  second_done.wait();  print 'third'",
      ],
      code: `import threading

class Foo:
    def __init__(self):
        self.first_done = threading.Event()
        self.second_done = threading.Event()

    def first(self, printFirst):
        printFirst()
        self.first_done.set()

    def second(self, printSecond):
        self.first_done.wait()
        printSecond()
        self.second_done.set()

    def third(self, printThird):
        self.second_done.wait()
        printThird()`,
      steps: [
        {
          title: "Events start unset",
          body:
            "`threading.Event` is a flag with a blocking read: `wait()` sleeps until someone calls `set()`. Both events start unset, so a thread that waits now will sleep.\n\nThe output is still empty.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "printed", values: [], caption: "nothing printed yet" },
            {
              kind: "vars",
              items: [
                { name: "first_done", value: "unset", state: "muted" },
                { name: "second_done", value: "unset", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "third() waits on second_done",
          body:
            "`third` calls `second_done.wait()`. First compute the event state: `is_set()` is False, so `wait()` has to block.\n\nUnlike the spin version, the thread is parked - the OS will not schedule it until the event is set.",
          pseudoLine: 4,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "second_done.is_set()", value: "False" },
                { name: "third()", value: "blocks", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "third()", value: "blocked in second_done.wait()", state: "muted" },
                { key: "second()", value: "runnable", state: "active" },
                { key: "first()", value: "runnable" },
              ],
            },
          ],
        },
        {
          title: "second() waits on first_done",
          body:
            "`second` calls `first_done.wait()`. `first_done.is_set()` is False too, so it blocks as well.\n\nNow two threads are asleep, and only `first` can make progress.",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "first_done.is_set()", value: "False" },
                { name: "second()", value: "blocks", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "second()", value: "blocked in first_done.wait()", state: "muted" },
                { key: "third()", value: "blocked in second_done.wait()", state: "muted" },
                { key: "first()", value: "runnable", state: "active" },
              ],
            },
          ],
        },
        {
          title: "first() prints 'first'",
          body:
            "`first` runs and prints immediately - it has nothing to wait for. The output is `[\"first\"]`.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            { kind: "array", label: "printed", values: ["first"], states: { 0: "found" } },
          ],
        },
        {
          title: "first_done.set() wakes second",
          body:
            "`set()` flips the event to set. The value is now True, so `second`'s `wait()` returns and it becomes runnable again.\n\n`third` is still asleep: `second_done` is untouched.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "first_done", value: "set", state: "found" },
                { name: "first_done.is_set()", value: "True" },
                { name: "second()", value: "wakes up", state: "new" },
                { name: "third()", value: "still waiting", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "second() prints 'second'",
          body:
            "`wait()` returned, so `printSecond()` runs: the output grows to `[\"first\", \"second\"]`.",
          pseudoLine: 3,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "printed",
              values: ["first", "second"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "second()", value: "printing 'second'", state: "active" },
                { key: "third()", value: "blocked in second_done.wait()", state: "muted" },
                { key: "first()", value: "finished", state: "found" },
              ],
            },
          ],
        },
        {
          title: "second_done.set() wakes third",
          body:
            "`second` sets its own event. Compute `second_done.is_set()`: True, so `third`'s `wait()` returns.\n\nThe chain is complete - every wait has a matching set.",
          pseudoLine: 3,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "first_done", value: "set" },
                { name: "second_done", value: "set", state: "found" },
                { name: "third()", value: "wakes up", state: "new" },
              ],
            },
          ],
        },
        {
          title: "third() prints 'third'",
          body:
            "`printThird()` runs and the output is `[\"first\", \"second\", \"third\"]` - regardless of which thread the scheduler started first.",
          pseudoLine: 4,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "printed",
              values: ["first", "second", "third"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Timeline: waits become wakes",
          body:
            "Each row is a thread and each column is a moment. A waiting cell turns into a wake cell exactly when the event above it is set.\n\nNo thread ever spins: a blocked `wait()` consumes no CPU.",
          note: {
            kind: "tip",
            title: "Event vs Semaphore",
            text: "An Event is a one-way flag - once set it stays set. A Semaphore(0) is the same handoff with release()/acquire(), and it also works if the signal must be consumed exactly once.",
          },
          visual: [
            {
              kind: "matrix",
              label: "timeline",
              rows: [
                ["print", "set", "", "", ""],
                ["wait", "wake", "print", "set", ""],
                ["wait", "wait", "wait", "wake", "print"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,1": "compare",
                "1,2": "found",
                "1,3": "found",
                "2,3": "compare",
                "2,4": "found",
                "1,0": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "rows are threads, columns are moments in time →",
            },
            { kind: "answer", label: "output", value: "firstsecondthird", sub: "O(1) time · threads sleep instead of spinning" },
          ],
        },
      ],
    },
    {
      id: "lock-handoff",
      name: "Lock handoff",
      tagline: "Each lock starts held and is released to the next thread - a baton pass.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "init: after_first = Lock(); after_second = Lock()",
        "      after_first.acquire(); after_second.acquire()   # start locked",
        "first():  print 'first';  after_first.release()",
        "second(): after_first.acquire();  print 'second';  after_second.release()",
        "third():  after_second.acquire();  print 'third'",
      ],
      code: `import threading

class Foo:
    def __init__(self):
        self.after_first = threading.Lock()
        self.after_second = threading.Lock()
        self.after_first.acquire()
        self.after_second.acquire()

    def first(self, printFirst):
        printFirst()
        self.after_first.release()

    def second(self, printSecond):
        self.after_first.acquire()
        printSecond()
        self.after_second.release()

    def third(self, printThird):
        self.after_second.acquire()
        printThird()`,
      steps: [
        {
          title: "Locks start held",
          body:
            "A `Lock` is closed until someone releases it: `acquire()` blocks while it is held. Both locks are acquired immediately in `__init__`, so nothing can pass them yet.\n\nThis turns each lock into a one-slot baton.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "after_first", value: "held", state: "muted" },
                { name: "after_second", value: "held", state: "muted" },
              ],
            },
            { kind: "array", label: "printed", values: [], caption: "nothing printed yet" },
          ],
        },
        {
          title: "third() blocks on after_second",
          body:
            "`third` calls `after_second.acquire()`. Compute `locked()`: True, so the call blocks until someone releases it.\n\nNo flag is checked in a loop - the thread simply sleeps inside the lock.",
          pseudoLine: 5,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "after_second.locked()", value: "True" },
                { name: "third()", value: "blocks", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "third()", value: "blocked in after_second.acquire()", state: "muted" },
                { key: "second()", value: "runnable", state: "active" },
                { key: "first()", value: "runnable" },
              ],
            },
          ],
        },
        {
          title: "second() blocks on after_first",
          body:
            "`second` calls `after_first.acquire()`. That lock is held too (`locked()` is True), so `second` blocks as well.\n\nOnly `first` can move now.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "after_first.locked()", value: "True" },
                { name: "second()", value: "blocks", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "second()", value: "blocked in after_first.acquire()", state: "muted" },
                { key: "third()", value: "blocked in after_second.acquire()", state: "muted" },
                { key: "first()", value: "runnable", state: "active" },
              ],
            },
          ],
        },
        {
          title: "first() prints 'first'",
          body:
            "`first` holds no lock on its way in - it just prints. Output: `[\"first\"]`.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "array", label: "printed", values: ["first"], states: { 0: "found" } },
          ],
        },
        {
          title: "first() releases after_first",
          body:
            "`after_first.release()` opens the lock. `locked()` becomes False, and the waiting `second` is woken to try `acquire()` again.\n\n`after_second` is untouched, so `third` keeps sleeping.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "after_first", value: "released", state: "found" },
                { name: "after_second", value: "still held", state: "muted" },
                { name: "second()", value: "can acquire", state: "new" },
              ],
            },
          ],
        },
        {
          title: "second() acquires after_first",
          body:
            "`second`'s `acquire()` now succeeds and immediately re-locks `after_first` - for everyone else it is held again.\n\nCompute `after_first.locked()` after the call: True, but `second` is the thread that just acquired it, so it proceeds.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "after_first", value: "held by second", state: "active" },
                { name: "after_second", value: "held", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "threads",
              entries: [
                { key: "second()", value: "acquired after_first", state: "active" },
                { key: "third()", value: "blocked in after_second.acquire()", state: "muted" },
                { key: "first()", value: "finished", state: "found" },
              ],
            },
          ],
        },
        {
          title: "second() prints 'second'",
          body: "Output grows to `[\"first\", \"second\"]`.",
          pseudoLine: 4,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "printed",
              values: ["first", "second"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "second() releases after_second",
          body:
            "`after_second.release()` opens the second lock, so the waiting `third` can acquire it.\n\n`after_first` stays held by `second` - nobody needs it again.",
          pseudoLine: 4,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "after_first", value: "held by second", state: "muted" },
                { name: "after_second", value: "released", state: "found" },
                { name: "third()", value: "can acquire", state: "new" },
              ],
            },
          ],
        },
        {
          title: "third() acquires after_second",
          body:
            "`third`'s `acquire()` succeeds - the lock is now held by `third`. It is the last thread in the chain, so nothing needs to be released afterwards.",
          pseudoLine: 5,
          codeLine: 20,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "after_second", value: "held by third", state: "active" },
                { name: "third()", value: "proceeds", state: "new" },
              ],
            },
          ],
        },
        {
          title: "third() prints 'third'",
          body:
            "`printThird()` completes the output: `[\"first\", \"second\", \"third\"]`.\n\nEvery handoff is a release/acquire pair, so the order is guaranteed by the locks themselves.",
          note: {
            kind: "tip",
            title: "Semaphore is the same baton",
            text: "A Semaphore(0) behaves like an unlocked handoff: first calls release(), second calls acquire(). The Lock version uses two locks because each one is released exactly once.",
          },
          pseudoLine: 5,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "printed",
              values: ["first", "second", "third"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Timeline: one baton at a time",
          body:
            "Only the thread holding the baton can print, and it hands the baton forward. The columns show blocked threads, acquisitions and prints.",
          visual: [
            {
              kind: "matrix",
              label: "timeline",
              rows: [
                ["print", "release", "", "", ""],
                ["block", "acquire", "print", "release", ""],
                ["block", "block", "block", "acquire", "print"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,1": "compare",
                "1,2": "found",
                "1,3": "found",
                "2,3": "compare",
                "2,4": "found",
                "1,0": "muted",
                "2,0": "muted",
                "2,1": "muted",
                "2,2": "muted",
              },
              caption: "rows are threads, columns are moments in time →",
            },
            { kind: "answer", label: "output", value: "firstsecondthird", sub: "locks pass the baton first → second → third" },
          ],
        },
      ],
    },
    {
      id: "condition-variable",
      name: "Condition variable",
      tagline: "One lock, two flags, and notify_all - the reference solution.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "init: cv = Condition(); has_first = has_second = False",
        "first():  with cv: print 'first'; has_first = True; notify_all()",
        "second(): with cv: while not has_first: cv.wait()",
        "          print 'second'; has_second = True; notify_all()",
        "third():  with cv: while not has_second: cv.wait()",
        "          print 'third'",
      ],
      code: `import threading

class Foo:
    def __init__(self):
        self.cv = threading.Condition()
        self.has_first = False
        self.has_second = False

    def first(self, printFirst):
        with self.cv:
            printFirst()
            self.has_first = True
            self.cv.notify_all()

    def second(self, printSecond):
        with self.cv:
            while not self.has_first:
                self.cv.wait()
            printSecond()
            self.has_second = True
            self.cv.notify_all()

    def third(self, printThird):
        with self.cv:
            while not self.has_second:
                self.cv.wait()
            printThird()`,
      steps: [
        {
          title: "One lock, two flags",
          body:
            "`Condition` bundles a lock with `wait()` and `notify_all()`. `wait()` atomically releases the lock and sleeps; when notified, the thread re-acquires the lock and continues after the wait.\n\nBoth flags start False. All method bodies run inside `with cv`, so only one thread inspects the flags at a time.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "cv", value: "free", state: "active" },
                { name: "has_first", value: "False" },
                { name: "has_second", value: "False" },
              ],
            },
            { kind: "array", label: "printed", values: [], caption: "nothing printed yet" },
          ],
        },
        {
          title: "third checks has_second → waits",
          body:
            "`third` acquires the lock and evaluates `while not has_second`: `not False = True`, so it calls `cv.wait()`.\n\n`wait()` releases the lock while sleeping - otherwise `second` and `first` could never enter.",
          pseudoLine: 5,
          codeLine: 26,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has_second", value: "False" },
                { name: "not has_second", value: "True", state: "active" },
                { name: "third()", value: "cv.wait() → sleeps, lock released", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "second checks has_first → waits",
          body:
            "`second` takes the free lock and evaluates `while not has_first`: True again, so it waits too.\n\nTwo sleeping threads, one free lock.",
          pseudoLine: 3,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has_first", value: "False" },
                { name: "not has_first", value: "True", state: "active" },
                { name: "second()", value: "cv.wait() → sleeps", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "first prints 'first' holding the lock",
          body:
            "`first` enters `with cv`, gets the lock and prints immediately - no flag can stop it. Output: `[\"first\"]`.",
          pseudoLine: 2,
          codeLine: 11,
          visual: [
            { kind: "array", label: "printed", values: ["first"], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "cv", value: "held by first", state: "active" },
                { name: "has_first", value: "False" },
              ],
            },
          ],
        },
        {
          title: "first sets has_first and notifies",
          body:
            "`has_first = True`, then `notify_all()` wakes every sleeper. They do **not** print immediately: each must re-acquire the lock and re-check its `while` condition.\n\n`third` wakes, sees `has_second` still False, and goes back to sleep - that is the `while` doing its job.",
          pseudoLine: 2,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why while, not if",
            text: "notify_all can wake a thread whose condition is still false (a spurious wake-up, or a different flag changed). Re-checking in a loop is what makes the code correct.",
          },
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has_first", value: "True", state: "found" },
                { name: "has_second", value: "False" },
                { name: "notified", value: "second, third", state: "new" },
              ],
            },
          ],
        },
        {
          title: "second re-checks: has_first is True",
          body:
            "After being notified, `second` re-acquires the lock and evaluates `while not has_first`: `not True = False`, so the loop is skipped.\n\nThe condition, not the notification, is the real permission to proceed.",
          pseudoLine: 3,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has_first", value: "True" },
                { name: "not has_first", value: "False", state: "found" },
                { name: "second()", value: "leaves the loop", state: "new" },
              ],
            },
          ],
        },
        {
          title: "second prints 'second'",
          body: "Output becomes `[\"first\", \"second\"]`, still holding the lock.",
          pseudoLine: 4,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "printed",
              values: ["first", "second"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "second sets has_second and notifies",
          body:
            "`has_second = True` and `notify_all()` wakes `third`. This time its condition will hold.",
          pseudoLine: 4,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has_first", value: "True" },
                { name: "has_second", value: "True", state: "found" },
                { name: "notified", value: "third", state: "new" },
              ],
            },
          ],
        },
        {
          title: "third re-checks: has_second is True",
          body:
            "`not has_second` is now False, so `third` leaves the loop instead of waiting again.\n\nCompare with its first wake-up, when `has_second` was still False and the while loop sent it back to sleep.",
          pseudoLine: 5,
          codeLine: 25,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "has_second", value: "True" },
                { name: "not has_second", value: "False", state: "found" },
                { name: "third()", value: "leaves the loop", state: "new" },
              ],
            },
          ],
        },
        {
          title: "third prints 'third'",
          body:
            "The last print completes `[\"first\", \"second\", \"third\"]`. Every method printed while holding the lock, and every wait re-checked its flag afterwards.",
          pseudoLine: 6,
          codeLine: 27,
          visual: [
            {
              kind: "array",
              label: "printed",
              values: ["first", "second", "third"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Timeline: notify then re-check",
          body:
            "Follow the third row: it wakes twice. The first time it re-checks and sleeps again; the second time it prints. That is exactly why `wait()` belongs inside a `while`.",
          visual: [
            {
              kind: "matrix",
              label: "timeline",
              rows: [
                ["print", "notify", "", "", "", ""],
                ["wait", "wake", "print", "notify", "", ""],
                ["wait", "wake→wait", "wait", "wake", "print", ""],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,1": "compare",
                "1,2": "found",
                "1,3": "found",
                "2,1": "compare",
                "2,3": "compare",
                "2,4": "found",
                "1,0": "muted",
                "2,0": "muted",
                "2,2": "muted",
              },
              caption: "rows are threads, columns are moments in time →",
            },
            {
              kind: "answer",
              label: "output",
              value: "firstsecondthird",
              sub: "Condition + flags · always re-check in a while loop",
            },
          ],
        },
      ],
    },
  ],
};
