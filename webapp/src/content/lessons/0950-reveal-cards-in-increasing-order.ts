import type { Lesson } from "../../lib/types";

export const revealCardsInIncreasingOrder: Lesson = {
  question: 950,
  statement:
    "You have a deck of distinct cards, `deck`. You may order it any way you like, then you repeat this process until every card is revealed: reveal the top card, then move the next top card to the bottom. Return an ordering of the deck that reveals the cards in increasing order.",
  example: {
    input: "deck = [17, 13, 11, 2, 3, 5, 7]",
    output: "[2, 13, 3, 11, 5, 17, 7]",
    explanation: "Revealing this arrangement gives 2, 3, 5, 7, 11, 13, 17 in that order.",
  },
  tags: ["Array", "Queue", "Sorting", "Simulation"],
  approaches: [
    {
      id: "simulate-reveal",
      name: "Simulate the reveal",
      tagline: "Play the process on slot numbers to learn the reveal order, then drop the sorted cards into those slots.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "q = deque of positions 0..n-1",
        "order = []                    # slot revealed at each turn",
        "while q:",
        "    order.append(q.popleft())  # reveal the front slot",
        "    if q:",
        "        q.append(q.popleft())  # move the new front to the back",
        "result = [empty] * n",
        "for card, pos in zip(sorted(deck), order):",
        "    result[pos] = card        # smallest card -> first revealed slot",
        "return result",
      ],
      code: `def deck_revealed_increasing(deck):
    q = deque(range(len(deck)))
    order = []
    while q:
        order.append(q.popleft())
        if q:
            q.append(q.popleft())
    result = [0] * len(deck)
    for card, pos in zip(sorted(deck), order):
        result[pos] = card
    return result`,
      steps: [
        {
          title: "Number the slots 0 to 6",
          body:
            "Forget the card values for a moment. Put the 7 cards on slots numbered `0` to `6`: whatever card ends up in slot `p` is revealed at the moment the process reaches `p`.\n\nSo first we run the reveal process on the **slot numbers** alone. `q` holds the slots still in the pile, front on the left.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "q (slots, front on the left)",
              values: [0, 1, 2, 3, 4, 5, 6],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 6, tone: "mint" },
              ],
              caption: "one turn: reveal the front, then move the new front to the back",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "order", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Turn 1: reveal slot 0",
          body:
            "The front is `0`, so slot 0 is the first slot revealed and leaves the queue: `order = [0]`.\n\nThe queue is now `[1, 2, 3, 4, 5, 6]` - the taken cell stays visible here, marked as revealed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [0, 1, 2, 3, 4, 5, 6],
              states: { 0: "found" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "revealed", value: "0", state: "found" },
                { name: "order", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Turn 1: move 1 to the back",
          body:
            "Before the next reveal, the new front goes to the bottom: `1` is removed from the front and appended at the back, so `q = [2, 3, 4, 5, 6, 1]`.\n\nNothing is revealed in this half-turn - it only reshuffles the queue.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [2, 3, 4, 5, 6, 1],
              states: { 5: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 5, tone: "mint" },
              ],
              caption: "1 was moved from the front to the back",
            },
            {
              kind: "vars",
              items: [
                { name: "moved", value: "1", state: "active" },
                { name: "order", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Turn 2: reveal slot 2",
          body:
            "The front is now `2`, so it joins the reveal order: `order = [0, 2]`. The queue becomes `[3, 4, 5, 6, 1]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [2, 3, 4, 5, 6, 1],
              states: { 0: "found" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "revealed", value: "2", state: "found" },
                { name: "order", value: "[0, 2]" },
              ],
            },
          ],
        },
        {
          title: "Turn 2: move 3 to the back",
          body: "`3` goes from the front to the back: `q = [4, 5, 6, 1, 3]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [4, 5, 6, 1, 3],
              states: { 4: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "moved", value: "3", state: "active" }],
            },
          ],
        },
        {
          title: "Turn 3: reveal slot 4",
          body:
            "Front `4` is revealed: `order = [0, 2, 4]`, and the queue is `[5, 6, 1, 3]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [4, 5, 6, 1, 3],
              states: { 0: "found" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "order", value: "[0, 2, 4]" }],
            },
          ],
        },
        {
          title: "Turn 3: move 5 to the back",
          body:
            "`5` moves to the back: `q = [6, 1, 3, 5]`.\n\nThe pattern never changes: reveal one slot, rotate one slot.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [6, 1, 3, 5],
              states: { 3: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "moved", value: "5", state: "active" }],
            },
          ],
        },
        {
          title: "Queue empty - the loop ends",
          body:
            "Turns 4 to 7 repeat the same two moves: reveal 6 (move 1), reveal 3 (move 5), reveal 1 (move 5), then reveal 5 with nothing left to move.\n\nThe complete reveal order is `[0, 2, 4, 6, 3, 1, 5]`: slot 0 is revealed first, slot 5 last.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "order (slot revealed each turn)",
              values: [0, 2, 4, 6, 3, 1, 5],
              indexLabels: ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th"],
            },
            {
              kind: "vars",
              items: [{ name: "q", value: "[]", state: "muted" }],
            },
          ],
        },
        {
          title: "Sorted cards meet the reveal order",
          body:
            "Now bring the cards back. Sorted, the deck is `[2, 3, 5, 7, 11, 13, 17]` - exactly the values that must be revealed in order.\n\nSo the smallest card takes the first revealed slot, the next card the second revealed slot, and so on.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "sorted cards",
              values: [2, 3, 5, 7, 11, 13, 17],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "slot → card",
              entries: [
                { key: "0", value: "2", state: "new" },
                { key: "2", value: "3" },
                { key: "4", value: "5" },
                { key: "6", value: "7" },
                { key: "3", value: "11" },
                { key: "1", value: "13" },
                { key: "5", value: "17" },
              ],
            },
          ],
        },
        {
          title: "Fill the slots",
          body:
            "Writing each card into its slot: slot 0 gets 2, slot 1 gets 13, slot 2 gets 3, slot 3 gets 11, slot 4 gets 5, slot 5 gets 17, slot 6 gets 7.\n\nEvery slot now holds exactly one card.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "result deck",
              values: [2, 13, 3, 11, 5, 17, 7],
              caption: "result[i] is the card in slot i",
            },
          ],
        },
        {
          title: "Return [2, 13, 3, 11, 5, 17, 7]",
          body:
            "Sanity check by revealing it: 2, move 13; 3, move 11; 5, move 17; 7, move 13; 11, move 17; 13, move 17; 17 - strictly increasing, so the deck is valid.\n\nSorting dominates: `O(n log n)` time, `O(n)` space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "result deck",
              values: [2, 13, 3, 11, 5, 17, 7],
              states: { 0: "found", 2: "found", 4: "found", 6: "found" },
              caption: "revealed in order: 2, 3, 5, 7, ...",
            },
            {
              kind: "answer",
              label: "return",
              value: "[2, 13, 3, 11, 5, 17, 7]",
              sub: "reveals 2, 3, 5, 7, 11, 13, 17",
            },
          ],
        },
      ],
    },
    {
      id: "reverse-deque",
      name: "Build the deck backwards",
      tagline: "Undo the process: insert cards from biggest to smallest, rotating the back card to the front before each insert.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "d = empty deque",
        "for card in sorted(deck, biggest first):",
        "    if d is not empty:",
        "        move the back card to the front",
        "    put card at the front",
        "return d as a list",
      ],
      code: `def deck_revealed_increasing(deck):
    d = deque()
    for card in sorted(deck, reverse=True):
        if d:
            d.appendleft(d.pop())
        d.appendleft(card)
    return list(d)`,
      steps: [
        {
          title: "Sort the deck, biggest first",
          body:
            "This approach runs the process **backwards**. In the forward process the last card revealed is simply the last card left in the pile - and cards are revealed smallest first, so the last one is the biggest.\n\nStart from an empty deque and insert cards from biggest to smallest. The front of the deque is drawn on the left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "cards to insert (biggest first)",
              values: [17, 13, 11, 7, 5, 3, 2],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [{ name: "d", value: "[]" }],
            },
          ],
        },
        {
          title: "17: d is empty - no rotation",
          body:
            "Before inserting a card we undo one forward rotation: the card at the **back** moves to the **front**. For the first card there is nothing to rotate - `d` is empty, so the `if` is skipped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "card", value: "17", state: "active" },
                { name: "d", value: "[]", state: "muted" },
                { name: "d empty?", value: "yes - skip the rotation" },
              ],
            },
          ],
        },
        {
          title: "Put 17 at the front",
          body:
            "`d.appendleft(17)` → `d = [17]`. This is the card that will be revealed last.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "d (front on the left)",
              values: [17],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "d", value: "[17]" }],
            },
          ],
        },
        {
          title: "13: rotate 17 to the front",
          body:
            "`d` is not empty, so undo one forward move: pop the back card `17` and push it to the front. With a single card the deque looks unchanged - `[17]` - but the rotation really ran.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "d",
              values: [17],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 0, tone: "mint" },
              ],
              caption: "pop the back, push it at the front",
            },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "17", state: "active" },
                { name: "d", value: "[17]" },
              ],
            },
          ],
        },
        {
          title: "Put 13 at the front",
          body:
            "13 is revealed before 17, so it must sit in front of it: `d = [13, 17]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "d",
              values: [13, 17],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "d", value: "[13, 17]" }],
            },
          ],
        },
        {
          title: "11: rotate 17 to the front",
          body:
            "Pop the back card `17` and push it to the front: `d = [17, 13]`.\n\nNow the order visibly changes - the rotation is doing real work.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "d",
              values: [17, 13],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
              caption: "17 came from the back",
            },
            {
              kind: "vars",
              items: [{ name: "popped", value: "17", state: "active" }],
            },
          ],
        },
        {
          title: "Put 11 at the front",
          body: "`d = [11, 17, 13]` - 11 is the smallest inserted so far, so it leads.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "d",
              values: [11, 17, 13],
              states: { 0: "active" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "d", value: "[11, 17, 13]" }],
            },
          ],
        },
        {
          title: "The remaining cards 7, 5, 3, 2",
          body:
            "Every card does the same two moves - rotate the back to the front, then push the card in front:\n\n7 → `[7, 13, 11, 17]`, 5 → `[5, 17, 7, 13, 11]`, 3 → `[3, 11, 5, 17, 7, 13]`, 2 → `[2, 13, 3, 11, 5, 17, 7]`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "d after all 7 cards",
              values: [2, 13, 3, 11, 5, 17, 7],
              states: { 0: "active" },
              pointers: [{ name: "front", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "cards left", value: "none", state: "muted" }],
            },
          ],
        },
        {
          title: "Return the deck",
          body:
            "`list(d)` is the answer. Revealing it gives 2, 3, 5, 7, 11, 13, 17 - increasing - and each card was inserted exactly once: `O(n log n)` time from the sort, `O(n)` space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "d (final)",
              values: [2, 13, 3, 11, 5, 17, 7],
              states: { 0: "found", 3: "found", 6: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[2, 13, 3, 11, 5, 17, 7]",
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
