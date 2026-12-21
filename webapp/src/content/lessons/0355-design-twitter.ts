import type { Lesson } from "../../lib/types";

export const designTwitter: Lesson = {
  question: 355,
  statement:
    "Design a simplified version of Twitter: users post tweets, follow or unfollow each other, and read a news feed. Implement `Twitter` with `postTweet(userId, tweetId)`, `getNewsFeed(userId)` returning the 10 most recent tweet ids from the user and everyone they follow (newest first), `follow(followerId, followeeId)` and `unfollow(followerId, followeeId)`.",
  example: {
    input:
      "postTweet(1, 5); getNewsFeed(1); follow(1, 2); postTweet(2, 6); getNewsFeed(1); unfollow(1, 2); getNewsFeed(1)",
    output: "[5], [6, 5], [5]",
    explanation:
      "User 1 sees only their own tweet 5 at first. After following 2 and 2 posting 6, the feed merges both users newest-first: [6, 5]. Unfollowing 2 removes it again: [5].",
  },
  tags: ["Hash Table", "Linked List", "Design", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "global-log",
      name: "One global tweet log",
      tagline: "Keep every tweet in a single list and rescan it all on every feed request.",
      time: "O(T log T) per getNewsFeed, T = all tweets",
      space: "O(T + F)",
      pseudocode: [
        "time = 0; tweets = []; follows = {}",
        "postTweet(u, t):",
        "    time += 1; tweets.append((time, u, t))",
        "follow(a, b): if a != b: follows[a].add(b)",
        "unfollow(a, b): follows[a].discard(b)",
        "getNewsFeed(u):",
        "    people = follows[u] ∪ {u}",
        "    feed = tweets whose author is in people",
        "    sort feed by time, newest first",
        "    return the first 10 tweet ids",
      ],
      code: `class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = []            # (time, userId, tweetId)
        self.follows = {}           # userId -> set of followees

    def postTweet(self, userId, tweetId):
        self.time += 1
        self.tweets.append((self.time, userId, tweetId))

    def follow(self, followerId, followeeId):
        if followerId != followeeId:
            self.follows.setdefault(followerId, set()).add(followeeId)

    def unfollow(self, followerId, followeeId):
        self.follows.setdefault(followerId, set()).discard(followeeId)

    def getNewsFeed(self, userId):
        people = self.follows.get(userId, set()) | {userId}
        feed = [t for t in self.tweets if t[1] in people]
        feed.sort(reverse=True)
        return [tweet for _, _, tweet in feed[:10]]`,
      steps: [
        {
          title: "A clock, a log, a follow graph",
          body:
            "Three pieces of state: a global `time` counter that stamps every tweet, one `tweets` log shared by all users, and `follows`, mapping a user to the set of people they follow.\n\nThe timestamp is what makes tweets orderable - tweet ids themselves are not increasing.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "tweets", entries: [], emptyHint: "no tweets yet" },
            { kind: "hash", label: "follows", entries: [], emptyHint: "nobody follows anybody" },
            { kind: "vars", items: [{ name: "time", value: "0" }] },
          ],
        },
        {
          title: "postTweet(1, 5): stamp, then append",
          body:
            "The clock ticks first: `time = 0 + 1 = 1`. Only then is the tweet stored - as `(1, 1, 5)`, the time, the author and the tweet id.\n\nLater, sorting by the first element gives chronological order for free.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "timestamp", left: "0", op: "+", right: "1", result: "1", verdict: "match", verdictText: "time is now 1" },
            {
              kind: "array",
              label: "tweets (oldest first)",
              values: ["(1, u1, #5)"],
              states: { 0: "active" },
              caption: "(time, user, tweet)",
            },
            { kind: "vars", items: [{ name: "time", value: "1" }] },
          ],
        },
        {
          title: "getNewsFeed(1): who is in the feed?",
          body:
            "Build the audience first: the user's followees plus the user themself. `follows.get(1)` is empty, so `people = {} ∪ {1} = {1}`.\n\nThis set decides which tweets are even allowed into the feed.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "follows", entries: [], emptyHint: "1 follows nobody" },
            { kind: "vars", items: [{ name: "people", value: "{1}", state: "active" }] },
          ],
        },
        {
          title: "Scan the whole log → [5]",
          body:
            "Keep tweets whose author is in `people`: only `(1, u1, #5)` survives. Sort newest first (a single item), then take the first 10 → `[5]`.\n\nThe catch: every future feed request rescans **all** tweets ever posted, even those of strangers.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "tweets",
              values: ["(1, u1, #5)"],
              states: { 0: "found" },
              caption: "only author u1 is in {1}",
            },
            {
              kind: "array",
              label: "feed (newest first)",
              values: [5],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "returns", value: "[5]" }] },
          ],
        },
        {
          title: "follow(1, 2)",
          body:
            "`followerId = 1` differs from `followeeId = 2`, so the guard `a != b` passes and 2 is added to 1's followee set.\n\nFollowing yourself would be a no-op - your own tweets are already included.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "follows", entries: [{ key: "1", value: "{2}", state: "new" }] },
          ],
        },
        {
          title: "postTweet(2, 6): next stamp",
          body:
            "Second post: `time = 1 + 1 = 2`, then `(2, 2, 6)` is appended to the same shared log.\n\nThe log now holds two tweets from two different users.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "timestamp", left: "1", op: "+", right: "1", result: "2", verdict: "match", verdictText: "time is now 2" },
            {
              kind: "array",
              label: "tweets (oldest first)",
              values: ["(1, u1, #5)", "(2, u2, #6)"],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "time", value: "2" }] },
          ],
        },
        {
          title: "getNewsFeed(1): people = {1, 2}",
          body:
            "Now `follows.get(1) = {2}`, so `people = {2} ∪ {1} = {1, 2}`. Tweets from user 2 become eligible.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "follows", entries: [{ key: "1", value: "{2}" }] },
            { kind: "vars", items: [{ name: "people", value: "{1, 2}", state: "active" }] },
          ],
        },
        {
          title: "Both survive, newest first → [6, 5]",
          body:
            "The filter keeps both tweets since both authors are in `{1, 2}`. Before ordering, compare the timestamps: `2 > 1`, so `#6` is newer than `#5`.\n\nSorted: `(2, u2, #6)` then `(1, u1, #5)` → return `[6, 5]`.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdictText: "#6 is newer" },
            {
              kind: "array",
              label: "sorted feed",
              values: ["(2, u2, #6)", "(1, u1, #5)"],
              states: { 0: "found", 1: "visited" },
            },
            { kind: "array", label: "returns", values: [6, 5], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "unfollow(1, 2)",
          body:
            "`discard` removes 2 from 1's set - and does nothing if it is not there, so unfollowing a stranger is safe.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "follows", entries: [{ key: "1", value: "{}", state: "muted" }] },
          ],
        },
        {
          title: "getNewsFeed(1) → [5] again",
          body:
            "`people = {1}` once more, so the filter drops `#6` and the feed is `[5]`.\n\nCorrect - but notice that this last request still walked over tweet `#6` just to throw it away. The next approach stops sharing one giant log.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "tweets",
              values: ["(1, u1, #5)", "(2, u2, #6)"],
              states: { 0: "found", 1: "out" },
            },
            { kind: "answer", label: "returns", value: "[5]", sub: "O(T log T) per feed · the whole log is rescanned" },
          ],
        },
      ],
    },
    {
      id: "per-user-lists",
      name: "Per-user tweet lists",
      tagline: "Store each user's tweets separately, then merge only the lists of people in the feed.",
      time: "O(F·K log(F·K)) per getNewsFeed",
      space: "O(T + F)",
      pseudocode: [
        "time = 0; tweets = {}; follows = {}",
        "postTweet(u, t):",
        "    time += 1; tweets[u].append((time, t))",
        "follow(a, b): if a != b: follows[a].add(b)",
        "unfollow(a, b): follows[a].discard(b)",
        "getNewsFeed(u):",
        "    people = follows[u] ∪ {u}",
        "    merged = concatenate tweets of each person",
        "    sort merged by time, newest first",
        "    return the first 10 tweet ids",
      ],
      code: `class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = {}            # userId -> [(time, tweetId)]
        self.follows = {}           # userId -> set of followees

    def postTweet(self, userId, tweetId):
        self.time += 1
        self.tweets.setdefault(userId, []).append((self.time, tweetId))

    def follow(self, followerId, followeeId):
        if followerId != followeeId:
            self.follows.setdefault(followerId, set()).add(followeeId)

    def unfollow(self, followerId, followeeId):
        self.follows.setdefault(followerId, set()).discard(followeeId)

    def getNewsFeed(self, userId):
        people = self.follows.get(userId, set()) | {userId}
        merged = []
        for uid in people:
            merged += self.tweets.get(uid, [])
        merged.sort(reverse=True)
        return [tweet for _, tweet in merged[:10]]`,
      steps: [
        {
          title: "Split the log by author",
          body:
            "Instead of one global list, `tweets[userId]` holds that user's tweets, each stamped `(time, tweetId)` and appended in chronological order.\n\nA feed then only has to look at the lists of people the user actually follows - no scanning strangers.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "tweets", entries: [], emptyHint: "userId → list of tweets" },
            { kind: "hash", label: "follows", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "time", value: "0" }] },
          ],
        },
        {
          title: "postTweet(1, 5)",
          body:
            "The clock ticks: `0 + 1 = 1`. Then `(1, 5)` is appended to user 1's own list.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "timestamp", left: "0", op: "+", right: "1", result: "1", verdict: "match" },
            { kind: "hash", label: "tweets", entries: [{ key: "1", value: "[(1, 5)]", state: "new" }] },
            { kind: "vars", items: [{ name: "time", value: "1" }] },
          ],
        },
        {
          title: "getNewsFeed(1): people = {1}",
          body:
            "No followees yet, so the audience is just the user: `people = {} ∪ {1} = {1}`.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "follows", entries: [], emptyHint: "1 follows nobody" },
            { kind: "vars", items: [{ name: "people", value: "{1}", state: "active" }] },
          ],
        },
        {
          title: "Merge one list → [5]",
          body:
            "Concatenate the lists of everyone in `people`: `merged = [(1, 5)]`. Sorting newest first leaves it unchanged, so the first 10 are `[5]`.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "merged",
              values: ["(1, #5)"],
              states: { 0: "found" },
              caption: "only user 1's list was touched",
            },
            { kind: "array", label: "returns", values: [5], states: { 0: "found" } },
          ],
        },
        {
          title: "follow(1, 2)",
          body:
            "1 follows 2: `follows[1] = {2}`. From now on user 2's list joins user 1's feed.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "follows", entries: [{ key: "1", value: "{2}", state: "new" }] },
          ],
        },
        {
          title: "postTweet(2, 6)",
          body:
            "`time = 1 + 1 = 2`, and `(2, 6)` lands in user 2's list. Each list stays sorted by construction.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "timestamp", left: "1", op: "+", right: "1", result: "2", verdict: "match" },
            {
              kind: "hash",
              label: "tweets",
              entries: [
                { key: "1", value: "[(1, 5)]" },
                { key: "2", value: "[(2, 6)]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "getNewsFeed(1): people = {1, 2}",
          body:
            "`follows[1] = {2}`, so `people = {2} ∪ {1} = {1, 2}` - two lists will be merged this time.",
          pseudoLine: 7,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "follows", entries: [{ key: "1", value: "{2}" }] },
            { kind: "vars", items: [{ name: "people", value: "{1, 2}", state: "active" }] },
          ],
        },
        {
          title: "Concatenate, compare, sort → [6, 5]",
          body:
            "`merged = [(1, 5)] + [(2, 6)] = [(1, 5), (2, 6)]`. Compare the timestamps before ordering: `2 > 1`, so `#6` comes first.\n\nSorted: `[(2, 6), (1, 5)]` → return `[6, 5]`.",
          pseudoLine: 9,
          codeLine: 23,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdictText: "#6 is newer" },
            {
              kind: "array",
              label: "merged (sorted)",
              values: ["(2, #6)", "(1, #5)"],
              states: { 0: "found", 1: "visited" },
            },
            { kind: "array", label: "returns", values: [6, 5], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "unfollow(1, 2)",
          body: "`discard` drops 2 from 1's set: `follows[1] = {}`.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            { kind: "hash", label: "follows", entries: [{ key: "1", value: "{}", state: "muted" }] },
          ],
        },
        {
          title: "getNewsFeed(1) → [5] again",
          body:
            "`people = {1}` again, so only user 1's list is merged: `[(1, 5)]` → `[5]`.\n\nStill, sorting the merged list costs O(k log k) where k can be every tweet of every followee - the next approach avoids sorting at all.",
          pseudoLine: 10,
          codeLine: 24,
          visual: [
            { kind: "hash", label: "tweets touched", entries: [{ key: "1", value: "[(1, 5)]", state: "found" }] },
            { kind: "answer", label: "returns", value: "[5]", sub: "only followed users' lists are merged" },
          ],
        },
      ],
    },
    {
      id: "heap-merge",
      name: "Heap merge of followee tweets",
      tagline: "Each list is already sorted - a max-heap of their newest entries yields the 10 latest in log time.",
      time: "O(u + 10 log u) per getNewsFeed, u = followees",
      space: "O(T + F)",
      pseudocode: [
        "time = 0; tweets = {}; follows = {}",
        "postTweet(u, t):",
        "    time += 1; tweets[u].append((time, t))",
        "follow(a, b): if a != b: follows[a].add(b)",
        "unfollow(a, b): follows[a].discard(b)",
        "getNewsFeed(u):",
        "    people = follows[u] ∪ {u}",
        "    heap = newest tweet of each person, keyed by -time",
        "    while heap and feed has < 10 items:",
        "        pop newest (-time, tweet, uid, idx)",
        "        push that user's next older tweet, if any",
      ],
      code: `import heapq

class Twitter:
    def __init__(self):
        self.time = 0
        self.tweets = {}            # userId -> [(time, tweetId)]
        self.follows = {}           # userId -> set of followees

    def postTweet(self, userId, tweetId):
        self.time += 1
        self.tweets.setdefault(userId, []).append((self.time, tweetId))

    def follow(self, followerId, followeeId):
        if followerId != followeeId:
            self.follows.setdefault(followerId, set()).add(followeeId)

    def unfollow(self, followerId, followeeId):
        self.follows.setdefault(followerId, set()).discard(followeeId)

    def getNewsFeed(self, userId):
        people = self.follows.get(userId, set()) | {userId}
        heap = []
        for uid in people:
            msgs = self.tweets.get(uid, [])
            if msgs:
                t, tweet = msgs[-1]
                heap.append((-t, tweet, uid, len(msgs) - 1))
        heapq.heapify(heap)
        feed = []
        while heap and len(feed) < 10:
            neg_t, tweet, uid, idx = heapq.heappop(heap)
            feed.append(tweet)
            if idx > 0:
                t, nxt = self.tweets[uid][idx - 1]
                heapq.heappush(heap, (-t, nxt, uid, idx - 1))
        return feed`,
      steps: [
        {
          title: "Merge sorted lists with a heap",
          body:
            "Every user's tweet list is already sorted by time. The newest unread tweet of each person goes into a max-heap (Python only has a min-heap, so we store `-time`).\n\nPopping gives the globally newest tweet; then that user's next older tweet is pushed. Only 10 pops are ever needed.",
          pseudoLine: 6,
          codeLine: 22,
          visual: [
            { kind: "vars", items: [{ name: "heap key", value: "-time  (min-heap of negatives)" }, { name: "feed limit", value: "10" }] },
          ],
        },
        {
          title: "postTweet(1, 5): stamp first",
          body:
            "`time = 0 + 1 = 1`, then `(1, 5)` is appended to user 1's list. The timestamp is the heap key later, so it must exist before any push.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "timestamp", left: "0", op: "+", right: "1", result: "1", verdict: "match" },
            { kind: "hash", label: "tweets", entries: [{ key: "1", value: "[(1, 5)]", state: "new" }] },
            { kind: "vars", items: [{ name: "time", value: "1" }] },
          ],
        },
        {
          title: "getNewsFeed(1): push the newest of each list",
          body:
            "`people = {1}`. User 1's newest tweet is `(t = 1, #5)` at index 0, so the heap entry is `(-1, 5, u1, 0)` - the time is negated before the push.\n\nHeap: one item.",
          pseudoLine: 8,
          codeLine: 27,
          visual: [
            { kind: "hash", label: "follows", entries: [], emptyHint: "1 follows nobody" },
            {
              kind: "array",
              label: "heap (index 0 = top)",
              values: ["(-1, #5, u1, i0)"],
              states: { 0: "active" },
              caption: "(-time, tweet, user, index in list)",
            },
          ],
        },
        {
          title: "Pop → #5, feed [5]",
          body:
            "The top entry is `(-1, #5, u1, 0)`: time 1 is the newest available. Append 5 to the feed.\n\nIndex 0 means there is no older tweet from user 1, so nothing is pushed back - the heap is empty and the loop ends.",
          pseudoLine: 10,
          codeLine: 31,
          visual: [
            { kind: "array", label: "heap", values: [], caption: "empty after the pop" },
            { kind: "array", label: "feed", values: [5], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "returns", value: "[5]" }] },
          ],
        },
        {
          title: "follow(1, 2)",
          body:
            "The guard `1 != 2` passes, so 2 joins 1's followee set: `follows[1] = {2}`.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "follows", entries: [{ key: "1", value: "{2}", state: "new" }] },
          ],
        },
        {
          title: "postTweet(2, 6)",
          body:
            "`time = 1 + 1 = 2`, and `(2, 6)` is appended to user 2's list. Its timestamp will outrank tweet 5 in the heap.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "timestamp", left: "1", op: "+", right: "1", result: "2", verdict: "match" },
            {
              kind: "hash",
              label: "tweets",
              entries: [
                { key: "1", value: "[(1, 5)]" },
                { key: "2", value: "[(2, 6)]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Two candidates: compare 2 > 1",
          body:
            "`people = {1, 2}`. The newest of user 1 is `(1, #5)`, the newest of user 2 is `(2, #6)`. Compare the timestamps **before** pushing: `2 > 1`, so `#6` must be the heap top.\n\nEntries: `(-2, #6, u2, i0)` and `(-1, #5, u1, i0)`; the smaller key `-2` wins.",
          pseudoLine: 8,
          codeLine: 27,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdictText: "#6 is newer → key -2" },
            {
              kind: "array",
              label: "heap (index 0 = top)",
              values: ["(-2, #6, u2, i0)", "(-1, #5, u1, i0)"],
              states: { 0: "active", 1: "muted" },
              caption: "heapify orders by the smallest key = newest time",
            },
          ],
        },
        {
          title: "Pop #6 → nothing older from user 2",
          body:
            "Top is `(-2, #6, u2, 0)`: append 6. Its index is 0 and user 2 has a single tweet, so no older tweet is pushed.\n\nThe heap still holds `(-1, #5, u1, i0)`.",
          pseudoLine: 11,
          codeLine: 33,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["(-1, #5, u1, i0)"],
              states: { 0: "active" },
            },
            { kind: "array", label: "feed", values: [6], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "pushed back", value: "none (idx = 0)" }] },
          ],
        },
        {
          title: "Pop #5 → feed [6, 5]",
          body:
            "Pop `(-1, #5, u1, 0)`: append 5, and again nothing older exists. Two pops produced the merged feed - no full sort of the tweets was needed.",
          pseudoLine: 10,
          codeLine: 31,
          visual: [
            { kind: "array", label: "heap", values: [], caption: "empty" },
            { kind: "array", label: "feed (newest first)", values: [6, 5], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "returns", value: "[6, 5]" }] },
          ],
        },
        {
          title: "unfollow(1, 2)",
          body: "`discard` removes 2: `follows[1] = {}`. User 2's list will no longer be considered.",
          pseudoLine: 5,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "follows", entries: [{ key: "1", value: "{}", state: "muted" }] },
          ],
        },
        {
          title: "getNewsFeed(1) → [5]",
          body:
            "`people = {1}`: push `(-1, #5, u1, i0)`, pop it, feed `[5]`.\n\nEach getNewsFeed touches only the followees' newest tweets, then takes at most 10 heap steps: O(u + 10 log u) - the efficient design.",
          pseudoLine: 10,
          codeLine: 31,
          visual: [
            { kind: "array", label: "heap after push", values: ["(-1, #5, u1, i0)"], states: { 0: "active" } },
            { kind: "answer", label: "returns", value: "[5]", sub: "O(u + 10 log u) per feed · heap merge" },
          ],
        },
      ],
    },
  ],
};
