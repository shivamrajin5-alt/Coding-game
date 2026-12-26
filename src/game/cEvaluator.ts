import type { CodingChallenge, EvalResult } from '../types/quest';

interface VarEntry {
  type: 'int' | 'float' | 'double' | 'char';
  value: number;
}

function stripComments(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '');
}

function unescapeCString(raw: string): string {
  return raw
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\');
}

function countBalanced(str: string, open: string, close: string): number {
  let depth = 0;
  let inString = false;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    const prev = str[i - 1];
    if (ch === '"' && prev !== '\\') {
      inString = !inString;
      continue;
    }
    if (inString) continue;
    if (ch === open) depth += 1;
    if (ch === close) depth -= 1;
    if (depth < 0) return -1;
  }
  return depth;
}

interface ExprVal {
  value: number;
  isFloat: boolean;
}

type OpToken =
  | { kind: 'num'; value: number; isFloat: boolean }
  | { kind: 'ident'; name: string }
  | { kind: 'op'; op: string }
  | { kind: 'paren'; ch: '(' | ')' };

function tokenizeExpr(raw: string): OpToken[] | null {
  const tokens: OpToken[] = [];
  let i = 0;
  while (i < raw.length) {
    const ch = raw[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (ch === "'" && i + 2 < raw.length && raw[i + 2] === "'") {
      tokens.push({ kind: 'num', value: raw[i + 1].charCodeAt(0), isFloat: false });
      i += 3;
      continue;
    }
    const two = raw.slice(i, i + 2);
    if (['&&', '||', '==', '!=', '>=', '<='].includes(two)) {
      tokens.push({ kind: 'op', op: two });
      i += 2;
      continue;
    }
    if (ch === '(' || ch === ')') {
      tokens.push({ kind: 'paren', ch });
      i += 1;
      continue;
    }
    if ('+-*/%><!?:'.includes(ch)) {
      tokens.push({ kind: 'op', op: ch });
      i += 1;
      continue;
    }
    const numMatch = /^\d+(?:\.\d+)?/.exec(raw.slice(i));
    if (numMatch) {
      const lit = numMatch[0];
      tokens.push({ kind: 'num', value: Number.parseFloat(lit), isFloat: lit.includes('.') });
      i += lit.length;
      continue;
    }
    const idMatch = /^[a-zA-Z_]\w*/.exec(raw.slice(i));
    if (idMatch) {
      tokens.push({ kind: 'ident', name: idMatch[0] });
      i += idMatch[0].length;
      continue;
    }
    return null;
  }
  return tokens;
}

function evalSimpleExpr(rawExpr: string, vars: Record<string, VarEntry>): ExprVal | null {
  const expr = rawExpr.trim();
  if (!expr) return null;

  const tokens = tokenizeExpr(expr);
  if (!tokens || tokens.length === 0) return null;
  const tokenList = tokens;

  let pos = 0;
  const peek = () => tokenList[pos];
  const consume = () => tokenList[pos++];

  function parseTernary(): ExprVal | null {
    const cond = parseLogicalOr();
    if (!cond) return null;
    if (peek()?.kind === 'op' && (peek() as { op: string }).op === '?') {
      consume();
      const whenTrue = parseTernary();
      if (!whenTrue) return null;
      const colon = peek();
      if (!colon || colon.kind !== 'op' || colon.op !== ':') return null;
      consume();
      const whenFalse = parseTernary();
      if (!whenFalse) return null;
      return cond.value !== 0 ? whenTrue : whenFalse;
    }
    return cond;
  }

  function parseLogicalOr(): ExprVal | null {
    let left = parseLogicalAnd();
    if (!left) return null;
    while (peek()?.kind === 'op' && (peek() as { op: string }).op === '||') {
      consume();
      const right = parseLogicalAnd();
      if (!right) return null;
      left = { value: left.value !== 0 || right.value !== 0 ? 1 : 0, isFloat: false };
    }
    return left;
  }

  function parseLogicalAnd(): ExprVal | null {
    let left = parseEquality();
    if (!left) return null;
    while (peek()?.kind === 'op' && (peek() as { op: string }).op === '&&') {
      consume();
      const right = parseEquality();
      if (!right) return null;
      left = { value: left.value !== 0 && right.value !== 0 ? 1 : 0, isFloat: false };
    }
    return left;
  }

  function parseEquality(): ExprVal | null {
    let left = parseRelational();
    if (!left) return null;
    while (
      peek()?.kind === 'op' &&
      ['==', '!='].includes((peek() as { op: string }).op)
    ) {
      const op = (consume() as { op: string }).op;
      const right = parseRelational();
      if (!right) return null;
      left = {
        value: op === '==' ? (left.value === right.value ? 1 : 0) : left.value !== right.value ? 1 : 0,
        isFloat: false,
      };
    }
    return left;
  }

  function parseRelational(): ExprVal | null {
    let left = parseAdditive();
    if (!left) return null;
    while (
      peek()?.kind === 'op' &&
      ['>', '<', '>=', '<='].includes((peek() as { op: string }).op)
    ) {
      const op = (consume() as { op: string }).op;
      const right = parseAdditive();
      if (!right) return null;
      let ok = false;
      if (op === '>') ok = left.value > right.value;
      if (op === '<') ok = left.value < right.value;
      if (op === '>=') ok = left.value >= right.value;
      if (op === '<=') ok = left.value <= right.value;
      left = { value: ok ? 1 : 0, isFloat: false };
    }
    return left;
  }

  function parseAdditive(): ExprVal | null {
    let left = parseMultiplicative();
    if (!left) return null;
    while (peek()?.kind === 'op' && ['+', '-'].includes((peek() as { op: string }).op)) {
      const op = (consume() as { op: string }).op;
      const right: ExprVal | null = parseMultiplicative();
      if (!right) return null;
      const isFloat: boolean = left.isFloat || right.isFloat;
      left = {
        value: op === '+' ? left.value + right.value : left.value - right.value,
        isFloat,
      };
    }
    return left;
  }

  function parseMultiplicative(): ExprVal | null {
    let left = parseUnary();
    if (!left) return null;
    while (peek()?.kind === 'op' && ['*', '/', '%'].includes((peek() as { op: string }).op)) {
      const op = (consume() as { op: string }).op;
      const right: ExprVal | null = parseUnary();
      if (!right) return null;
      const isFloat: boolean = left.isFloat || right.isFloat;
      if (op === '*') {
        left = { value: left.value * right.value, isFloat };
      } else if (op === '/') {
        if (right.value === 0) return null;
        left = {
          value: isFloat ? left.value / right.value : Math.trunc(left.value / right.value),
          isFloat,
        };
      } else {
        if (right.value === 0) return null;
        left = { value: Math.trunc(left.value) % Math.trunc(right.value), isFloat: false };
      }
    }
    return left;
  }

  function parseUnary(): ExprVal | null {
    const t = peek();
    if (t?.kind === 'op' && t.op === '!') {
      consume();
      const inner = parseUnary();
      if (!inner) return null;
      return { value: inner.value === 0 ? 1 : 0, isFloat: false };
    }
    if (t?.kind === 'op' && t.op === '-') {
      consume();
      const inner = parseUnary();
      if (!inner) return null;
      return { value: -inner.value, isFloat: inner.isFloat };
    }
    if (t?.kind === 'op' && t.op === '+') {
      consume();
      return parseUnary();
    }
    // Cast expression: (float)x, (double)x, (int)x
    if (
      t?.kind === 'paren' &&
      t.ch === '(' &&
      tokenList[pos + 1]?.kind === 'ident' &&
      ['int', 'float', 'double'].includes((tokenList[pos + 1] as { name: string }).name) &&
      tokenList[pos + 2]?.kind === 'paren' &&
      (tokenList[pos + 2] as { ch: string }).ch === ')'
    ) {
      consume();
      const castType = (consume() as { name: string }).name;
      consume();
      const inner = parseUnary();
      if (!inner) return null;
      if (castType === 'int') return { value: Math.trunc(inner.value), isFloat: false };
      return { value: inner.value, isFloat: true };
    }
    return parsePrimary();
  }

  function parsePrimary(): ExprVal | null {
    const t = peek();
    if (!t) return null;
    if (t.kind === 'num') {
      consume();
      return { value: t.value, isFloat: t.isFloat };
    }
    if (t.kind === 'ident') {
      consume();
      if (!Object.prototype.hasOwnProperty.call(vars, t.name)) return null;
      const entry = vars[t.name];
      return {
        value: entry.value,
        isFloat: entry.type === 'float' || entry.type === 'double',
      };
    }
    if (t.kind === 'paren' && t.ch === '(') {
      consume();
      const inner = parseTernary();
      if (!inner) return null;
      const close = peek();
      if (!close || close.kind !== 'paren' || close.ch !== ')') return null;
      consume();
      return inner;
    }
    return null;
  }

  const result = parseTernary();
  if (!result || pos !== tokenList.length) return null;
  return result;
}

function splitPrintfArgs(argsRaw: string): string[] {
  const parts: string[] = [];
  let current = '';
  let inQuotes = false;
  let parenDepth = 0;

  for (let i = 0; i < argsRaw.length; i += 1) {
    const ch = argsRaw[i];
    const prev = argsRaw[i - 1];
    if (ch === '"' && prev !== '\\') {
      inQuotes = !inQuotes;
      current += ch;
      continue;
    }
    if (!inQuotes) {
      if (ch === '(') parenDepth += 1;
      if (ch === ')') parenDepth -= 1;
      if (ch === ',' && parenDepth === 0) {
        parts.push(current.trim());
        current = '';
        continue;
      }
    }
    current += ch;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function findMatchingDelim(src: string, openIdx: number, openCh: string, closeCh: string): number {
  let depth = 0;
  let inDouble = false;
  let inSingle = false;
  for (let i = openIdx; i < src.length; i += 1) {
    const ch = src[i];
    const prev = src[i - 1];
    if (ch === '"' && !inSingle && prev !== '\\') {
      inDouble = !inDouble;
      continue;
    }
    if (ch === "'" && !inDouble && prev !== '\\') {
      inSingle = !inSingle;
      continue;
    }
    if (inDouble || inSingle) continue;
    if (ch === openCh) depth += 1;
    else if (ch === closeCh) {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findStatementEnd(src: string, start: number): number {
  let inDouble = false;
  let inSingle = false;
  let parenDepth = 0;
  for (let i = start; i < src.length; i += 1) {
    const ch = src[i];
    const prev = src[i - 1];
    if (ch === '"' && !inSingle && prev !== '\\') {
      inDouble = !inDouble;
      continue;
    }
    if (ch === "'" && !inDouble && prev !== '\\') {
      inSingle = !inSingle;
      continue;
    }
    if (inDouble || inSingle) continue;
    if (ch === '(') parenDepth += 1;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === ';' && parenDepth === 0) return i;
  }
  return src.length;
}

function splitTopLevelTernary(stmt: string): { cond: string; whenTrue: string; whenFalse: string } | null {
  let inDouble = false;
  let inSingle = false;
  let parenDepth = 0;
  let qIdx = -1;
  let ternaryDepth = 0;
  let colonIdx = -1;

  for (let i = 0; i < stmt.length; i += 1) {
    const ch = stmt[i];
    const prev = stmt[i - 1];
    if (ch === '"' && !inSingle && prev !== '\\') {
      inDouble = !inDouble;
      continue;
    }
    if (ch === "'" && !inDouble && prev !== '\\') {
      inSingle = !inSingle;
      continue;
    }
    if (inDouble || inSingle) continue;
    if (ch === '(') parenDepth += 1;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (parenDepth === 0 && ch === '?') {
      if (qIdx === -1) qIdx = i;
      else ternaryDepth += 1;
    } else if (parenDepth === 0 && ch === ':' && qIdx !== -1) {
      if (ternaryDepth === 0) {
        colonIdx = i;
        break;
      }
      ternaryDepth -= 1;
    }
  }

  if (qIdx === -1 || colonIdx === -1) return null;
  const cond = stmt.slice(0, qIdx).trim();
  // Do not treat declarations/assignments like `int x = a ? b : c` as standalone ternary statements
  if (/^(?:const\s+)?(?:unsigned\s+|short\s+|long\s+)*(?:int|float|double|char)\s+/.test(cond)) {
    return null;
  }
  if (/(^|[^=!<>])=([^=]|$)/.test(cond)) {
    return null;
  }
  return {
    cond,
    whenTrue: stmt.slice(qIdx + 1, colonIdx).trim(),
    whenFalse: stmt.slice(colonIdx + 1).trim(),
  };
}

function readBranchBody(src: string, start: number): { body: string; nextIndex: number } {
  let i = start;
  while (i < src.length && /\s/.test(src[i])) i += 1;
  if (src[i] === '{') {
    const closeIdx = findMatchingDelim(src, i, '{', '}');
    if (closeIdx === -1) return { body: src.slice(i + 1), nextIndex: src.length };
    return { body: src.slice(i + 1, closeIdx), nextIndex: closeIdx + 1 };
  }
  // Support chained `else if (...) ...`
  if (/^if\s*\(/.test(src.slice(i))) {
    const openP = src.indexOf('(', i);
    const closeP = findMatchingDelim(src, openP, '(', ')');
    if (closeP !== -1) {
      const inner = readBranchBody(src, closeP + 1);
      let cursor = inner.nextIndex;
      while (cursor < src.length && /\s/.test(src[cursor])) cursor += 1;
      if (/^else\b/.test(src.slice(cursor))) {
        const elseEnd = readBranchBody(src, cursor + 4);
        return { body: src.slice(i, elseEnd.nextIndex), nextIndex: elseEnd.nextIndex };
      }
      return { body: src.slice(i, inner.nextIndex), nextIndex: inner.nextIndex };
    }
  }
  // Support single-statement nested `for (...) ...` or `while (...) ...`
  if (/^(?:for|while)\s*\(/.test(src.slice(i))) {
    const openP = src.indexOf('(', i);
    const closeP = findMatchingDelim(src, openP, '(', ')');
    if (closeP !== -1) {
      const inner = readBranchBody(src, closeP + 1);
      return { body: src.slice(i, inner.nextIndex), nextIndex: inner.nextIndex };
    }
  }
  const semi = findStatementEnd(src, i);
  return { body: src.slice(i, Math.min(semi + 1, src.length)), nextIndex: semi + 1 };
}

function splitForHeader(header: string): [string, string, string] | null {
  const parts: string[] = [];
  let cur = '';
  let inDouble = false;
  let inSingle = false;
  let parenDepth = 0;

  for (let i = 0; i < header.length; i += 1) {
    const ch = header[i];
    const prev = header[i - 1];
    if (ch === '"' && !inSingle && prev !== '\\') {
      inDouble = !inDouble;
      cur += ch;
      continue;
    }
    if (ch === "'" && !inDouble && prev !== '\\') {
      inSingle = !inSingle;
      cur += ch;
      continue;
    }
    if (!inDouble && !inSingle) {
      if (ch === '(') parenDepth += 1;
      else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
      else if (ch === ';' && parenDepth === 0) {
        parts.push(cur.trim());
        cur = '';
        continue;
      }
    }
    cur += ch;
  }
  parts.push(cur.trim());
  if (parts.length !== 3) return null;
  return [parts[0], parts[1], parts[2]];
}

interface SwitchClause {
  isDefault: boolean;
  caseExpr?: string;
  body: string;
}

function parseSwitchClauses(switchBody: string): SwitchClause[] {
  const clauses: SwitchClause[] = [];
  const labelRe = /(?:^|[\s;{}])(case\s+[^:]+:|default\s*:)/g;
  const matches: { index: number; len: number; raw: string }[] = [];
  let m: RegExpExecArray | null;
  while ((m = labelRe.exec(switchBody)) !== null) {
    const labelStart = m.index + m[0].indexOf(m[1]);
    matches.push({ index: labelStart, len: m[1].length, raw: m[1] });
  }
  for (let idx = 0; idx < matches.length; idx += 1) {
    const cur = matches[idx];
    const bodyStart = cur.index + cur.len;
    const bodyEnd = idx + 1 < matches.length ? matches[idx + 1].index : switchBody.length;
    const body = switchBody.slice(bodyStart, bodyEnd).trim();
    if (/^default\s*:/.test(cur.raw)) {
      clauses.push({ isDefault: true, body });
    } else {
      const expr = cur.raw.replace(/^case\s+/, '').replace(/:$/, '').trim();
      clauses.push({ isDefault: false, caseExpr: expr, body });
    }
  }
  return clauses;
}

function executeMainStatements(
  code: string,
  errors: string[],
  sampleInputs: (string | number)[] = []
): {
  vars: Record<string, VarEntry>;
  stdout: string;
  usedTempSwap: boolean;
  usedTypeCast: boolean;
  usedScanf: boolean;
} {
  const vars: Record<string, VarEntry> = {};
  const outputs: string[] = [];
  let usedTempSwap = false;
  let usedTypeCast = /\(\s*(float|double)\s*\)/.test(code);
  let usedScanf = false;
  let inputCursor = 0;

  const mainHeaderMatch = /\bint\s+main\s*\(\s*(?:void)?\s*\)\s*\{/.exec(code);
  let body = code;
  if (mainHeaderMatch) {
    const openBrace = mainHeaderMatch.index + mainHeaderMatch[0].length - 1;
    const closeBrace = findMatchingDelim(code, openBrace, '{', '}');
    body = closeBrace !== -1 ? code.slice(openBrace + 1, closeBrace) : code.slice(openBrace + 1);
  }

  type ExecStatus = 'next' | 'break' | 'continue' | 'return';
  const MAX_LOOP_ITERS = 5000;

  function execSimpleStatement(rawStmt: string): ExecStatus {
    const stmt = rawStmt.trim();
    if (!stmt) return 'next';
    if (stmt === 'break') return 'break';
    if (stmt === 'continue') return 'continue';
    if (stmt.startsWith('return')) return 'return';

    // Standalone ternary statement: cond ? stmtA : stmtB
    const ternary = splitTopLevelTernary(stmt);
    if (ternary) {
      const condVal = evalSimpleExpr(ternary.cond, vars);
      if (condVal) {
        return execSimpleStatement(condVal.value !== 0 ? ternary.whenTrue : ternary.whenFalse);
      }
      return 'next';
    }

    // printf(...)
    const printfMatch = /^printf\s*\(([\s\S]*)\)$/.exec(stmt);
    if (printfMatch) {
      const args = splitPrintfArgs(printfMatch[1].trim());
      if (args.length === 0) return 'next';
      const fmtMatch = /^"((?:\\.|[^"\\])*)"$/.exec(args[0]);
      if (!fmtMatch) {
        errors.push('Place your text inside double quotes "..." inside printf().');
        return 'next';
      }
      let formatted = unescapeCString(fmtMatch[1]);
      const restArgs = args.slice(1);
      let argIndex = 0;

      formatted = formatted.replace(/%(\.\d+)?(lf|zu|lld|d|f|c|u)/g, (full, prec, spec) => {
        const arg = restArgs[argIndex];
        argIndex += 1;
        if (!arg) {
          errors.push(`You used "${full}" without passing a matching variable or value.`);
          return '';
        }
        const evaluated = evalSimpleExpr(arg, vars);
        if (!evaluated) {
          if (/^[a-zA-Z_]\w*$/.test(arg) && !Object.prototype.hasOwnProperty.call(vars, arg)) {
            errors.push(`Variable "${arg}" is not declared yet.`);
          } else {
            errors.push(`Could not evaluate argument "${arg}" inside printf().`);
          }
          return '';
        }
        if (spec === 'c') {
          return String.fromCharCode(Math.trunc(evaluated.value));
        }
        if (spec === 'f' || spec === 'lf') {
          const digits = prec ? Number.parseInt(prec.slice(1), 10) : 6;
          return evaluated.value.toFixed(digits);
        }
        return String(Math.trunc(evaluated.value));
      });

      outputs.push(formatted);
      return 'next';
    }

    // scanf(...)
    const scanfMatch = /^scanf\s*\(([\s\S]*)\)$/.exec(stmt);
    if (scanfMatch) {
      usedScanf = true;
      const args = splitPrintfArgs(scanfMatch[1].trim());
      if (args.length < 2) {
        errors.push('scanf() needs a format specifier and a variable address, e.g. scanf("%d", &age);.');
        return 'next';
      }
      const fmtMatch = /^"((?:\\.|[^"\\])*)"$/.exec(args[0]);
      if (!fmtMatch) {
        errors.push('Place your format specifier inside double quotes "..." inside scanf().');
        return 'next';
      }
      const specifiers = [...fmtMatch[1].matchAll(/%(lf|lld|d|f|c|s|u)/g)].map((m) => m[1]);
      if (specifiers.length === 0) {
        errors.push('Add a format specifier like %d, %f, %lf, or %c inside scanf().');
        return 'next';
      }
      const restArgs = args.slice(1);
      specifiers.forEach((spec, idx) => {
        const rawArg = restArgs[idx]?.trim() ?? '';
        if (!rawArg) {
          errors.push(`scanf() used "%${spec}" without a matching variable.`);
          return;
        }
        const addrMatch = /^&\s*([a-zA-Z_]\w*)$/.exec(rawArg);
        if (spec !== 's' && !addrMatch) {
          const bareName = rawArg.replace(/^&\s*/, '');
          errors.push(
            `Missing address operator & before "${bareName}" in scanf(). Use &${bareName} so scanf knows where to store input.`
          );
          return;
        }
        const varName = addrMatch ? addrMatch[1] : rawArg;
        if (!Object.prototype.hasOwnProperty.call(vars, varName)) {
          errors.push(`Variable "${varName}" is not declared yet before scanf().`);
          return;
        }
        const entry = vars[varName];
        if (entry.type === 'double' && spec !== 'lf') {
          errors.push(`Use "%lf" (not "%${spec}") when reading a double variable "${varName}" with scanf().`);
          return;
        }
        if (entry.type === 'float' && spec !== 'f') {
          errors.push(`Use "%f" (not "%${spec}") when reading a float variable "${varName}" with scanf().`);
          return;
        }
        if (entry.type === 'int' && spec !== 'd' && spec !== 'u') {
          errors.push(`Use "%d" (not "%${spec}") when reading an int variable "${varName}" with scanf().`);
          return;
        }
        if (entry.type === 'char' && spec !== 'c' && spec !== 's') {
          errors.push(`Use "%c" (not "%${spec}") when reading a char variable "${varName}" with scanf().`);
          return;
        }
        const sample = sampleInputs[inputCursor];
        inputCursor += 1;
        if (sample !== undefined) {
          if (spec === 'c') {
            const strVal = String(sample);
            vars[varName] = { type: 'char', value: strVal.charCodeAt(0) };
          } else {
            const num = typeof sample === 'number' ? sample : Number.parseFloat(String(sample));
            if (Number.isFinite(num)) {
              vars[varName] = {
                type: entry.type,
                value: entry.type === 'int' ? Math.trunc(num) : num,
              };
            }
          }
        }
      });
      return 'next';
    }

    // Variable declarations: [const] (int|float|double|char) a = 1, b = 2, c
    const declMatch = /^(?:const\s+)?(?:unsigned\s+|short\s+|long\s+)*(int|float|double|char)\s+([\s\S]+)$/.exec(
      stmt
    );
    if (declMatch) {
      const vType = declMatch[1] as VarEntry['type'];
      const declarators = declMatch[2].split(',').map((d) => d.trim()).filter(Boolean);
      for (const decl of declarators) {
        const parts = decl.split('=');
        const name = parts[0].trim();
        if (!/^[a-zA-Z_]\w*$/.test(name)) continue;
        if (parts.length === 2) {
          if (/\r?\n\s*(printf|return|int|float|double|char)\b/.test(parts[1])) {
            errors.push(`Missing semicolon ; after int ${name} = ... (each statement must end with ;).`);
            continue;
          }
          const evaluated = evalSimpleExpr(parts[1], vars);
          if (evaluated) {
            vars[name] = {
              type: vType,
              value: vType === 'int' || vType === 'char' ? Math.trunc(evaluated.value) : evaluated.value,
            };
            if (name !== 'tea' && name !== 'milk' && parts[1].trim().match(/^(tea|milk)$/)) {
              usedTempSwap = true;
            }
          }
        } else {
          vars[name] = { type: vType, value: 0 };
        }
      }
      return 'next';
    }

    // Increment / decrement statement: love++; love--; ++love; --love;
    const incDecMatch = /^(?:(\+\+|--)([a-zA-Z_]\w*)|([a-zA-Z_]\w*)(\+\+|--))$/.exec(stmt);
    if (incDecMatch) {
      const op = incDecMatch[1] || incDecMatch[4];
      const name = incDecMatch[2] || incDecMatch[3];
      if (Object.prototype.hasOwnProperty.call(vars, name)) {
        const existing = vars[name];
        const delta = op === '++' ? 1 : -1;
        vars[name] = { type: existing.type, value: existing.value + delta };
      } else {
        errors.push(`Variable "${name}" is not declared yet before using ${op}.`);
      }
      return 'next';
    }

    // Compound assignment: x += expr, x -= expr, x *= expr, x /= expr, x %= expr
    const compoundMatch = /^([a-zA-Z_]\w*)\s*(\+=|-=|\*=|\/=|%=)\s*([\s\S]+)$/.exec(stmt);
    if (compoundMatch) {
      const name = compoundMatch[1];
      const op = compoundMatch[2];
      const rhs = compoundMatch[3].trim();
      const evaluated = evalSimpleExpr(rhs, vars);
      if (evaluated && Object.prototype.hasOwnProperty.call(vars, name)) {
        const existing = vars[name];
        let nextVal = existing.value;
        const isFloat = existing.type === 'float' || existing.type === 'double' || evaluated.isFloat;
        if (op === '+=') nextVal = existing.value + evaluated.value;
        else if (op === '-=') nextVal = existing.value - evaluated.value;
        else if (op === '*=') nextVal = existing.value * evaluated.value;
        else if (op === '/=') {
          if (evaluated.value !== 0) {
            nextVal = isFloat
              ? existing.value / evaluated.value
              : Math.trunc(existing.value / evaluated.value);
          }
        } else if (op === '%=') {
          if (evaluated.value !== 0) {
            nextVal = Math.trunc(existing.value) % Math.trunc(evaluated.value);
          }
        }
        vars[name] = {
          type: existing.type,
          value: existing.type === 'int' || existing.type === 'char' ? Math.trunc(nextVal) : nextVal,
        };
      }
      return 'next';
    }

    // Assignment: x = expr
    const assignMatch = /^([a-zA-Z_]\w*)\s*=\s*([\s\S]+)$/.exec(stmt);
    if (assignMatch) {
      const name = assignMatch[1];
      const rhs = assignMatch[2].trim();
      const evaluated = evalSimpleExpr(rhs, vars);
      if (evaluated && Object.prototype.hasOwnProperty.call(vars, name)) {
        const existing = vars[name];
        vars[name] = {
          type: existing.type,
          value:
            existing.type === 'int' || existing.type === 'char'
              ? Math.trunc(evaluated.value)
              : evaluated.value,
        };
        if (name !== 'tea' && name !== 'milk' && /^(tea|milk)$/.test(rhs)) {
          usedTempSwap = true;
        }
      }
    }
    return 'next';
  }

  function execBlock(src: string): ExecStatus {
    let i = 0;
    while (i < src.length) {
      while (i < src.length && /\s/.test(src[i])) i += 1;
      if (i >= src.length) break;
      if (src[i] === ';') {
        i += 1;
        continue;
      }

      // Block { ... }
      if (src[i] === '{') {
        const closeBrace = findMatchingDelim(src, i, '{', '}');
        if (closeBrace === -1) break;
        const status = execBlock(src.slice(i + 1, closeBrace));
        if (status !== 'next') return status;
        i = closeBrace + 1;
        continue;
      }

      const rest = src.slice(i);

      // for (init; cond; update) { ... }
      if (/^for\s*\(/.test(rest)) {
        const openP = src.indexOf('(', i);
        const closeP = findMatchingDelim(src, openP, '(', ')');
        if (closeP === -1) break;
        const header = src.slice(openP + 1, closeP);
        const parts = splitForHeader(header);
        const loopBody = readBranchBody(src, closeP + 1);
        if (!parts) {
          errors.push('for loop header must have 3 parts separated by semicolons: for (init; condition; update).');
          i = loopBody.nextIndex;
          continue;
        }
        const [initExpr, condExpr, updateExpr] = parts;
        if (initExpr) {
          if (/^(?:const\s+)?(?:unsigned\s+|short\s+|long\s+)*(?:int|float|double|char)\s+/.test(initExpr)) {
            execSimpleStatement(initExpr);
          } else {
            for (const initPart of splitPrintfArgs(initExpr)) {
              execSimpleStatement(initPart);
            }
          }
        }
        let iter = 0;
        while (true) {
          if (condExpr) {
            const condVal = evalSimpleExpr(condExpr, vars);
            if (!condVal || condVal.value === 0) break;
          }
          iter += 1;
          if (iter > MAX_LOOP_ITERS) {
            errors.push('Infinite loop detected: check your loop condition or update step (like i++).');
            return 'return';
          }
          const status = execBlock(loopBody.body);
          if (status === 'break') break;
          if (status === 'return') return 'return';
          if (updateExpr) {
            for (const updPart of splitPrintfArgs(updateExpr)) {
              execSimpleStatement(updPart);
            }
          }
        }
        i = loopBody.nextIndex;
        continue;
      }

      // while (cond) { ... }
      if (/^while\s*\(/.test(rest)) {
        const openP = src.indexOf('(', i);
        const closeP = findMatchingDelim(src, openP, '(', ')');
        if (closeP === -1) break;
        const condExpr = src.slice(openP + 1, closeP).trim();
        const loopBody = readBranchBody(src, closeP + 1);
        let iter = 0;
        while (true) {
          const condVal = evalSimpleExpr(condExpr, vars);
          if (!condVal || condVal.value === 0) break;
          iter += 1;
          if (iter > MAX_LOOP_ITERS) {
            errors.push('Infinite loop detected: remember to update your while condition variable inside the loop.');
            return 'return';
          }
          const status = execBlock(loopBody.body);
          if (status === 'break') break;
          if (status === 'return') return 'return';
        }
        i = loopBody.nextIndex;
        continue;
      }

      // do { ... } while (cond);
      if (/^do\b/.test(rest)) {
        const loopBody = readBranchBody(src, i + 2);
        let cursor = loopBody.nextIndex;
        while (cursor < src.length && /\s/.test(src[cursor])) cursor += 1;
        if (!/^while\s*\(/.test(src.slice(cursor))) {
          errors.push('Missing while (condition); at the end of your do-while loop.');
          i = cursor;
          continue;
        }
        const openP = src.indexOf('(', cursor);
        const closeP = findMatchingDelim(src, openP, '(', ')');
        if (closeP === -1) break;
        const condExpr = src.slice(openP + 1, closeP).trim();
        let afterWhile = closeP + 1;
        while (afterWhile < src.length && /\s/.test(src[afterWhile])) afterWhile += 1;
        if (src[afterWhile] !== ';') {
          errors.push('Missing semicolon ; after while (condition) in your do-while loop.');
        } else {
          afterWhile += 1;
        }
        let iter = 0;
        while (true) {
          iter += 1;
          if (iter > MAX_LOOP_ITERS) {
            errors.push('Infinite loop detected inside your do-while loop.');
            return 'return';
          }
          const status = execBlock(loopBody.body);
          if (status === 'break') break;
          if (status === 'return') return 'return';
          const condVal = evalSimpleExpr(condExpr, vars);
          if (!condVal || condVal.value === 0) break;
        }
        i = afterWhile;
        continue;
      }

      // if (...) { ... } [else if (...) { ... }]* [else { ... }]
      if (/^if\s*\(/.test(rest)) {
        let matchedBranch = false;
        let cursor = i;
        while (cursor < src.length) {
          const openP = src.indexOf('(', cursor);
          const closeP = findMatchingDelim(src, openP, '(', ')');
          if (closeP === -1) {
            i = src.length;
            break;
          }
          const condRaw = src.slice(openP + 1, closeP).trim();
          const branch = readBranchBody(src, closeP + 1);
          if (!matchedBranch) {
            const condVal = evalSimpleExpr(condRaw, vars);
            if (condVal && condVal.value !== 0) {
              matchedBranch = true;
              const status = execBlock(branch.body);
              if (status !== 'next') return status;
            }
          }
          cursor = branch.nextIndex;
          while (cursor < src.length && /\s/.test(src[cursor])) cursor += 1;
          if (/^else\s+if\s*\(/.test(src.slice(cursor))) {
            cursor += 4; // skip 'else', next loop iteration parses 'if (...)'
            continue;
          }
          if (/^else\b/.test(src.slice(cursor))) {
            const elseBranch = readBranchBody(src, cursor + 4);
            if (!matchedBranch) {
              const status = execBlock(elseBranch.body);
              if (status !== 'next') return status;
            }
            cursor = elseBranch.nextIndex;
          }
          i = cursor;
          break;
        }
        continue;
      }

      // switch (expr) { case ...: ... break; default: ... }
      if (/^switch\s*\(/.test(rest)) {
        const openP = src.indexOf('(', i);
        const closeP = findMatchingDelim(src, openP, '(', ')');
        if (closeP === -1) break;
        const switchExpr = src.slice(openP + 1, closeP).trim();
        let braceIdx = closeP + 1;
        while (braceIdx < src.length && /\s/.test(src[braceIdx])) braceIdx += 1;
        if (src[braceIdx] !== '{') {
          i = braceIdx;
          continue;
        }
        const closeBrace = findMatchingDelim(src, braceIdx, '{', '}');
        if (closeBrace === -1) break;
        const switchBody = src.slice(braceIdx + 1, closeBrace);
        const switchVal = evalSimpleExpr(switchExpr, vars);
        const clauses = parseSwitchClauses(switchBody);

        if (switchVal) {
          let startIdx = -1;
          let defaultIdx = -1;
          for (let c = 0; c < clauses.length; c += 1) {
            if (clauses[c].isDefault) {
              defaultIdx = c;
            } else if (clauses[c].caseExpr) {
              const cv = evalSimpleExpr(clauses[c].caseExpr!, vars);
              if (cv && Math.trunc(cv.value) === Math.trunc(switchVal.value)) {
                startIdx = c;
                break;
              }
            }
          }
          if (startIdx === -1) startIdx = defaultIdx;
          if (startIdx !== -1) {
            // Execute sequentially to faithfully model C fall-through when break; is omitted
            for (let c = startIdx; c < clauses.length; c += 1) {
              const status = execBlock(clauses[c].body);
              if (status === 'break') break;
              if (status === 'continue') return 'continue';
              if (status === 'return') return 'return';
            }
          }
        }
        i = closeBrace + 1;
        continue;
      }

      // Simple statement up to next top-level semicolon
      const semi = findStatementEnd(src, i);
      const stmt = src.slice(i, semi).trim();
      const status = execSimpleStatement(stmt);
      if (status !== 'next') return status;
      i = semi + 1;
    }
    return 'next';
  }

  execBlock(body);

  return { vars, stdout: outputs.join(''), usedTempSwap, usedTypeCast, usedScanf };
}

export function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

export function evaluateCCode(code: string, challenge: CodingChallenge): EvalResult {
  const cleaned = stripComments(code).trim();
  const errors: string[] = [];

  const hasInclude = /#\s*include\s*<\s*stdio\.h\s*>/.test(cleaned);
  const hasMain = /\bint\s+main\s*\(\s*(?:void)?\s*\)/.test(cleaned);
  const bracesBalanced =
    countBalanced(cleaned, '{', '}') === 0 && cleaned.includes('{') && cleaned.includes('}');
  const parensBalanced = countBalanced(cleaned, '(', ')') === 0;
  const hasReturnZero = /\breturn\s+0\s*;/.test(cleaned);
  const hasPrintfCall = /\bprintf\s*\(/.test(cleaned);

  if (!hasInclude) {
    errors.push('Missing header file: Add #include <stdio.h> at the top of your program.');
  }
  if (!hasMain) {
    errors.push('Missing entry point: int main() { ... } is required.');
  }
  if (!bracesBalanced) {
    errors.push('Curly braces { and } are not balanced — close every block you open.');
  }
  if (!parensBalanced) {
    errors.push('Check your round parentheses ( and ).');
  }
  if (!hasPrintfCall) {
    errors.push('Use printf("..."); to print output to the screen.');
  }
  if (hasPrintfCall && !/\bprintf\s*\([\s\S]*?\)\s*;/.test(cleaned)) {
    errors.push('Missing semicolon ; at the end of your printf(...) statement.');
  }
  if (!hasReturnZero) {
    errors.push('Add return 0; at the end of main() to signal zero errors.');
  }

  const exec =
    hasPrintfCall || /\bscanf\s*\(/.test(cleaned)
      ? executeMainStatements(cleaned, errors, challenge.sampleInputs ?? [])
      : {
          vars: {} as Record<string, VarEntry>,
          stdout: '',
          usedTempSwap: false,
          usedTypeCast: false,
          usedScanf: false,
        };

  const requiredVar = challenge.requiredChecks.requireVariable;
  const hasRequiredVar = requiredVar
    ? exec.vars[requiredVar.name]?.value === requiredVar.value
    : true;

  if (requiredVar && !hasRequiredVar) {
    if (!(requiredVar.name in exec.vars)) {
      errors.push(`Missing variable: Declare int ${requiredVar.name} = ${requiredVar.value};.`);
    } else {
      errors.push(`Variable ${requiredVar.name} must have the value ${requiredVar.value}.`);
    }
  }

  const hasNewlineRequirement = challenge.requiredChecks.requireNewline
    ? /\\n/.test(cleaned)
    : true;

  if (challenge.requiredChecks.requireNewline && !hasNewlineRequirement) {
    errors.push('Use \\n to move to the next line.');
  }

  const hasCastRequirement = challenge.requiredChecks.requireTypeCast
    ? exec.usedTypeCast
    : true;

  if (challenge.requiredChecks.requireTypeCast && !hasCastRequirement) {
    errors.push('Use explicit type casting like (float)7 / 2 or (double)7 / 2.');
  }

  const hasSwapRequirement = challenge.requiredChecks.requireTempSwap
    ? exec.usedTempSwap && exec.vars.tea?.value === 2 && exec.vars.milk?.value === 1
    : true;

  if (challenge.requiredChecks.requireTempSwap && !hasSwapRequirement) {
    errors.push(
      'Swap tea and milk using a third temporary variable (for example: int temp = tea; tea = milk; milk = temp;).'
    );
  }

  const mustInclude = challenge.requiredChecks.mustInclude ?? [];
  const includesAll = mustInclude.every((token) => cleaned.includes(token));
  if (!includesAll) {
    const missing = mustInclude.filter((token) => !cleaned.includes(token));
    errors.push(`Missing syntax element: ${missing.join(', ')}`);
  }

  const actualNorm = normalizeOutput(exec.stdout);
  const expectedNorm = normalizeOutput(challenge.expectedOutput);
  const outputMatched = actualNorm === expectedNorm;

  if (errors.length === 0 && !outputMatched) {
    errors.push(`Output does not match. Expected: "${expectedNorm.replace(/\n/g, '\\n')}"`);
  }

  const hasScanfRequirement = challenge.requiredChecks.requireScanf
    ? exec.usedScanf
    : true;

  if (challenge.requiredChecks.requireScanf && !hasScanfRequirement) {
    errors.push('Use scanf(...) with & to read user input.');
  }

  const checklist: EvalResult['checklist'] = [
    { label: '#include <stdio.h>', passed: hasInclude },
    { label: 'int main() { }', passed: hasMain && bracesBalanced },
    { label: 'printf(...) + ;', passed: hasPrintfCall && !errors.some((e) => e.includes('semicolon')) },
    { label: 'return 0;', passed: hasReturnZero },
  ];

  if (challenge.requiredChecks.requireScanf) {
    checklist.push({
      label: 'scanf(...) with valid specifier & &',
      passed:
        hasScanfRequirement &&
        !errors.some(
          (e) => e.includes('scanf') || e.includes('address operator') || e.includes('Use "%')
        ),
    });
  }
  if (requiredVar) {
    checklist.push({
      label: `int ${requiredVar.name} = ${requiredVar.value};`,
      passed: hasRequiredVar,
    });
  }
  if (challenge.requiredChecks.requireNewline) {
    checklist.push({
      label: 'Uses \\n newline',
      passed: hasNewlineRequirement,
    });
  }
  if (challenge.requiredChecks.requireTypeCast) {
    checklist.push({
      label: 'Explicit (float)/(double) cast',
      passed: hasCastRequirement,
    });
  }
  if (challenge.requiredChecks.requireTempSwap) {
    checklist.push({
      label: 'Uses temp variable swap',
      passed: hasSwapRequirement,
    });
  }
  checklist.push({
    label: 'Expected output matches',
    passed: outputMatched,
  });

  const success =
    errors.length === 0 &&
    outputMatched &&
    includesAll &&
    hasCastRequirement &&
    hasSwapRequirement &&
    hasScanfRequirement;

  return {
    success,
    stdout: exec.stdout,
    errors,
    checklist,
    feedback: success
      ? 'Awesome! Your C program compiled and ran cleanly.'
      : errors[0] ?? 'Please review your code and try running again.',
  };
}

export function evaluateAtmChallenge(
  code: string,
  challenge: import('../types/quest').AtmChallenge
): import('../types/quest').AtmEvalResult {
  const cleaned = stripComments(code).trim();
  const syntaxErrors: string[] = [];

  const hasInclude = /#\s*include\s*<\s*stdio\.h\s*>/.test(cleaned);
  const hasMain = /\bint\s+main\s*\(\s*(?:void)?\s*\)/.test(cleaned);
  const bracesBalanced =
    countBalanced(cleaned, '{', '}') === 0 && cleaned.includes('{') && cleaned.includes('}');
  const parensBalanced = countBalanced(cleaned, '(', ')') === 0;
  const hasReturnZero = /\breturn\s+0\s*;/.test(cleaned);
  const hasPrintfCall = /\bprintf\s*\(/.test(cleaned);
  const hasScanfCall = /\bscanf\s*\(/.test(cleaned);
  const hasBranch = /\bif\s*\(/.test(cleaned) || /\bswitch\s*\(/.test(cleaned);
  const hasArithmetic = /(\+=|-=|\+|-)/.test(cleaned);
  const usesLoops = /\b(for|while)\s*\(/.test(cleaned) || /\bdo\s*\{/.test(cleaned);

  if (!hasInclude) {
    syntaxErrors.push('Missing header file: Add #include <stdio.h> at the top of your program.');
  }
  if (!hasMain) {
    syntaxErrors.push('Missing entry point: int main() { ... } is required.');
  }
  if (!bracesBalanced) {
    syntaxErrors.push('Curly braces { and } are not balanced — close every block you open.');
  }
  if (!parensBalanced) {
    syntaxErrors.push('Check your round parentheses ( and ).');
  }
  if (!hasPrintfCall) {
    syntaxErrors.push('Use printf("..."); to display ATM prompts and results.');
  }
  if (hasPrintfCall && !/\bprintf\s*\([\s\S]*?\)\s*;/.test(cleaned)) {
    syntaxErrors.push('Missing semicolon ; at the end of a printf(...) statement.');
  }
  if (!hasReturnZero) {
    syntaxErrors.push('Add return 0; at the end of main().');
  }
  if (challenge.requiredSyntax?.requireScanf && !hasScanfCall) {
    syntaxErrors.push('Use scanf(...) with & to read user input from the ATM keypad.');
  }
  if (challenge.requiredSyntax?.requireBranch && !hasBranch) {
    syntaxErrors.push('Use decision making (if / else-if / else or switch-case) for ATM logic.');
  }
  if (challenge.requiredSyntax?.requireArithmetic && !hasArithmetic) {
    syntaxErrors.push('Use arithmetic operators (+, -, +=, or -=) to update the balance.');
  }
  if (usesLoops) {
    syntaxErrors.push(
      'This mission uses Level 1–6 concepts only — please remove loops (for/while/do-while).'
    );
  }

  const canRun = hasMain && bracesBalanced && parensBalanced && hasPrintfCall;

  // Validate scanf syntax errors using the first test case once
  const probeErrors: string[] = [];
  if (canRun) {
    executeMainStatements(cleaned, probeErrors, challenge.testCases[0]?.inputs ?? []);
    const uniqueProbeErrors = [...new Set(probeErrors)];
    for (const err of uniqueProbeErrors) {
      if (!syntaxErrors.includes(err)) {
        syntaxErrors.push(err);
      }
    }
  }

  const balanceReq = challenge.requiredSyntax?.requireBalanceInit;
  let hasBalanceInit = true;
  if (balanceReq !== undefined) {
    const balanceDeclRe = new RegExp(`\\b(?:int|float|double)\\s+[^;]*\\bbalance\\s*=\\s*${balanceReq}\\b`);
    hasBalanceInit = balanceDeclRe.test(cleaned);
    if (!hasBalanceInit) {
      syntaxErrors.push(`Initialize your starting balance with: int balance = ${balanceReq};`);
    }
  }

  const testResults: import('../types/quest').AtmTestCaseResult[] = challenge.testCases.map((tc) => {
    if (!canRun) {
      return {
        id: tc.id,
        label: tc.label,
        inputs: tc.inputs,
        expectedDescription: tc.expectedDescription,
        stdout: '',
        passed: false,
        reason: 'Fix syntax errors first before test cases can run.',
      };
    }
    const runErrors: string[] = [];
    const exec = executeMainStatements(cleaned, runErrors, tc.inputs);
    const out = normalizeOutput(exec.stdout);
    const outLower = out.toLowerCase();

    if (runErrors.length > 0) {
      return {
        id: tc.id,
        label: tc.label,
        inputs: tc.inputs,
        expectedDescription: tc.expectedDescription,
        stdout: out,
        passed: false,
        reason: runErrors[0],
      };
    }

    const missingGroup = tc.expectedAnyGroups.find(
      (group) => !group.some((token) => outLower.includes(token.toLowerCase()))
    );
    if (missingGroup) {
      return {
        id: tc.id,
        label: tc.label,
        inputs: tc.inputs,
        expectedDescription: tc.expectedDescription,
        stdout: out,
        passed: false,
        reason: `Expected output to include ${missingGroup.map((t) => `"${t}"`).join(' or ')}.`,
      };
    }

    const badToken = (tc.forbiddenSubstrings ?? []).find((token) =>
      outLower.includes(token.toLowerCase())
    );
    if (badToken) {
      return {
        id: tc.id,
        label: tc.label,
        inputs: tc.inputs,
        expectedDescription: tc.expectedDescription,
        stdout: out,
        passed: false,
        reason: `Output should not contain "${badToken}" for this input.`,
      };
    }

    return {
      id: tc.id,
      label: tc.label,
      inputs: tc.inputs,
      expectedDescription: tc.expectedDescription,
      stdout: out,
      passed: true,
    };
  });

  const passedCount = testResults.filter((r) => r.passed).length;
  const totalCount = testResults.length;

  const checklist: import('../types/quest').AtmEvalResult['checklist'] = [
    { label: '#include <stdio.h>', passed: hasInclude },
    { label: 'int main() { } & return 0;', passed: hasMain && bracesBalanced && hasReturnZero },
    { label: 'printf(...) + ;', passed: hasPrintfCall && !syntaxErrors.some((e) => e.includes('semicolon')) },
  ];
  if (challenge.requiredSyntax?.requireScanf) {
    checklist.push({
      label: 'scanf(...) with & operator',
      passed:
        hasScanfCall &&
        !syntaxErrors.some(
          (e) => e.includes('scanf') || e.includes('address operator') || e.includes('Use "%')
        ),
    });
  }
  if (challenge.requiredSyntax?.requireBranch) {
    checklist.push({
      label: 'Decision making (if / switch)',
      passed: hasBranch,
    });
  }
  if (challenge.requiredSyntax?.requireArithmetic) {
    checklist.push({
      label: 'Arithmetic update (+, -, +=, -=)',
      passed: hasArithmetic,
    });
  }
  if (balanceReq !== undefined) {
    checklist.push({
      label: `int balance = ${balanceReq};`,
      passed: hasBalanceInit,
    });
  }
  checklist.push({
    label: `All ${totalCount} ATM test cases pass`,
    passed: passedCount === totalCount,
  });

  const success = syntaxErrors.length === 0 && passedCount === totalCount;

  return {
    success,
    errors: syntaxErrors,
    checklist,
    testResults,
    passedCount,
    totalCount,
    feedback: success
      ? `All ${totalCount}/${totalCount} ATM test cases passed! Your banking logic works cleanly.`
      : syntaxErrors[0] ??
        `${passedCount}/${totalCount} test cases passed. Check the failing case below and refine your logic!`,
  };
}

