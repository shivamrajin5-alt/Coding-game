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

function evalSimpleExpr(
  rawExpr: string,
  vars: Record<string, VarEntry>
): { value: number; isFloat: boolean } | null {
  const expr = rawExpr.trim();
  if (!expr) return null;

  // Character literal like 'A'
  const charLit = /^'(.)'$/.exec(expr);
  if (charLit) {
    return { value: charLit[1].charCodeAt(0), isFloat: false };
  }

  // Plain numeric literal
  if (/^-?\d+(\.\d+)?$/.test(expr)) {
    const isFloat = expr.includes('.');
    return { value: Number.parseFloat(expr), isFloat };
  }

  // Explicit cast with division: (float)a / b  or  (double)7 / 2
  const castDiv = /^\(\s*(float|double)\s*\)\s*([a-zA-Z_]\w*|\d+(?:\.\d+)?)\s*\/\s*([a-zA-Z_]\w*|\d+(?:\.\d+)?)$/.exec(
    expr
  );
  if (castDiv) {
    const left = evalSimpleExpr(castDiv[2], vars);
    const right = evalSimpleExpr(castDiv[3], vars);
    if (!left || !right || right.value === 0) return null;
    return { value: left.value / right.value, isFloat: true };
  }

  // Cast of a single value/variable: (int)3.9 or (float)x
  const castSingle = /^\(\s*(int|float|double)\s*\)\s*(.+)$/.exec(expr);
  if (castSingle) {
    const inner = evalSimpleExpr(castSingle[2], vars);
    if (!inner) return null;
    if (castSingle[1] === 'int') {
      return { value: Math.trunc(inner.value), isFloat: false };
    }
    return { value: inner.value, isFloat: true };
  }

  // Binary arithmetic: a + b, a - b, a * b, a / b, a % b
  const binMatch = /^([a-zA-Z_]\w*|-?\d+(?:\.\d+)?)\s*([+\-*/%])\s*([a-zA-Z_]\w*|-?\d+(?:\.\d+)?)$/.exec(
    expr
  );
  if (binMatch) {
    const left = evalSimpleExpr(binMatch[1], vars);
    const right = evalSimpleExpr(binMatch[3], vars);
    if (!left || !right) return null;
    const isFloat = left.isFloat || right.isFloat;
    switch (binMatch[2]) {
      case '+':
        return { value: left.value + right.value, isFloat };
      case '-':
        return { value: left.value - right.value, isFloat };
      case '*':
        return { value: left.value * right.value, isFloat };
      case '/':
        if (right.value === 0) return null;
        return {
          value: isFloat ? left.value / right.value : Math.trunc(left.value / right.value),
          isFloat,
        };
      case '%':
        if (right.value === 0) return null;
        return { value: Math.trunc(left.value) % Math.trunc(right.value), isFloat: false };
      default:
        return null;
    }
  }

  // Single variable reference
  if (/^[a-zA-Z_]\w*$/.test(expr) && Object.prototype.hasOwnProperty.call(vars, expr)) {
    const entry = vars[expr];
    return {
      value: entry.value,
      isFloat: entry.type === 'float' || entry.type === 'double',
    };
  }

  return null;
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

  const mainMatch = /\bint\s+main\s*\(\s*(?:void)?\s*\)\s*\{([\s\S]*)\}/.exec(code);
  const body = mainMatch ? mainMatch[1] : code;
  const statements = body.split(';').map((s) => s.trim()).filter(Boolean);

  for (const stmt of statements) {
    if (stmt.startsWith('return')) continue;

    // printf(...)
    const printfMatch = /^printf\s*\(([\s\S]*)\)$/.exec(stmt);
    if (printfMatch) {
      const args = splitPrintfArgs(printfMatch[1].trim());
      if (args.length === 0) continue;
      const fmtMatch = /^"((?:\\.|[^"\\])*)"$/.exec(args[0]);
      if (!fmtMatch) {
        errors.push('Place your text inside double quotes "..." inside printf().');
        continue;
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
      continue;
    }

    // scanf(...)
    const scanfMatch = /^scanf\s*\(([\s\S]*)\)$/.exec(stmt);
    if (scanfMatch) {
      usedScanf = true;
      const args = splitPrintfArgs(scanfMatch[1].trim());
      if (args.length < 2) {
        errors.push('scanf() needs a format specifier and a variable address, e.g. scanf("%d", &age);.');
        continue;
      }
      const fmtMatch = /^"((?:\\.|[^"\\])*)"$/.exec(args[0]);
      if (!fmtMatch) {
        errors.push('Place your format specifier inside double quotes "..." inside scanf().');
        continue;
      }
      const specifiers = [...fmtMatch[1].matchAll(/%(lf|lld|d|f|c|s|u)/g)].map((m) => m[1]);
      if (specifiers.length === 0) {
        errors.push('Add a format specifier like %d, %f, %lf, or %c inside scanf().');
        continue;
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
      continue;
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
      continue;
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
  }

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
