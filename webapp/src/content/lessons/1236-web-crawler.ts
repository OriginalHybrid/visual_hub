import type { Lesson } from "../../lib/types";

export const webCrawler: Lesson = {
  question: 1236,
  statement:
    "Given a `startUrl` and an `HtmlParser` black box whose `getUrls(url)` returns every link found on that page, crawl all URLs reachable from `startUrl` that share its hostname. Return each URL exactly once, in any order - and never call the parser on a page from another host.",
  example: {
    input:
      'html = ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"], startUrl = "http://news.ycombinator.com"',
    output: '["http://news.ycombinator.com"]',
    explanation:
      "The parser returns the page's links (here: the whole html list). google.com has a different hostname and repeated links are already visited, so only the start URL survives.",
  },
  tags: ["Graph", "Breadth-First Search", "Depth-First Search", "Hash Table"],
  approaches: [
    {
      id: "worklist-scan",
      name: "Worklist scan",
      tagline: "One growing list doubles as the queue: visit URLs in order and append same-host links.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "def hostname(url):",
        '    rest = url[len("http://"):]',
        '    cut = rest.find("/")',
        "    return rest if cut == -1 else rest[:cut]",
        "",
        "result, lookup = [startUrl], {startUrl}",
        "for from_url in result:            # appending extends the loop",
        "    name = hostname(from_url)",
        "    for to_url in parser.getUrls(from_url):",
        "        if to_url not in lookup and name == hostname(to_url):",
        "            result.append(to_url)",
        "            lookup.add(to_url)",
        "return result",
      ],
      code: `def crawl(startUrl, htmlParser):
    def hostname(url):
        rest = url[len("http://"):]
        cut = rest.find("/")
        return rest if cut == -1 else rest[:cut]

    result, lookup = [startUrl], {startUrl}
    for from_url in result:
        name = hostname(from_url)
        for to_url in htmlParser.getUrls(from_url):
            if to_url not in lookup and name == hostname(to_url):
                result.append(to_url)
                lookup.add(to_url)
    return result`,
      steps: [
        {
          title: "Seed the worklist",
          body:
            "`result` is the answer **and** the queue: it starts as `[startUrl]`, and the `for` loop visits anything appended to it later. `lookup` is the visited set, so a URL can never be queued twice.\n\nOnly the start page is known so far, so both containers hold exactly one URL.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "result (queue)",
              nodes: ["http://news.ycombinator.com"],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [{ key: "http://news.ycombinator.com", value: "✓", state: "new" }],
            },
          ],
        },
        {
          title: "Visit the front page · compute its host",
          body:
            "The loop hands us `from_url = http://news.ycombinator.com`. Before any comparison, `hostname` strips the scheme and keeps everything up to the next `/`: there is none, so the host is `news.ycombinator.com`.\n\nThat string is the gate every discovered link has to pass.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "result (queue)",
              nodes: ["http://news.ycombinator.com"],
              states: { 0: "visited" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "vars",
              label: "hostname(from_url)",
              items: [
                { name: "rest", value: "news.ycombinator.com" },
                { name: "cut", value: "-1 (no /)" },
                { name: "name", value: "news.ycombinator.com", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Ask the parser for links",
          body:
            "The black box returns the links found on the page - here the whole `html` list, duplicates included: three URLs. Nothing is filtered yet; the next steps examine them one at a time.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "getUrls(startUrl)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
            },
            {
              kind: "list",
              label: "result (queue)",
              nodes: ["http://news.ycombinator.com"],
              states: { 0: "visited" },
              pointers: [{ name: "front", index: 0 }],
            },
          ],
        },
        {
          title: "Link 1: already in lookup",
          body:
            "`to_url = http://news.ycombinator.com`. The condition starts with `to_url not in lookup` - and it is in `lookup`, so that half is already False and Python short-circuits: the hostname check is never evaluated.\n\nNothing is appended.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "getUrls(startUrl)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
              states: { 0: "compare" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [{ key: "http://news.ycombinator.com", value: "✓", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "to_url", value: "http://news.ycombinator.com" },
                { name: "in lookup?", value: "yes → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Link 2: compute its host",
          body:
            "`to_url = http://google.com` is not in `lookup`, so the second half runs: `hostname` strips the scheme and cuts at the next `/` - again none - leaving `google.com`.\n\nNow two hosts are on the table: `google.com` and `news.ycombinator.com`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "getUrls(startUrl)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              label: "hostname(to_url)",
              items: [
                { name: "host(to_url)", value: "google.com", state: "new" },
                { name: "name", value: "news.ycombinator.com" },
              ],
            },
          ],
        },
        {
          title: "Different host → reject",
          body:
            "`google.com == news.ycombinator.com` is False, so the whole condition is False and nothing is appended: we never crawl outside the start host.\n\nThis is the same-domain rule doing its job - `google.com` stays greyed out.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "getUrls(startUrl)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
              states: { 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "host(to_url)", value: "google.com" },
                { name: "host(from_url)", value: "news.ycombinator.com" },
                { name: "same?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Link 3: the duplicate again",
          body:
            "The third entry is the start URL once more. `lookup` already contains it, so it is skipped exactly like link 1 - the visited set is what stops a crawl from looping forever on a page that links to itself.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "getUrls(startUrl)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
              states: { 0: "out", 1: "out", 2: "compare" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [{ key: "http://news.ycombinator.com", value: "✓", state: "found" }],
            },
          ],
        },
        {
          title: "Queue empty → return",
          body:
            "`result` has nothing left to visit, so the loop ends and we return it: exactly one same-host URL. The parser was called once - `google.com` was never crawled.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "list",
              label: "result (queue)",
              nodes: ["http://news.ycombinator.com"],
              states: { 0: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["http://news.ycombinator.com"]',
              sub: "1 host · 1 unique URL",
            },
          ],
        },
      ],
    },
    {
      id: "dfs-stack",
      name: "DFS with a stack",
      tagline: "Use an explicit LIFO stack: dive into the newest same-host link before its siblings.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "def hostname(url):",
        '    rest = url[len("http://"):]',
        '    cut = rest.find("/")',
        "    return rest if cut == -1 else rest[:cut]",
        "",
        "seen, stack = {startUrl}, [startUrl]",
        "while stack:",
        "    url = stack.pop()             # LIFO: newest first",
        "    for nxt in parser.getUrls(url):",
        "        if nxt in seen:",
        "            continue",
        "        if hostname(nxt) != hostname(url):",
        "            continue",
        "        seen.add(nxt)",
        "        stack.append(nxt)",
        "return list(seen)",
      ],
      code: `def crawl(startUrl, htmlParser):
    def hostname(url):
        rest = url[len("http://"):]
        cut = rest.find("/")
        return rest if cut == -1 else rest[:cut]

    seen, stack = {startUrl}, [startUrl]
    while stack:
        url = stack.pop()
        for nxt in htmlParser.getUrls(url):
            if nxt in seen:
                continue
            if hostname(nxt) != hostname(url):
                continue
            seen.add(nxt)
            stack.append(nxt)
    return list(seen)`,
      steps: [
        {
          title: "Push the start URL",
          body:
            "DFS keeps two containers: `seen`, the visited set, and `stack`, the worklist. Both start with the start URL.\n\nThe stack is LIFO - whatever is pushed last is explored first.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "http://news.ycombinator.com", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "http://news.ycombinator.com", value: "✓", state: "new" }],
            },
          ],
        },
        {
          title: "Pop the newest URL",
          body:
            "`stack.pop()` removes and returns the top - the newest item. Here that is the start URL, and the stack becomes empty.\n\nWe now hold `url = http://news.ycombinator.com`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [{ name: "url", value: "http://news.ycombinator.com", state: "active" }],
            },
          ],
        },
        {
          title: "Fetch its links",
          body:
            "Ask the parser for the page's links: three URLs, duplicates included. With a stack the order matters - the last link pushed would be the first popped.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "getUrls(url)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
            },
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Link 1: in seen → skip",
          body:
            "`nxt = http://news.ycombinator.com` is already in `seen` - it was seeded there. The `continue` jumps to the next link and nothing is pushed.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "getUrls(url)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
              states: { 0: "compare" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "http://news.ycombinator.com", value: "✓", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "http://news.ycombinator.com" },
                { name: "in seen?", value: "yes → continue", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Link 2: not seen → compute host",
          body:
            "`nxt = http://google.com` passes the visited check, so the host comparison runs. `hostname` strips `http://` and cuts at the next `/`: the host is `google.com`.\n\nThe page we came from has host `news.ycombinator.com`.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "getUrls(url)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "host(nxt)", value: "google.com", state: "new" },
                { name: "host(url)", value: "news.ycombinator.com" },
              ],
            },
          ],
        },
        {
          title: "Hosts differ → continue",
          body:
            "`google.com != news.ycombinator.com`, so the second `continue` fires. The URL is neither marked seen nor pushed - the stack stays empty.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "getUrls(url)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
              states: { 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "host(nxt)", value: "google.com" },
                { name: "host(url)", value: "news.ycombinator.com" },
                { name: "same?", value: "no → continue", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Link 3 repeats · stack empty → return",
          body:
            "The third link is the duplicate start URL, skipped like link 1. The stack is empty, so the `while` ends and we return `list(seen)`.\n\nOn a real site same-host links would pile onto the stack and the newest would be explored first - that is the depth-first order.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "seen (final)",
              entries: [{ key: "http://news.ycombinator.com", value: "✓", state: "found" }],
            },
            {
              kind: "answer",
              label: "return",
              value: '["http://news.ycombinator.com"]',
              sub: "O(V + E) time · O(V) space",
            },
          ],
        },
      ],
    },
    {
      id: "bfs-deque",
      name: "BFS with a deque",
      tagline: "The canonical crawler: a FIFO queue visits the site level by level, a set blocks duplicates.",
      time: "O(V + E)",
      space: "O(V)",
      pseudocode: [
        "def hostname(url):",
        '    rest = url[len("http://"):]',
        '    cut = rest.find("/")',
        "    return rest if cut == -1 else rest[:cut]",
        "",
        "seen, queue = {startUrl}, deque([startUrl])",
        "while queue:",
        "    url = queue.popleft()          # FIFO: oldest first",
        "    for nxt in parser.getUrls(url):",
        "        if nxt in seen:",
        "            continue",
        "        if hostname(nxt) != hostname(url):",
        "            continue",
        "        seen.add(nxt)",
        "        queue.append(nxt)",
        "return list(seen)",
      ],
      code: `from collections import deque

def crawl(startUrl, htmlParser):
    def hostname(url):
        rest = url[len("http://"):]
        cut = rest.find("/")
        return rest if cut == -1 else rest[:cut]

    seen, queue = {startUrl}, deque([startUrl])
    while queue:
        url = queue.popleft()
        for nxt in htmlParser.getUrls(url):
            if nxt in seen:
                continue
            if hostname(nxt) != hostname(url):
                continue
            seen.add(nxt)
            queue.append(nxt)
    return list(seen)`,
      steps: [
        {
          title: "Queue the start URL",
          body:
            "BFS swaps the stack for a FIFO queue: `seen` starts with the start URL and `queue` holds it as the only pending page.\n\nOldest in, oldest out - the crawl explores the site level by level instead of diving deep.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "list",
              label: "queue (FIFO)",
              nodes: ["http://news.ycombinator.com"],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 0 },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "http://news.ycombinator.com", value: "✓", state: "new" }],
            },
          ],
        },
        {
          title: "popleft the oldest",
          body:
            "`queue.popleft()` takes from the front - the URL that has waited longest. The queue is now empty and `url = http://news.ycombinator.com`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "list", label: "queue (FIFO) · empty", nodes: [] },
            {
              kind: "vars",
              items: [{ name: "url", value: "http://news.ycombinator.com", state: "active" }],
            },
          ],
        },
        {
          title: "Fetch its links",
          body:
            "The parser returns three URLs, duplicates included. In BFS they would join the back of the queue in this order and be visited in this order.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "getUrls(url)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
            },
            { kind: "list", label: "queue (FIFO) · still empty", nodes: [] },
          ],
        },
        {
          title: "Link 1: in seen → skip",
          body:
            "`nxt = http://news.ycombinator.com` is already in `seen`, so `continue` skips it. No duplicate ever enters the queue.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "getUrls(url)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
              states: { 0: "compare" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "http://news.ycombinator.com", value: "✓", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: "http://news.ycombinator.com" },
                { name: "in seen?", value: "yes → continue", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Link 2: not seen → compute host",
          body:
            "`nxt = http://google.com` is new, so the host comparison runs: strip `http://`, cut at the next `/`, get `google.com`.\n\nThe current page host is `news.ycombinator.com`.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "getUrls(url)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "host(nxt)", value: "google.com", state: "new" },
                { name: "host(url)", value: "news.ycombinator.com" },
              ],
            },
          ],
        },
        {
          title: "Hosts differ → continue",
          body:
            "The hosts are not equal, so `google.com` is rejected - the queue stays empty. Same rule as DFS, only the container changed.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "getUrls(url)",
              values: ["http://news.ycombinator.com", "http://google.com", "http://news.ycombinator.com"],
              states: { 1: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "host(nxt)", value: "google.com" },
                { name: "host(url)", value: "news.ycombinator.com" },
                { name: "same?", value: "no → continue", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Link 3 repeats · queue empty → return",
          body:
            "The duplicate start URL is skipped like link 1. The queue is empty, the `while` ends, and `list(seen)` is returned.\n\nSame O(V + E) work as DFS, but the visit order is breadth-first - which is what a crawler usually wants.",
          pseudoLine: 16,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "seen (final)",
              entries: [{ key: "http://news.ycombinator.com", value: "✓", state: "found" }],
            },
            {
              kind: "answer",
              label: "return",
              value: '["http://news.ycombinator.com"]',
              sub: "O(V + E) time · O(V) space",
            },
          ],
        },
      ],
    },
  ],
};
