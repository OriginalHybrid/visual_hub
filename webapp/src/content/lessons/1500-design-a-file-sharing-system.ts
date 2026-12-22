import type { Lesson } from "../../lib/types";

export const designAFileSharingSystem: Lesson = {
  question: 1500,
  statement:
    "Design a file-sharing system for a file split into `m` chunks (IDs `1..m`). Users `join` with the chunks they already own and get the smallest free positive user ID; IDs are reused after a user `leave`s. `request(userID, chunkID)` returns the sorted IDs of every user owning that chunk - and when the list is non-empty, the requester also receives the chunk.",
  example: {
    input:
      '["FileSharing","join","join","join","request","request","leave","request","leave","join"] [[4],[[1,2]],[[2,3]],[[4]],[1,3],[2,2],[1],[2,1],[2],[[]]]',
    output: "[null, 1, 2, 3, [2], [1,2], null, [], null, 1]",
    explanation:
      "User 1 requests chunk 3, owned only by user 2, so it returns [2] - and user 1 also receives chunk 3. After users 1 and 2 leave, their IDs are free again, so the last join reuses ID 1.",
  },
  tags: ["Design", "Hash Table", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "scan-users",
      name: "Scan every user",
      tagline: "One map of user → chunks; join and request both walk it.",
      time: "join O(U) · request O(U log U)",
      space: "O(T)",
      pseudocode: [
        "user_chunks = {}            # userID -> set of chunks",
        "def join(ownedChunks):",
        "    userID = 1",
        "    while userID is taken: userID += 1",
        "    user_chunks[userID] = set(ownedChunks)",
        "    return userID",
        "def leave(userID):",
        "    delete user_chunks[userID]",
        "def request(userID, chunkID):",
        "    owners = [u in sorted order that own chunkID]",
        "    if owners: user_chunks[userID].add(chunkID)",
        "    return owners",
      ],
      code: `class FileSharing:
    def __init__(self, m):
        self.user_chunks = {}       # userID -> set of chunk IDs

    def join(self, ownedChunks):
        userID = 1
        while userID in self.user_chunks:
            userID += 1
        self.user_chunks[userID] = set(ownedChunks)
        return userID

    def leave(self, userID):
        del self.user_chunks[userID]

    def request(self, userID, chunkID):
        owners = [u for u in sorted(self.user_chunks)
                  if chunkID in self.user_chunks[u]]
        if owners:
            self.user_chunks[userID].add(chunkID)
        return owners`,
      steps: [
        {
          title: "Init: one map",
          body:
            "`user_chunks` maps each user to the set of chunks they own. `m` bounds the chunk IDs, but this simple design never indexes chunks - it only stores them per user.\n\nRight after `FileSharing(4)` nobody has joined: `{}`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "user_chunks", entries: [], emptyHint: "no users yet" },
            { kind: "vars", items: [{ name: "m", value: "4" }] },
          ],
        },
        {
          title: "join([1,2]) → 1",
          body:
            "`userID` starts at 1 and the map is empty, so `1` is free. Store `user_chunks[1] = {1, 2}` and return 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "user_chunks", entries: [{ key: "1", value: "{1, 2}", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "1" },
                { name: "taken?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "join([2,3]) → 2",
          body:
            "Start at 1 again: `1 in user_chunks` is true → bump to 2; `2` is free. Store `{2, 3}` under ID 2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "{1, 2}" },
                { key: "2", value: "{2, 3}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "candidate", value: "2", state: "active" }] },
          ],
        },
        {
          title: "join([4]) → 3",
          body:
            "The while loop skips 1 and 2, then 3 is free. Store `{4}` under ID 3.\n\nEach join re-walks the run of taken IDs from 1 - that is the cost we will remove later.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "{1, 2}" },
                { key: "2", value: "{2, 3}" },
                { key: "3", value: "{4}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "candidate", value: "3", state: "active" }] },
          ],
        },
        {
          title: "request(1,3): scan users",
          body:
            "No chunk index exists, so look at every user in ascending ID order and collect those whose set contains 3.\n\nUser 1 has `{1, 2}` - no; user 2 has `{2, 3}` - yes. So far `owners = [2]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "{1, 2}", state: "active" },
                { key: "2", value: "{2, 3}", state: "found" },
                { key: "3", value: "{4}" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "chunkID", value: "3" },
                { name: "owners", value: "[2]" },
              ],
            },
          ],
        },
        {
          title: "owners non-empty → user 1 gains 3",
          body:
            "Since `[2]` is not empty, the requester also receives the chunk: `user_chunks[1].add(3)` makes `{1, 2, 3}`.\n\nThe value returned to the caller is still `[2]`.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "{1, 2, 3}", state: "found" },
                { key: "2", value: "{2, 3}", state: "found" },
                { key: "3", value: "{4}" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "[2]", state: "found" }] },
          ],
        },
        {
          title: "request(2,2): owners [1, 2]",
          body:
            "Chunk 2 is owned by user 1 `{1, 2}` and user 2 `{2, 3}` → `owners = [1, 2]`. User 2 already owns 2, so adding it changes nothing.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "{1, 2, 3}", state: "found" },
                { key: "2", value: "{2, 3}", state: "found" },
                { key: "3", value: "{4}", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "owners", value: "[1, 2]" }] },
          ],
        },
        {
          title: "leave(1): delete the entry",
          body:
            "User 1 disappears from the map - nothing else holds a copy of their chunks in this design.\n\nLater requests simply will not see user 1.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "{1, 2, 3}", state: "muted" },
                { key: "2", value: "{2, 3}" },
                { key: "3", value: "{4}" },
              ],
            },
          ],
        },
        {
          title: "request(2,1): no owners → []",
          body:
            "Scanning the remaining users, nobody owns chunk 1 → `owners = []`. The `if` is skipped, so user 2 gains nothing. Return `[]`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "2", value: "{2, 3}" },
                { key: "3", value: "{4}", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "chunkID", value: "1" },
                { name: "owners", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "leave(2)",
          body: "User 2 leaves as well; only user 3 remains in the map.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "2", value: "{2, 3}", state: "muted" },
                { key: "3", value: "{4}" },
              ],
            },
          ],
        },
        {
          title: "join([]) → 1 again",
          body:
            "The scan starts at 1: it is free again (user 1 left), so the reused ID is 1.\n\nThat reuse is exactly why `join` must scan instead of using a plain counter.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "∅", state: "new" },
                { key: "3", value: "{4}" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "All operations, in order",
          body:
            "The answers are `1, 2, 3, [2], [1,2]`, `null` for each leave, `[]` for the failed request and finally `1`.\n\nCost: every join scans users and every request scans users - O(U) each.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null, 1, 2, 3, [2], [1,2], null, [], null, 1]",
              sub: "one entry per operation",
            },
          ],
        },
      ],
    },
    {
      id: "two-maps-linear-id",
      name: "Two maps, linear ID scan",
      tagline: "Index chunks → owners too, so request stops scanning users. join still scans.",
      time: "join O(U) · request O(o log o)",
      space: "O(T)",
      pseudocode: [
        "user_chunks = {}          # userID -> chunks",
        "chunk_users = {}          # chunkID -> set of userIDs",
        "def join(ownedChunks):",
        "    userID = smallest positive int not in user_chunks",
        "    user_chunks[userID] = set(ownedChunks)",
        "    for c in ownedChunks:",
        "        chunk_users[c].add(userID)",
        "    return userID",
        "def leave(userID):",
        "    for c in user_chunks[userID]:",
        "        chunk_users[c].remove(userID)",
        "    delete user_chunks[userID]",
        "def request(userID, chunkID):",
        "    owners = sorted(chunk_users[chunkID])",
        "    if owners:",
        "        chunk_users[chunkID].add(userID)",
        "        user_chunks[userID].add(chunkID)",
        "    return owners",
      ],
      code: `class FileSharing:
    def __init__(self, m):
        self.user_chunks = {}       # userID -> set of chunk IDs
        self.chunk_users = {}       # chunkID -> set of user IDs

    def join(self, ownedChunks):
        userID = 1
        while userID in self.user_chunks:
            userID += 1
        self.user_chunks[userID] = set(ownedChunks)
        for c in ownedChunks:
            self.chunk_users.setdefault(c, set()).add(userID)
        return userID

    def leave(self, userID):
        for c in self.user_chunks.pop(userID):
            self.chunk_users[c].discard(userID)

    def request(self, userID, chunkID):
        owners = sorted(self.chunk_users.get(chunkID, ()))
        if owners:
            self.chunk_users.setdefault(chunkID, set()).add(userID)
            self.user_chunks[userID].add(chunkID)
        return owners`,
      steps: [
        {
          title: "Init: two indexes",
          body:
            "`user_chunks` answers \"what does this user own?\"; `chunk_users` answers \"who owns this chunk?\". The second map is what makes `request` fast.\n\nBoth start empty.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "user_chunks", entries: [], emptyHint: "no users yet" },
            { kind: "hash", label: "chunk_users", entries: [], emptyHint: "no chunks indexed" },
          ],
        },
        {
          title: "join([1,2]) → 1",
          body:
            "ID 1 is free. Store `user_chunks[1] = {1, 2}`, then walk the owned chunks and index the reverse direction: `chunk_users[1] = {1}` and `chunk_users[2] = {1}`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "user_chunks", entries: [{ key: "1", value: "{1, 2}", state: "new" }] },
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "1", value: "{1}", state: "new" },
                { key: "2", value: "{1}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "join([2,3]) → 2",
          body:
            "1 is taken, so the scan gives ID 2. `user_chunks[2] = {2, 3}` and both chunks gain 2 as an owner: chunk 2 → `{1, 2}`, chunk 3 → `{2}`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "{1, 2}" },
                { key: "2", value: "{2, 3}", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "1", value: "{1}" },
                { key: "2", value: "{1, 2}", state: "new" },
                { key: "3", value: "{2}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "join([4]) → 3",
          body:
            "IDs 1 and 2 are taken → 3. `user_chunks[3] = {4}` and `chunk_users[4] = {3}`.\n\nBoth maps now describe the same ownership from opposite sides.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "{1, 2}" },
                { key: "2", value: "{2, 3}" },
                { key: "3", value: "{4}", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "1", value: "{1}" },
                { key: "2", value: "{1, 2}" },
                { key: "3", value: "{2}" },
                { key: "4", value: "{3}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "request(1,3): one lookup",
          body:
            "Instead of scanning users, read `chunk_users[3] = {2}` directly → sorted owners `[2]`.\n\nThat is O(1) on average, plus the sort of the owner set.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "2", value: "{1, 2}" },
                { key: "3", value: "{2}", state: "found" },
                { key: "4", value: "{3}" },
              ],
            },
            { kind: "vars", items: [{ name: "owners", value: "[2]" }] },
          ],
        },
        {
          title: "user 1 receives chunk 3",
          body:
            "Owners is non-empty, so update **both** maps: `chunk_users[3]` becomes `{1, 2}` and `user_chunks[1]` becomes `{1, 2, 3}`.\n\nReturn `[2]`.",
          pseudoLine: 16,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "2", value: "{1, 2}" },
                { key: "3", value: "{1, 2}", state: "found" },
                { key: "4", value: "{3}" },
              ],
            },
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "{1, 2, 3}", state: "found" },
                { key: "2", value: "{2, 3}" },
                { key: "3", value: "{4}" },
              ],
            },
          ],
        },
        {
          title: "request(2,2): owners [1, 2]",
          body:
            "`chunk_users[2] = {1, 2}` → sorted `[1, 2]`. User 2 already owns chunk 2, so the set add changes nothing.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "1", value: "{1}" },
                { key: "2", value: "{1, 2}", state: "found" },
                { key: "3", value: "{1, 2}" },
                { key: "4", value: "{3}" },
              ],
            },
            { kind: "vars", items: [{ name: "owners", value: "[1, 2]" }] },
          ],
        },
        {
          title: "leave(1): clean every index",
          body:
            "Pop user 1's chunk set `{1, 2, 3}` and remove 1 from each reverse entry: chunk 1 → `∅`, chunk 2 → `{2}`, chunk 3 → `{2}`. Then delete the user.\n\nBoth maps stay consistent.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "1", value: "∅", state: "muted" },
                { key: "2", value: "{2}" },
                { key: "3", value: "{2}" },
                { key: "4", value: "{3}" },
              ],
            },
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "2", value: "{2, 3}" },
                { key: "3", value: "{4}" },
              ],
            },
          ],
        },
        {
          title: "request(2,1): empty → []",
          body:
            "`chunk_users.get(1, ())` is empty → `owners = []`, nothing is added, return `[]`.",
          pseudoLine: 14,
          codeLine: 20,
          visual: [
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "1", value: "∅", state: "muted" },
                { key: "2", value: "{2}" },
                { key: "3", value: "{2}" },
                { key: "4", value: "{3}" },
              ],
            },
            { kind: "vars", items: [{ name: "owners", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "leave(2)",
          body: "User 2 leaves: chunk 2 and chunk 3 lose their last owner and become empty sets.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "2", value: "∅", state: "muted" },
                { key: "3", value: "∅", state: "muted" },
                { key: "4", value: "{3}" },
              ],
            },
            { kind: "hash", label: "user_chunks", entries: [{ key: "3", value: "{4}" }] },
          ],
        },
        {
          title: "join([]) → 1",
          body:
            "The scan from 1 finds it free → ID 1 with an empty chunk set.\n\nThe lookup side is now fast, but this scan still walks every taken ID - the heap approach fixes that.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "∅", state: "new" },
                { key: "3", value: "{4}" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "All operations, in order",
          body:
            "Same answers as before: `1, 2, 3, [2], [1,2]`, `null`, `[]`, `null`, `1`.\n\n`request` is now O(1) plus the sort; `join` is still O(U) because it scans for the smallest free ID.",
          pseudoLine: 18,
          codeLine: 24,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null, 1, 2, 3, [2], [1,2], null, [], null, 1]",
              sub: "one entry per operation",
            },
          ],
        },
      ],
    },
    {
      id: "two-maps-heap",
      name: "Two maps + free-ID heap",
      tagline: "Released IDs wait in a min-heap, so join is O(log n) and never rescans.",
      time: "join O(log n + c) · request O(o log o) · leave O(c log n)",
      space: "O(T)",
      pseudocode: [
        "free = min-heap of released IDs",
        "next_id = 1",
        "user_chunks = {}         # userID -> chunks",
        "chunk_users = {}         # chunkID -> userIDs",
        "def join(ownedChunks):",
        "    if free: userID = heappop(free)",
        "    else: userID = next_id; next_id += 1",
        "    user_chunks[userID] = set(ownedChunks)",
        "    for c in ownedChunks: chunk_users[c].add(userID)",
        "    return userID",
        "def leave(userID):",
        "    for c in user_chunks[userID]: chunk_users[c].remove(userID)",
        "    delete user_chunks[userID]",
        "    heappush(free, userID)",
        "def request(userID, chunkID):",
        "    owners = sorted(chunk_users[chunkID])",
        "    if owners:",
        "        chunk_users[chunkID].add(userID)",
        "        user_chunks[userID].add(chunkID)",
        "    return owners",
      ],
      code: `import heapq

class FileSharing:
    def __init__(self, m):
        self.free = []              # min-heap of released user IDs
        self.next_id = 1
        self.user_chunks = {}       # userID -> set of chunk IDs
        self.chunk_users = {}       # chunkID -> set of user IDs

    def join(self, ownedChunks):
        if self.free:
            userID = heapq.heappop(self.free)
        else:
            userID = self.next_id
            self.next_id += 1
        self.user_chunks[userID] = set(ownedChunks)
        for c in ownedChunks:
            self.chunk_users.setdefault(c, set()).add(userID)
        return userID

    def leave(self, userID):
        for c in self.user_chunks.pop(userID):
            self.chunk_users[c].discard(userID)
        heapq.heappush(self.free, userID)

    def request(self, userID, chunkID):
        owners = sorted(self.chunk_users.get(chunkID, ()))
        if owners:
            self.chunk_users.setdefault(chunkID, set()).add(userID)
            self.user_chunks[userID].add(chunkID)
        return owners`,
      steps: [
        {
          title: "Init: add a free-ID heap",
          body:
            "The two maps stay. Add `free`, a min-heap of released IDs, and `next_id`, the smallest ID never handed out. A heap gives the smallest free ID in O(log n) instead of scanning from 1.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "free (min-heap)", entries: [], emptyHint: "no released IDs" },
            {
              kind: "vars",
              items: [
                { name: "next_id", value: "1" },
                { name: "user_chunks", value: "{}" },
                { name: "chunk_users", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "join([1,2]) → 1",
          body:
            "`free` is empty → take `next_id = 1` and bump it to 2. Then store the chunks in both maps as before: `chunk_users[1] = {1}`, `chunk_users[2] = {1}`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "free (min-heap)", entries: [], emptyHint: "still empty" },
            {
              kind: "vars",
              items: [
                { name: "userID", value: "1", state: "active" },
                { name: "next_id", value: "2" },
              ],
            },
            { kind: "hash", label: "user_chunks", entries: [{ key: "1", value: "{1, 2}", state: "new" }] },
            { kind: "hash", label: "chunk_users", entries: [{ key: "1", value: "{1}", state: "new" }, { key: "2", value: "{1}", state: "new" }] },
          ],
        },
        {
          title: "join([2,3]), join([4]) → 2, 3",
          body:
            "Same path twice: `next_id` is 2 then 3, so the users get IDs 2 and 3, and it ends at 4.\n\nNo scanning was needed - the counter only moves forward while IDs are fresh.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "free (min-heap)", entries: [], emptyHint: "still empty" },
            {
              kind: "vars",
              items: [
                { name: "next_id", value: "4" },
                { name: "assigned", value: "2, 3" },
              ],
            },
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "{1, 2}" },
                { key: "2", value: "{2, 3}" },
                { key: "3", value: "{4}" },
              ],
            },
          ],
        },
        {
          title: "request(1,3) → [2]",
          body:
            "`chunk_users[3] = {2}` → `[2]`; user 1 is added to chunk 3's owners. Exactly the same request logic as approach 2.",
          pseudoLine: 16,
          codeLine: 27,
          visual: [
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "1", value: "{1}" },
                { key: "2", value: "{1, 2}" },
                { key: "3", value: "{2}", state: "found" },
                { key: "4", value: "{3}" },
              ],
            },
            { kind: "vars", items: [{ name: "owners", value: "[2]" }] },
          ],
        },
        {
          title: "request(2,2) → [1, 2]",
          body: "`chunk_users[2] = {1, 2}` → `[1, 2]`. User 2 already owns chunk 2.",
          pseudoLine: 16,
          codeLine: 27,
          visual: [
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "1", value: "{1}" },
                { key: "2", value: "{1, 2}", state: "found" },
                { key: "3", value: "{1, 2}" },
                { key: "4", value: "{3}" },
              ],
            },
            { kind: "vars", items: [{ name: "owners", value: "[1, 2]" }] },
          ],
        },
        {
          title: "leave(1): release ID 1",
          body:
            "Remove user 1 from every chunk set, delete the user, then `heappush(free, 1)`.\n\nThe ID is not lost - it waits in the heap.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            { kind: "hash", label: "free (min-heap)", entries: [{ key: "1", value: "released", state: "new" }] },
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "1", value: "∅", state: "muted" },
                { key: "2", value: "{2}" },
                { key: "3", value: "{2}" },
                { key: "4", value: "{3}" },
              ],
            },
          ],
        },
        {
          title: "request(2,1) → []",
          body:
            "Chunk 1 has no owners left → `owners = []`, so nothing is added and `[]` is returned.",
          pseudoLine: 16,
          codeLine: 27,
          visual: [
            {
              kind: "hash",
              label: "chunk_users",
              entries: [
                { key: "1", value: "∅", state: "muted" },
                { key: "2", value: "{2}" },
                { key: "3", value: "{2}" },
                { key: "4", value: "{3}" },
              ],
            },
            { kind: "vars", items: [{ name: "owners", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "leave(2): free = [1, 2]",
          body: "User 2 leaves too; push 2. The heap now holds `[1, 2]` with 1 on top.",
          pseudoLine: 14,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "free (min-heap)",
              entries: [
                { key: "1", value: "released" },
                { key: "2", value: "released", state: "new" },
              ],
            },
            { kind: "hash", label: "user_chunks", entries: [{ key: "3", value: "{4}" }] },
          ],
        },
        {
          title: "join([]) → 1, the smallest free ID",
          body:
            "`free` is not empty → `heappop` returns 1 (not 2). Assign it to the new user and store an empty chunk set.\n\nThat is the difference from approach 2: reuse is O(log n), not a scan.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "free (min-heap)", entries: [{ key: "2", value: "still free" }] },
            {
              kind: "hash",
              label: "user_chunks",
              entries: [
                { key: "1", value: "∅", state: "new" },
                { key: "3", value: "{4}" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "1", state: "found" }] },
          ],
        },
        {
          title: "All operations, in order",
          body:
            "The full answer sequence is `1, 2, 3, [2], [1,2]`, `null`, `[]`, `null`, `1`.\n\nEvery operation is now fast: `join` is O(log n) for the heap plus the chunks indexed, `request` is a map lookup plus a sort, and `leave` touches only the chunks the user owned.",
          pseudoLine: 20,
          codeLine: 31,
          visual: [
            {
              kind: "answer",
              label: "output",
              value: "[null, 1, 2, 3, [2], [1,2], null, [], null, 1]",
              sub: "one entry per operation",
            },
          ],
        },
      ],
    },
  ],
};
