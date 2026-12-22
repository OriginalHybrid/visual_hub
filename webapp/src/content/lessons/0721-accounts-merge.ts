import type { Lesson } from "../../lib/types";

export const accountsMerge: Lesson = {
  question: 721,
  statement:
    "Given `accounts`, where `accounts[i] = [name, email1, email2, ...]`, merge the accounts that share at least one email. Two accounts belong to the same person exactly when their email sets overlap - a shared name proves nothing. Return each merged account as `[name, ...emails]` with its emails sorted.",
  example: {
    input:
      'accounts = [["John","johnsmith@mail.com","john_newyork@mail.com"],["John","johnsmith@mail.com","john00@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]',
    output:
      '[["John","john00@mail.com","john_newyork@mail.com","johnsmith@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]',
    explanation:
      "The first two accounts share johnsmith@mail.com, so they are one person. The other two John accounts share nothing with them - same name, different people. (Group order may differ.)",
  },
  tags: ["Array", "Hash Table", "String", "Union Find", "Depth-First Search"],
  approaches: [
    {
      id: "merge-groups",
      name: "Repeatedly merge groups",
      tagline: "Keep a list of groups; fuse any two that share an email and repeat until a pass changes nothing.",
      time: "O(n³ · e) worst case",
      space: "O(n · e)",
      pseudocode: [
        "groups = [[name, set(emails)] for each account]",
        "changed = True",
        "while changed:",
        "    changed = False; merged = []",
        "    for group in groups:",
        "        for other in merged:",
        "            if other.emails & group.emails:      # any shared email?",
        "                other.emails |= group.emails",
        "                changed = True; break",
        "        else:",
        "            merged.append(group)",
        "    groups = merged",
        "return [[name] + sorted(emails) for each group]",
      ],
      code: `def accounts_merge(accounts):
    groups = [[name, set(emails)] for name, *emails in accounts]
    changed = True
    while changed:
        changed = False
        merged = []
        for group in groups:
            for other in merged:
                if other[1] & group[1]:
                    other[1] |= group[1]
                    changed = True
                    break
            else:
                merged.append(group)
        groups = merged
    return [[name] + sorted(emails) for name, emails in groups]`,
      steps: [
        {
          title: "Every account starts as a group",
          body:
            "The most literal plan: turn each account into a group `[name, {emails}]`, then keep fusing any two groups that share an email until a full pass changes nothing.\n\nWidgets shorten each address to its mailbox part - `johnsmith` stands for johnsmith@mail.com.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "G0", value: "John · {johnsmith, john_newyork}" },
                { key: "G1", value: "John · {johnsmith, john00}" },
                { key: "G2", value: "Mary · {mary}" },
                { key: "G3", value: "John · {johnnybravo}" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "True" }] },
          ],
        },
        {
          title: "G1 vs G0: any shared email?",
          body:
            "First candidate pair. Intersect the two sets: G0 = {johnsmith, john_newyork} and G1 = {johnsmith, john00}. Both contain `johnsmith`, so the intersection is not empty.\n\nNothing is merged in this step - we only compute.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "G0", value: "John · {johnsmith, john_newyork}", state: "active" },
                { key: "G1", value: "John · {johnsmith, john00}", state: "active" },
                { key: "G2", value: "Mary · {mary}", state: "muted" },
                { key: "G3", value: "John · {johnnybravo}", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "G0 ∩ G1", value: "{johnsmith}" }] },
          ],
        },
        {
          title: "Overlap → fuse G1 into G0",
          body:
            "The intersection is not empty, so the `if` fires: every email of G1 is added to G0 (`other.emails |= group.emails`) and `changed` flips to True. G1 disappears - its emails now live in G0.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "G0", value: "John · {johnsmith, john_newyork, john00}", state: "found" },
                { key: "G2", value: "Mary · {mary}" },
                { key: "G3", value: "John · {johnnybravo}" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "found" }] },
          ],
        },
        {
          title: "G2 (Mary) vs G0",
          body:
            "Next group: Mary's {mary} against G0's {johnsmith, john_newyork, john00}. No email appears in both sets, so the intersection is empty.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "G0", value: "John · {johnsmith, john_newyork, john00}", state: "active" },
                { key: "G2", value: "Mary · {mary}", state: "active" },
                { key: "G3", value: "John · {johnnybravo}", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "G0 ∩ G2", value: "∅" }] },
          ],
        },
        {
          title: "Empty → keep G2 separate",
          body:
            "No `other` matched, so the loop's `else` branch runs and G2 is appended to `merged` unchanged. Mary stays her own group.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "merged so far",
              entries: [
                { key: "G0", value: "John · {johnsmith, john_newyork, john00}" },
                { key: "G2", value: "Mary · {mary}", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "merged", value: "2 groups" }] },
          ],
        },
        {
          title: "G3 vs everything before it",
          body:
            "johnnybravo is compared with G0 and with G2 - both intersections are empty. Same name John, but not a single shared email.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "G0", value: "John · {johnsmith, john_newyork, john00}", state: "muted" },
                { key: "G2", value: "Mary · {mary}", state: "muted" },
                { key: "G3", value: "John · {johnnybravo}", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "G0 ∩ G3", value: "∅" },
                { name: "G2 ∩ G3", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "Pass 1 done: 4 groups → 3",
          body:
            "G3 is appended too, and `groups = merged` leaves three groups: {johnsmith, john_newyork, john00}, {mary}, {johnnybravo}.\n\n`changed` is True, so the while loop runs one more pass.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "G0", value: "John · {johnsmith, john_newyork, john00}" },
                { key: "G2", value: "Mary · {mary}" },
                { key: "G3", value: "John · {johnnybravo}" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "True" }] },
          ],
        },
        {
          title: "Pass 2: no merge → stop",
          body:
            "The second pass compares the three remaining groups pairwise - all disjoint - so `changed` stays False and the `while` exits.\n\nOne extra pass after the last merge is how the loop proves it is finished.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "G0", value: "John · {johnsmith, john_newyork, john00}", state: "muted" },
                { key: "G2", value: "Mary · {mary}", state: "muted" },
                { key: "G3", value: "John · {johnnybravo}", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "changed", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Sort emails, put the name first",
          body:
            "Build the output: each email set becomes a sorted list with the owner's name in front. The two John groups stay separate because merging is decided by emails, never by name.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "johnsmith", value: "John · john00, john_newyork, johnsmith", state: "found" },
                { key: "mary", value: "Mary · mary", state: "found" },
                { key: "johnnybravo", value: "John · johnnybravo", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["John", …3], ["Mary", …1], ["John", …1]]',
              sub: "one list per merged group · emails sorted",
            },
          ],
        },
      ],
    },
    {
      id: "graph-dfs",
      name: "Email graph + DFS",
      tagline: "Emails are nodes, accounts wire them together - then each connected component is one person.",
      time: "O(N log N)",
      space: "O(N)",
      pseudocode: [
        "owner, graph = {}, {}",
        "for name, emails in accounts:",
        "    for email in emails:",
        "        owner[email] = name; graph[email] = []",
        "    for email in emails[1:]:",
        "        connect emails[0] ↔ email",
        "seen, result = set(), []",
        "for start in graph:",
        "    if start in seen: continue",
        "    explore from start (stack) → component",
        "    result.append([owner[start]] + sorted(component))",
        "return result",
      ],
      code: `def accounts_merge(accounts):
    owner, graph = {}, {}
    for name, *emails in accounts:
        for email in emails:
            owner[email] = name
            graph.setdefault(email, [])
        for email in emails[1:]:
            graph[emails[0]].append(email)
            graph[email].append(emails[0])
    seen, result = set(), []
    for start in graph:
        if start in seen:
            continue
        seen.add(start)
        stack, part = [start], []
        while stack:
            node = stack.pop()
            part.append(node)
            for nxt in graph[node]:
                if nxt not in seen:
                    seen.add(nxt)
                    stack.append(nxt)
        result.append([owner[start]] + sorted(part))
    return result`,
      steps: [
        {
          title: "Account 0: johnsmith ↔ john_newyork",
          body:
            "Emails become graph nodes, and each account connects all of its emails to the first one, in both directions. Account 0 registers both emails under John and adds the edge `johnsmith - john_newyork`.\n\nEvery connected component of this graph is exactly one person.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "owner",
              entries: [
                { key: "johnsmith", value: "John", state: "new" },
                { key: "john_newyork", value: "John", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "johnsmith", value: "[john_newyork]", state: "new" },
                { key: "john_newyork", value: "[johnsmith]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Account 1: johnsmith again, john00 new",
          body:
            "`johnsmith` is already owned by John, so only `john00` is added to `owner`. Then the account wires `johnsmith - john00`: the adjacency list of johnsmith grows to [john_newyork, john00].",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "owner",
              entries: [
                { key: "johnsmith", value: "John" },
                { key: "john_newyork", value: "John" },
                { key: "john00", value: "John", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "johnsmith", value: "[john_newyork, john00]", state: "found" },
                { key: "john_newyork", value: "[johnsmith]" },
                { key: "john00", value: "[johnsmith]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Mary and johnnybravo: isolated nodes",
          body:
            "The last two accounts contain a single email each, so there is nothing to connect. They still enter the graph with an empty neighbour list - the outer loop will visit them as one-email components.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "johnsmith", value: "[john_newyork, john00]" },
                { key: "john_newyork", value: "[johnsmith]" },
                { key: "john00", value: "[johnsmith]" },
                { key: "mary", value: "[]", state: "new" },
                { key: "johnnybravo", value: "[]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Start a component at johnsmith",
          body:
            "The outer loop takes each email; the first one not yet visited opens a new component. `seen = {johnsmith}`, `stack = [johnsmith]`, `part = []`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "hash", label: "seen", entries: [{ key: "johnsmith", value: "✓", state: "new" }] },
            { kind: "stack", label: "stack", items: [{ value: "johnsmith" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "part", value: "[]" }] },
          ],
        },
        {
          title: "Pop johnsmith, read its neighbours",
          body:
            "`node = johnsmith`, so `part = [johnsmith]`. Its adjacency list is [john_newyork, john00] - two candidates, neither checked yet.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "part", value: "[johnsmith]" },
                { name: "graph[johnsmith]", value: "[john_newyork, john00]" },
              ],
            },
          ],
        },
        {
          title: "Neither neighbour is seen → push both",
          body:
            "For each candidate check `nxt not in seen`: john_newyork is new and john00 is new. Both are marked seen and pushed: `seen = {johnsmith, john_newyork, john00}`, `stack = [john_newyork, john00]` - john00 on top.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "johnsmith", value: "✓" },
                { key: "john_newyork", value: "✓", state: "new" },
                { key: "john00", value: "✓", state: "new" },
              ],
            },
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "john_newyork" }, { value: "john00" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Pop john00: its neighbour is already seen",
          body:
            "`part = [johnsmith, john00]`. The only neighbour of john00 is johnsmith, which is already in `seen` - nothing is pushed.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "johnsmith", value: "✓" },
                { key: "john_newyork", value: "✓" },
                { key: "john00", value: "✓" },
              ],
            },
            { kind: "stack", label: "stack", items: [{ value: "john_newyork" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "part", value: "[johnsmith, john00]" }] },
          ],
        },
        {
          title: "Pop john_newyork → component complete",
          body:
            "`part = [johnsmith, john00, john_newyork]` and the stack is empty, so the component is closed. Sort it and prepend its owner: `[John, john00, john_newyork, johnsmith]`.",
          pseudoLine: 11,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "part",
              values: ["johnsmith", "john00", "john_newyork"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "result",
              entries: [{ key: "John (johnsmith)", value: "john00, john_newyork, johnsmith", state: "new" }],
            },
          ],
        },
        {
          title: "Remaining components: Mary, johnnybravo",
          body:
            "`mary` has no neighbours → `[Mary, mary]`. `johnnybravo` → `[John, johnnybravo]`.\n\nEvery email is visited once; the sorts dominate the work, so the total is O(N log N) for N emails.",
          pseudoLine: 12,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "John (johnsmith)", value: "john00, john_newyork, johnsmith" },
                { key: "Mary", value: "mary", state: "found" },
                { key: "John (johnnybravo)", value: "johnnybravo", state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["John", …3], ["Mary", …1], ["John", …1]]',
              sub: "O(N log N) time · O(N) space",
            },
          ],
        },
      ],
    },
    {
      id: "union-find",
      name: "Union-Find over emails",
      tagline: "Each email starts in its own set; every account unions its emails - the final root decides the group.",
      time: "O(N log N)",
      space: "O(N)",
      pseudocode: [
        "parent, owner = {}, {}",
        "for account in accounts:",
        "    for email in account[1:]:",
        "        if email not in parent:",
        "            parent[email] = email; owner[email] = account[0]",
        "    for email in account[2:]:",
        "        ra, rb = find(account[1]), find(email)",
        "        if ra != rb: parent[rb] = ra",
        "groups = {}",
        "for email in parent:",
        "    groups[find(email)].append(email)",
        "return [[owner[root]] + sorted(emails) for each group]",
      ],
      code: `def accounts_merge(accounts):
    parent, owner = {}, {}
    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])
        return parent[x]
    def union(a, b):
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[rb] = ra
    for account in accounts:
        name, emails = account[0], account[1:]
        for email in emails:
            if email not in parent:
                parent[email] = email
                owner[email] = name
        for email in emails[1:]:
            union(emails[0], email)
    groups = {}
    for email in parent:
        groups.setdefault(find(email), []).append(email)
    return [[owner[root]] + sorted(emails) for root, emails in groups.items()]`,
      steps: [
        {
          title: "Account 0: register two emails",
          body:
            "Union-Find keeps one set per person: `parent[email]` points toward the set's root, and `owner` remembers the name. A brand-new email is its own root.\n\nAccount 0 adds `johnsmith` and `john_newyork`, both owned by John.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "johnsmith", value: "johnsmith", state: "new" },
                { key: "john_newyork", value: "john_newyork", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "owner",
              entries: [
                { key: "johnsmith", value: "John" },
                { key: "john_newyork", value: "John" },
              ],
            },
          ],
        },
        {
          title: "Union: compute both roots first",
          body:
            "`union` always starts by resolving both ends: `find(johnsmith) = johnsmith` (it points at itself) and `find(john_newyork) = john_newyork`.\n\nTwo different roots - and nothing has been merged yet.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "johnsmith", value: "johnsmith", state: "found" },
                { key: "john_newyork", value: "john_newyork", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra = find(johnsmith)", value: "johnsmith" },
                { name: "rb = find(john_newyork)", value: "john_newyork" },
              ],
            },
          ],
        },
        {
          title: "Different roots → parent[john_newyork] = johnsmith",
          body:
            "Since `ra != rb`, one root is attached under the other: `parent[rb] = ra`. john_newyork now points at johnsmith, so both emails share the root johnsmith - one set.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "johnsmith", value: "johnsmith" },
                { key: "john_newyork", value: "johnsmith", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "set", value: "{johnsmith, john_newyork}" }] },
          ],
        },
        {
          title: "Account 1: johnsmith known, john00 new",
          body:
            "`johnsmith` is already in `parent`, so it is skipped. `john00` is new: `parent[john00] = john00` and `owner[john00] = John`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "johnsmith", value: "johnsmith" },
                { key: "john_newyork", value: "johnsmith" },
                { key: "john00", value: "john00", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "owner",
              entries: [
                { key: "johnsmith", value: "John" },
                { key: "john_newyork", value: "John" },
                { key: "john00", value: "John", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Union johnsmith and john00: roots",
          body:
            "Resolve both ends before touching anything: `find(johnsmith) = johnsmith` and `find(john00) = john00`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "johnsmith", value: "johnsmith", state: "found" },
                { key: "john_newyork", value: "johnsmith" },
                { key: "john00", value: "john00", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "ra = find(johnsmith)", value: "johnsmith" },
                { name: "rb = find(john00)", value: "john00" },
              ],
            },
          ],
        },
        {
          title: "Attach john00 under johnsmith",
          body:
            "`parent[john00] = johnsmith`. All three John emails now resolve to the same root - a single set.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "johnsmith", value: "johnsmith" },
                { key: "john_newyork", value: "johnsmith" },
                { key: "john00", value: "johnsmith", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "set", value: "{johnsmith, john_newyork, john00}" }] },
          ],
        },
        {
          title: "Mary and johnnybravo are lone sets",
          body:
            "Single-email accounts register one root each: `parent[mary] = mary` (owner Mary) and `parent[johnnybravo] = johnnybravo` (owner John).",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "parent",
              entries: [
                { key: "johnsmith", value: "johnsmith" },
                { key: "john_newyork", value: "johnsmith" },
                { key: "john00", value: "johnsmith" },
                { key: "mary", value: "mary", state: "new" },
                { key: "johnnybravo", value: "johnnybravo", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Group emails by root",
          body:
            "Walk every email and call `find`: johnsmith → johnsmith, john_newyork → johnsmith (one hop), john00 → johnsmith, mary → mary, johnnybravo → johnnybravo.\n\nThree distinct roots, so three groups.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "johnsmith", value: "[johnsmith, john_newyork, john00]", state: "new" },
                { key: "mary", value: "[mary]", state: "new" },
                { key: "johnnybravo", value: "[johnnybravo]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort each group, prepend the owner",
          body:
            "For each root: sort its emails and put `owner[root]` in front. john00 < john_newyork < johnsmith alphabetically, so the first group is [John, john00, john_newyork, johnsmith].\n\nNearly linear in practice: each `find` is almost constant with path compression, and the final sorts dominate at O(N log N).",
          pseudoLine: 12,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "John (johnsmith)", value: "john00, john_newyork, johnsmith" },
                { key: "Mary", value: "mary" },
                { key: "John (johnnybravo)", value: "johnnybravo" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: '[["John", …3], ["Mary", …1], ["John", …1]]',
              sub: "O(N log N) · the sorts dominate",
            },
          ],
        },
      ],
    },
  ],
};
