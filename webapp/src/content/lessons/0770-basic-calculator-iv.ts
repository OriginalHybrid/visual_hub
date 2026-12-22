import type { Lesson } from "../../lib/types";

export const basicCalculatorIV: Lesson = {
  question: 770,
  statement:
    "Given `expression` - numbers, lowercase variable names, `+`, `-`, `*` and parentheses - and the pairs `evalvars[i]` / `evalints[i]` that fix some variables to numbers, expand the expression into a polynomial. Return its terms as strings `coefficient*var*var`, sorted by decreasing degree then lexicographically, with zero terms dropped and no `1*` in front of a plain number.",
  example: {
    input: 'expression = "e + 8 - a + 5", evalvars = ["e"], evalints = [1]',
    output: '["-1*a", "14"]',
    explanation: "e becomes 1, so the expression is 1 + 8 - a + 5 = 14 - a. The degree-1 term -1*a comes first, then the constant 14.",
  },
  tags: ["Hash Table", "Math", "String", "Stack"],
  approaches: [
    {
      id: "eval-overloading",
      name: "Eval with a Poly class",
      tagline: "Let Python parse the expression - give it polynomial objects that overload +, - and *.",
      time: "O(n + T²·d)",
      space: "O(T·d)",
      pseudocode: [
        "tokens = split expression into numbers, names, ( ) + - *",
        "names = every variable in tokens",
        "safe = {name: 'v' + index}",
        "source = expression with names renamed",
        "scope = {safe[name]: Poly(name)}",
        "poly = eval(source, scope)      # Python parses precedence and ()",
        "# Poly overloads +, -, * into polynomial arithmetic",
        "poly = evaluate(poly, evalvars) # substitute known values",
        "terms = sorted(poly, key=(-degree, monomial))",
        "return [format(t) for t in terms]",
      ],
      code: `def as_poly(x):
    return x if isinstance(x, Poly) else Poly((), x)

def combine(a, b, sign):
    out = dict(a)
    for mono, coef in b.items():
        out[mono] = out.get(mono, 0) + sign * coef
    return Poly({m: c for m, c in out.items() if c})

def evaluate(poly, values):
    out = {}
    for mono, coef in poly.items():
        key = tuple(v for v in mono if v not in values)
        for v in mono:
            if v in values:
                coef *= values[v]
        out[key] = out.get(key, 0) + coef
    return {k: c for k, c in out.items() if c}

def format_poly(poly):
    terms = sorted(poly.items(), key=lambda t: (-len(t[0]), t[0]))
    return ["*".join((str(c),) + m) for m, c in terms]

class Poly(dict):
    def __init__(self, mono=(), coef=1):
        if isinstance(mono, dict):
            dict.__init__(self, mono)
        else:
            dict.__init__(self, {mono: coef} if coef else {})

    def __add__(self, other):
        return combine(self, as_poly(other), 1)
    __radd__ = __add__

    def __sub__(self, other):
        return combine(self, as_poly(other), -1)

    def __rsub__(self, other):
        return combine(as_poly(other), self, -1)

    def __mul__(self, other):
        other = as_poly(other)
        out = {}
        for k1, v1 in self.items():
            for k2, v2 in other.items():
                k = tuple(sorted(k1 + k2))
                out[k] = out.get(k, 0) + v1 * v2
        return Poly({k: v for k, v in out.items() if v})
    __rmul__ = __mul__

def tokenize(s):
    for ch in "()+-*":
        s = s.replace(ch, " " + ch + " ")
    return s.split()

def basic_calculator_iv(expression, evalvars, evalints):
    tokens = tokenize(expression)
    names = sorted({t for t in tokens if t.isalpha()})
    safe = {name: "v" + str(i) for i, name in enumerate(names)}
    source = " ".join(safe.get(t, t) for t in tokens)
    scope = {safe[w]: Poly((w,), 1) for w in names}
    poly = as_poly(eval(source, {"__builtins__": {}}, scope))
    return format_poly(evaluate(poly, dict(zip(evalvars, evalints))))`,
      steps: [
        {
          title: "Tokenize, then rename every name",
          body:
            "Split the expression at the operators and parentheses. The variable names are `[a, e]`, and `e` is a risky name to hand to `eval` - it could collide with Python syntax or builtins.\n\nSo rename them: `a → v0`, `e → v1`. The expression becomes `v1 + 8 - v0 + 5`, and the original names are remembered in `scope`.",
          pseudoLine: 4,
          codeLine: 60,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 0: "active", 4: "visited" },
              caption: "variable tokens at indices 0 and 4",
            },
            {
              kind: "hash",
              label: "safe",
              entries: [
                { key: "a", value: "v0", state: "new" },
                { key: "e", value: "v1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "source", value: '"v1 + 8 - v0 + 5"' }] },
          ],
        },
        {
          title: "Give every name a monomial",
          body:
            "`scope` maps each renamed variable to a polynomial: a single term whose monomial is that variable with coefficient 1 - `{e: 1}` for `v1` and `{a: 1}` for `v0`.\n\nThis is all `eval` needs: the names in the expression are now ordinary objects.",
          pseudoLine: 5,
          codeLine: 61,
          visual: [
            {
              kind: "hash",
              label: "scope",
              entries: [
                { key: "v0", value: "{a: 1}", state: "new" },
                { key: "v1", value: "{e: 1}", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "e", value: "1" },
                { name: "a", value: "unknown" },
              ],
            },
          ],
        },
        {
          title: "eval adds: e + 8",
          body:
            "Python parses `v1 + 8` and calls `Poly.__add__` (line 32), which runs `combine`: monomials and their coefficients are merged. `e` survives with coefficient 1, and `8` becomes the constant term `8`.",
          pseudoLine: 6,
          codeLine: 62,
          visual: [
            {
              kind: "hash",
              label: "poly after e + 8",
              entries: [
                { key: "e", value: "1" },
                { key: "const", value: "8", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "__add__", value: "combine(self, other, +1)" },
                { name: "monomials", value: "(e,), ()" },
              ],
            },
          ],
        },
        {
          title: "eval subtracts: (e + 8) - a",
          body:
            "`-` calls `Poly.__sub__`, i.e. `combine` with `sign = -1`. The new term `a` enters with coefficient `-1`, while `e` and the constant `8` are untouched.",
          pseudoLine: 6,
          codeLine: 62,
          visual: [
            {
              kind: "hash",
              label: "poly after - a",
              entries: [
                { key: "e", value: "1" },
                { key: "const", value: "8" },
                { key: "a", value: "-1", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "__sub__", value: "combine(self, other, -1)" }],
            },
          ],
        },
        {
          title: "eval adds: + 5",
          body:
            "The last `+` merges another constant: the coefficients of the empty monomial are `8 + 5 = 13`.\n\nNothing here is special-cased by our code - Python's parser already handled precedence and parentheses; our class only had to define what `+`, `-`, `*` mean.",
          pseudoLine: 6,
          codeLine: 62,
          visual: [
            {
              kind: "calc",
              label: "constant coefficients",
              left: "8",
              op: "+",
              right: "5",
              result: "13",
            },
            {
              kind: "hash",
              label: "poly after + 5",
              entries: [
                { key: "e", value: "1" },
                { key: "const", value: "13", state: "found" },
                { key: "a", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Substitute e = 1",
          body:
            "`evaluate` walks every term: a variable listed in `evalvars` is removed from the monomial and its value multiplies the coefficient. The term `1·e` becomes `1 × 1 = 1`, which is added to the constant: `13 + 1 = 14`.",
          pseudoLine: 8,
          codeLine: 63,
          visual: [
            {
              kind: "calc",
              label: "term e",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
              verdictText: "e = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "constant", value: "13 + 1 = 14", state: "found" },
                { name: "a", value: "stays symbolic" },
              ],
            },
            {
              kind: "hash",
              label: "poly after substitution",
              entries: [
                { key: "a", value: "-1", state: "active" },
                { key: "const", value: "14", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sort by degree",
          body:
            "Order the terms by decreasing degree - the number of variables in the monomial - and break ties lexicographically. `(a,)` has degree 1, the empty monomial `()` has degree 0, so `a` comes first.",
          pseudoLine: 9,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "(a,)", value: "degree 1 · coefficient -1", state: "active" },
                { name: "()", value: "degree 0 · coefficient 14", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Format and return",
          body:
            "Each term prints as the coefficient followed by `*var` for every variable in its monomial; for the constant the monomial is empty, so only `14` is printed.\n\nThe result is `[\"-1*a\", \"14\"]`.",
          pseudoLine: 10,
          codeLine: 22,
          visual: [
            {
              kind: "hash",
              label: "terms (sorted)",
              entries: [
                { key: "a", value: "-1", state: "found" },
                { key: "const", value: "14", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '["-1*a", "14"]', sub: "degree 1 first, then the constant" },
          ],
        },
      ],
    },
    {
      id: "shunting-yard",
      name: "Two stacks (shunting-yard)",
      tagline: "One stack of polynomial operands and one of operators; a new operator first applies everything with higher precedence.",
      time: "O(n + T²·d)",
      space: "O(T·d + n)",
      pseudocode: [
        "tokens = split expression at ( ) + - *",
        "prec = {'+': 0, '-': 0, '*': 1}",
        "nums, ops = [], []",
        "for token in tokens:",
        "    if token == '(': ops.append(token)",
        "    elif token == ')':",
        "        while ops[-1] != '(': apply()",
        "        ops.pop()",
        "    elif token in prec:",
        "        while ops and prec[ops[-1]] >= prec[token]: apply()",
        "        ops.append(token)",
        "    else: nums.append(make(token))",
        "while ops: apply()",
        "# apply(): pop right, left, op; push left op right",
        "poly = evaluate(nums[-1], evalvars)",
        "sort terms by (-degree, monomial), format",
      ],
      code: `def add(a, b, sign=1):
    out = dict(a)
    for mono, coef in b.items():
        out[mono] = out.get(mono, 0) + sign * coef
    return {m: c for m, c in out.items() if c}

def mul(a, b):
    out = {}
    for k1, v1 in a.items():
        for k2, v2 in b.items():
            k = tuple(sorted(k1 + k2))
            out[k] = out.get(k, 0) + v1 * v2
    return {k: v for k, v in out.items() if v}

def make(token):
    if token.isdigit():
        return {(): int(token)}
    return {(token,): 1}

def evaluate(poly, values):
    out = {}
    for mono, coef in poly.items():
        key = tuple(v for v in mono if v not in values)
        for v in mono:
            if v in values:
                coef *= values[v]
        out[key] = out.get(key, 0) + coef
    return {k: c for k, c in out.items() if c}

def format_poly(poly):
    terms = sorted(poly.items(), key=lambda t: (-len(t[0]), t[0]))
    return ["*".join((str(c),) + m) for m, c in terms]

def tokenize(s):
    for ch in "()+-*":
        s = s.replace(ch, " " + ch + " ")
    return s.split()

def basic_calculator_iv(expression, evalvars, evalints):
    tokens = tokenize(expression)
    prec = {"+": 0, "-": 0, "*": 1}
    nums, ops = [], []

    def apply():
        right, left = nums.pop(), nums.pop()
        op = ops.pop()
        if op == "+":
            nums.append(add(left, right))
        elif op == "-":
            nums.append(add(left, right, -1))
        else:
            nums.append(mul(left, right))

    for token in tokens:
        if token == "(":
            ops.append(token)
        elif token == ")":
            while ops[-1] != "(":
                apply()
            ops.pop()
        elif token in prec:
            while ops and ops[-1] in prec and prec[ops[-1]] >= prec[token]:
                apply()
            ops.append(token)
        else:
            nums.append(make(token))
    while ops:
        apply()
    return format_poly(evaluate(nums[-1], dict(zip(evalvars, evalints))))`,
      steps: [
        {
          title: "First operand: e",
          body:
            "The parser walks tokens left to right with two stacks: `nums` holds polynomial operands, `ops` holds pending operators.\n\n`e` is not an operator, so it becomes the monomial `{e: 1}` and is pushed on `nums`.",
          pseudoLine: 12,
          codeLine: 66,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 0: "active" },
              pointers: [{ name: "token", index: 0 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "e", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "ops", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Push the + operator",
          body:
            "`+` is an operator. `ops` is empty, so there is nothing to apply first - just push it.\n\nThe stacks are now `nums = [e]`, `ops = [+]`.",
          pseudoLine: 11,
          codeLine: 64,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "token", index: 1 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "e" }], topLabel: "top" },
            { kind: "stack", label: "ops", items: [{ value: "+", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Push the operand 8",
          body:
            "The token `8` is a number, so `make` turns it into the constant polynomial `{(): 8}` and pushes it.\n\n`nums = [e, 8]` is now waiting for the next operator.",
          pseudoLine: 12,
          codeLine: 66,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "token", index: 2 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "e" }, { value: "8", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "ops", items: [{ value: "+" }], topLabel: "top" },
          ],
        },
        {
          title: "'-' arrives: apply '+' first",
          body:
            "Compare precedences before pushing: `prec('+') = 0` and `prec('-') = 0`. Since `0 >= 0`, the pending `+` must be applied first - otherwise `e + 8 - a` would be grouped wrongly.\n\nApply pops `8` and `e`, adds them into `e + 8`, and pushes the result.",
          pseudoLine: 10,
          codeLine: 63,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "token", index: 3 }],
            },
            {
              kind: "hash",
              label: "e + 8 computed",
              entries: [
                { key: "e", value: "1" },
                { key: "const", value: "8", state: "new" },
              ],
            },
            { kind: "stack", label: "nums", items: [{ value: "e + 8", state: "found" }], topLabel: "top" },
            { kind: "stack", label: "ops", items: [{ value: "-", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Push the operand a",
          body: "Next token `a` is a variable, so it is pushed as the monomial `{a: 1}`.",
          pseudoLine: 12,
          codeLine: 66,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "token", index: 4 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "e + 8" }, { value: "a", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "ops", items: [{ value: "-" }], topLabel: "top" },
          ],
        },
        {
          title: "'+' arrives: subtract first",
          body:
            "`prec('-') = 0 >= prec('+') = 0`, so apply the pending `-`: pop `a` and `e + 8`, subtract, push `e + 8 - a`.",
          pseudoLine: 10,
          codeLine: 63,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 4: "visited", 5: "active" },
              pointers: [{ name: "token", index: 5 }],
            },
            {
              kind: "hash",
              label: "e + 8 - a computed",
              entries: [
                { key: "e", value: "1" },
                { key: "const", value: "8" },
                { key: "a", value: "-1", state: "new" },
              ],
            },
            { kind: "stack", label: "nums", items: [{ value: "e + 8 - a", state: "found" }], topLabel: "top" },
            { kind: "stack", label: "ops", items: [{ value: "+", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "Push the operand 5",
          body: "The last token is the constant `5` - pushed as `{(): 5}`.",
          pseudoLine: 12,
          codeLine: 66,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 5: "visited", 6: "active" },
              pointers: [{ name: "token", index: 6 }],
            },
            { kind: "stack", label: "nums", items: [{ value: "e + 8 - a" }, { value: "5", state: "active" }], topLabel: "top" },
            { kind: "stack", label: "ops", items: [{ value: "+" }], topLabel: "top" },
          ],
        },
        {
          title: "Drain the operator stack",
          body:
            "Tokens are exhausted, so apply what is left: `+` pops `5` and `e + 8 - a`. The constant coefficients add up: `8 + 5 = 13`, giving `e + 13 - a`.",
          pseudoLine: 13,
          codeLine: 68,
          visual: [
            {
              kind: "calc",
              label: "constant coefficients",
              left: "8",
              op: "+",
              right: "5",
              result: "13",
            },
            { kind: "stack", label: "nums", items: [{ value: "e + 13 - a", state: "found" }], topLabel: "top" },
            { kind: "stack", label: "ops", items: [], topLabel: "top" },
          ],
        },
        {
          title: "Substitute e = 1",
          body:
            "`evaluate` replaces `e` by its value: the term `1·e` contributes `1` more to the constant, so the polynomial becomes `14 - a`.",
          pseudoLine: 15,
          codeLine: 69,
          visual: [
            {
              kind: "calc",
              label: "term e",
              left: "1",
              op: "×",
              right: "1",
              result: "1",
              verdictText: "e = 1",
            },
            {
              kind: "hash",
              label: "after substitution",
              entries: [
                { key: "a", value: "-1" },
                { key: "const", value: "14", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sort and format",
          body:
            "By decreasing degree and then lexicographic order, `a` (degree 1) precedes the constant, giving `[\"-1*a\", \"14\"]`.",
          pseudoLine: 16,
          codeLine: 32,
          visual: [
            { kind: "answer", label: "return", value: '["-1*a", "14"]', sub: "same result as the eval approach" },
          ],
        },
      ],
    },
    {
      id: "recursive-descent",
      name: "Recursive descent",
      tagline: "One function per grammar rule: expr handles + -, term handles *, factor handles numbers, names and brackets.",
      time: "O(n + T²·d)",
      space: "O(T·d + depth)",
      pseudocode: [
        "expr():",
        "    poly = term()",
        "    while next token is + or -:",
        "        op = next token",
        "        poly = poly ± term()",
        "    return poly",
        "term():",
        "    poly = factor()",
        "    while next token is *:",
        "        poly = poly * factor()",
        "    return poly",
        "factor():",
        "    token = next token",
        "    if token == '(': poly = expr(); skip ')'; return poly",
        "    return make(token)          # number -> constant, name -> monomial",
        "main: poly = expr()",
        "poly = evaluate(poly, evalvars)",
        "sort terms by (-degree, monomial), format",
      ],
      code: `def add(a, b, sign=1):
    out = dict(a)
    for mono, coef in b.items():
        out[mono] = out.get(mono, 0) + sign * coef
    return {m: c for m, c in out.items() if c}

def mul(a, b):
    out = {}
    for k1, v1 in a.items():
        for k2, v2 in b.items():
            k = tuple(sorted(k1 + k2))
            out[k] = out.get(k, 0) + v1 * v2
    return {k: v for k, v in out.items() if v}

def make(token):
    if token.isdigit():
        return {(): int(token)}
    return {(token,): 1}

def evaluate(poly, values):
    out = {}
    for mono, coef in poly.items():
        key = tuple(v for v in mono if v not in values)
        for v in mono:
            if v in values:
                coef *= values[v]
        out[key] = out.get(key, 0) + coef
    return {k: c for k, c in out.items() if c}

def format_poly(poly):
    terms = sorted(poly.items(), key=lambda t: (-len(t[0]), t[0]))
    return ["*".join((str(c),) + m) for m, c in terms]

def tokenize(s):
    for ch in "()+-*":
        s = s.replace(ch, " " + ch + " ")
    return s.split()

def basic_calculator_iv(expression, evalvars, evalints):
    tokens = tokenize(expression)
    pos = 0

    def peek():
        return tokens[pos] if pos < len(tokens) else None

    def expr():
        nonlocal pos
        poly = term()
        while peek() in ("+", "-"):
            op = tokens[pos]
            pos += 1
            poly = add(poly, term(), 1 if op == "+" else -1)
        return poly

    def term():
        nonlocal pos
        poly = factor()
        while peek() == "*":
            pos += 1
            poly = mul(poly, factor())
        return poly

    def factor():
        nonlocal pos
        token = tokens[pos]
        pos += 1
        if token == "(":
            poly = expr()
            pos += 1  # skip ')'
            return poly
        return make(token)

    return format_poly(evaluate(expr(), dict(zip(evalvars, evalints))))`,
      steps: [
        {
          title: "Descend to the first factor",
          body:
            "`expr` calls `term`, which calls `factor` - the call stack grows until a factor can consume a token. `e` is a name, so `factor` returns the monomial `{e: 1}`.\n\nEach frame waits for the one below it to return.",
          pseudoLine: 15,
          codeLine: 71,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "factor()", args: 'token = "e"', state: "active" },
                { name: "term()", args: "poly = factor()", state: "waiting" },
                { name: "expr()", args: "poly = term()", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 0: "active" },
              pointers: [{ name: "pos", index: 0 }],
            },
            { kind: "hash", label: "factor result", entries: [{ key: "e", value: "1", state: "new" }] },
          ],
        },
        {
          title: "expr sees + → term(8)",
          body:
            "Back in `expr`, the next token is `+`, so the loop asks `term` for the right-hand side. `factor` consumes `8` and returns the constant `{(): 8}`.",
          pseudoLine: 3,
          codeLine: 49,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "factor()", args: 'token = "8"', state: "active" },
                { name: "term()", args: "poly = factor()", state: "waiting" },
                { name: "expr()", args: 'op = "+"', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "pos", index: 2 }],
            },
            { kind: "hash", label: "term result", entries: [{ key: "const", value: "8", state: "new" }] },
          ],
        },
        {
          title: "Combine: e + 8",
          body:
            "`expr` folds the two sides with `add(poly, term(), sign)` and `sign = +1` for `+`: monomial `e` keeps coefficient 1, the constant becomes 8.",
          pseudoLine: 5,
          codeLine: 52,
          visual: [
            {
              kind: "hash",
              label: "poly",
              entries: [
                { key: "e", value: "1" },
                { key: "const", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "expr sees - → term(a)",
          body:
            "The loop repeats: `-` is next, so `term` → `factor` consumes `a` and returns `{a: 1}`. The sign for this round will be `-1`.",
          pseudoLine: 3,
          codeLine: 49,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "factor()", args: 'token = "a"', state: "active" },
                { name: "term()", args: "poly = factor()", state: "waiting" },
                { name: "expr()", args: 'op = "-"', state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "pos", index: 4 }],
            },
            { kind: "hash", label: "term result", entries: [{ key: "a", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Subtract: (e + 8) - a",
          body:
            "`add(poly, term(), -1)` merges the new term with coefficient `-1`. The polynomial is now `e + 8 - a`.",
          pseudoLine: 5,
          codeLine: 52,
          visual: [
            {
              kind: "hash",
              label: "poly",
              entries: [
                { key: "e", value: "1" },
                { key: "const", value: "8" },
                { key: "a", value: "-1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "expr sees + → term(5)",
          body: "The last operand is the constant `5`, read by `factor` as `{(): 5}`.",
          pseudoLine: 3,
          codeLine: 49,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: ["e", "+", "8", "-", "a", "+", "5"],
              states: { 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "pos", index: 6 }],
            },
            { kind: "hash", label: "term result", entries: [{ key: "const", value: "5", state: "new" }] },
          ],
        },
        {
          title: "Add: constants 8 + 5",
          body:
            "The constant coefficients add: `8 + 5 = 13`. The whole expression is now the polynomial `e + 13 - a`.",
          pseudoLine: 5,
          codeLine: 52,
          visual: [
            { kind: "calc", label: "constant coefficients", left: "8", op: "+", right: "5", result: "13" },
            {
              kind: "hash",
              label: "poly",
              entries: [
                { key: "e", value: "1" },
                { key: "const", value: "13", state: "found" },
                { key: "a", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Expression done: e = 1",
          body:
            "No tokens remain, so `expr` returns. `evaluate` substitutes `e = 1`: `1·e` contributes `1`, the constant becomes `14`, and `a` stays symbolic.",
          pseudoLine: 17,
          codeLine: 73,
          visual: [
            { kind: "calc", label: "term e", left: "1", op: "×", right: "1", result: "1", verdictText: "e = 1" },
            {
              kind: "hash",
              label: "after substitution",
              entries: [
                { key: "a", value: "-1" },
                { key: "const", value: "14", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Sort and format",
          body:
            "Terms are ordered by decreasing degree, so `a` comes before the constant, and each is printed as `coefficient*var*...`: `[\"-1*a\", \"14\"]`.\n\nRecursive descent mirrors the grammar directly - adding `*` or parentheses never needs a precedence table.",
          pseudoLine: 18,
          codeLine: 32,
          visual: [
            { kind: "answer", label: "return", value: '["-1*a", "14"]', sub: "grammar-shaped parser · easy to extend" },
          ],
        },
      ],
    },
  ],
};
