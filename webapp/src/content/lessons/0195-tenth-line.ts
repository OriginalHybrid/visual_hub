import type { Lesson } from "../../lib/types";

const LINES = [
  "#!/bin/bash",
  "echo start",
  "grep -c foo data.txt",
  "for f in *.txt; do",
  '    wc -l "$f"',
  "done",
  "cat notes.md",
  "sort names.txt",
  "uniq -c ids.txt",
  "echo middle",
  "awk '{print $1}' log",
  "exit 0",
];

export const tenthLine: Lesson = {
  question: 195,
  statement:
    "Given a text file `file.txt`, print only its 10th line. If the file has fewer than 10 lines, print nothing.",
  example: {
    input: "file.txt with 12 lines",
    output: "echo middle",
    explanation: "The 10th line is printed alone - no line number, no other lines, and no error when the file is too short.",
  },
  tags: ["Shell"],
  approaches: [
    {
      id: "awk-record-number",
      name: "awk record number",
      tagline: "awk numbers every line in NR - print the one where NR == 10.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "awk reads file.txt one record at a time",
        "NR counts records, starting at 1",
        "when NR == 10: print the record",
      ],
      code: `awk 'NR == 10' file.txt`,
      steps: [
        {
          title: "Every line is a record",
          body:
            "awk processes the file line by line and keeps a counter, `NR`, that starts at 1 for the first line. A pattern without an action prints the line when the pattern is true.\n\nAt the start we are on line 1 - nothing is 10 yet.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "file.txt",
              values: LINES,
              states: { 0: "active" },
              pointers: [{ name: "NR = 1", index: 0 }],
              caption: "12 lines, numbered from 1",
            },
          ],
        },
        {
          title: "NR reaches 10",
          body:
            "Reading is one-way: by the time awk is on the 10th line, the first nine are already behind it. `NR == 10` is true for exactly this record and false again for line 11.",
          pseudoLine: 2,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "file.txt",
              values: LINES,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "NR = 10", index: 9 }],
              caption: "lines 1-9 already passed",
            },
          ],
        },
        {
          title: "Only line 10 is printed",
          body:
            "Every other record fails the pattern, so awk prints nothing for them. With fewer than 10 lines the condition never fires - the output is simply empty, no error.",
          pseudoLine: 3,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "file.txt",
              values: LINES,
              states: { 9: "found" },
            },
            { kind: "answer", label: "stdout", value: "echo middle", sub: "just the 10th line" },
          ],
        },
      ],
    },
    {
      id: "sed-address",
      name: "sed address 10p",
      tagline: "Silence sed's default echo with -n, then print line 10 with the 10p address.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "sed reads file.txt line by line",
        "-n suppresses the automatic print of every line",
        "10p prints only line 10",
      ],
      code: `sed -n 10p file.txt`,
      steps: [
        {
          title: "sed echoes everything by default",
          body:
            "A plain `sed` command copies its input to the output unless told otherwise - every line would appear.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "file.txt",
              values: LINES,
              states: { 0: "active" },
              caption: "without -n, sed prints all of this",
            },
          ],
        },
        {
          title: "-n silences the default",
          body:
            "The `-n` flag turns the automatic printing off. Now sed only prints what an explicit command asks for.",
          pseudoLine: 2,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "file.txt",
              values: LINES,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted", 9: "muted", 10: "muted", 11: "muted" },
              caption: "nothing would be printed",
            },
          ],
        },
        {
          title: "10p prints line 10",
          body:
            "An address selects lines and `p` prints them: `10p` means 'print line 10'. On a shorter file the address never matches, so the output stays empty.",
          pseudoLine: 3,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "file.txt",
              values: LINES,
              states: { 9: "found" },
            },
            { kind: "answer", label: "stdout", value: "echo middle", sub: "sed -n 10p" },
          ],
        },
      ],
    },
  ],
};
