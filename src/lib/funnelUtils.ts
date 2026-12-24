import type { FunnelStep, WhenCondition } from '../data/steps';

export type AnswerValue = string | number | string[];
export type AnswersMap = Record<string, AnswerValue>;

const ALLOWED_TAGS = new Set([
  'p',
  'br',
  'b',
  'strong',
  'i',
  'em',
  'u',
  's',
  'span',
  'div',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ul',
  'ol',
  'li',
  'a',
  'small',
  'sub',
  'sup',
  'blockquote',
]);

const ALLOWED_ATTRS = new Set(['class', 'style', 'href', 'target', 'rel']);
const SAFE_STYLE_RE = /^[a-zA-Z0-9\s:;,.#()%\-/'"]*$/;

function sanitizeAttrs(rawAttrs: string): string {
  const kept: string[] = [];
  const attrRe = /([a-zA-Z-]+)\s*=\s*("([^"]*)"|'([^']*)')/g;
  let match: RegExpExecArray | null;
  while ((match = attrRe.exec(rawAttrs))) {
    const name = (match[1] ?? '').toLowerCase();
    const val = match[3] ?? match[4] ?? '';
    if (!ALLOWED_ATTRS.has(name)) continue;
    if (name === 'style' && !SAFE_STYLE_RE.test(val)) continue;
    if (name === 'href' && /^\s*(javascript|data):/i.test(val)) continue;
    kept.push(`${name}="${val.replace(/"/g, '&quot;')}"`);
  }
  return kept.length ? ` ${kept.join(' ')}` : '';
}

export function sanitizeHtml(input: string | undefined): string {
  if (!input) return '';
  const cleaned = input
    .replace(/(?:&nbsp;|&#160;|&#x0*a0;|\u00a0)/gi, ' ')
    .replace(/<\s*(script|style|iframe|object|embed|link|meta)[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<\s*(script|style|iframe|object|embed|link|meta)\b[^>]*>/gi, '');

  return cleaned.replace(
    /<\s*(\/?)\s*([a-zA-Z0-9]+)((?:\s[^>]*)?)\/?\s*>/g,
    (_, slash: string, tagName: string, attrs: string) => {
      const tag = String(tagName).toLowerCase();
      if (!ALLOWED_TAGS.has(tag)) return '';
      if (slash) return `</${tag}>`;
      if (tag === 'br') return '<br/>';
      return `<${tag}${sanitizeAttrs(String(attrs || ''))}>`;
    },
  );
}

export function stripHtml(input: string): string {
  return input
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function evalArithmetic(expression: string): number | null {
  const s = expression.replace(/\s+/g, '').replace(/,/g, '.');
  let pos = 0;
  const peek = () => s[pos];

  function parseAddSub(): number | null {
    let left = parseMulDiv();
    if (left === null) return null;
    while (peek() === '+' || peek() === '-') {
      const op = s[pos++];
      const right = parseMulDiv();
      if (right === null) return null;
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseMulDiv(): number | null {
    let left = parseUnary();
    if (left === null) return null;
    while (peek() === '*' || peek() === '/') {
      const op = s[pos++];
      const right = parseUnary();
      if (right === null || (op === '/' && right === 0)) return null;
      left = op === '*' ? left * right : left / right;
    }
    return left;
  }

  function parseUnary(): number | null {
    if (peek() === '+') {
      pos++;
      return parseUnary();
    }
    if (peek() === '-') {
      pos++;
      const val = parseUnary();
      return val === null ? null : -val;
    }
    if (peek() === '(') {
      pos++;
      const inner = parseAddSub();
      if (inner === null || s[pos] !== ')') return null;
      pos++;
      return inner;
    }
    const start = pos;
    while (pos < s.length && /[0-9.]/.test(s[pos] ?? '')) pos++;
    if (pos === start) return null;
    const num = Number(s.slice(start, pos));
    return Number.isFinite(num) ? num : null;
  }

  const result = parseAddSub();
  if (result === null || pos !== s.length || !Number.isFinite(result)) {
    return null;
  }
  return result;
}

function formatAnswer(val: AnswerValue | undefined): string {
  if (val == null) return '';
  if (Array.isArray(val)) return val.map((item) => String(item)).join(', ');
  return String(val);
}

function replaceVars(text: string, answers: AnswersMap): string {
  return text.replace(/\{\{\s*([^}\s][^}]*?)\s*\}\}/g, (_, key: string) =>
    formatAnswer(answers[key.trim()]),
  );
}

function formatCalcNumber(num: number): string {
  const rounded = Math.round(num * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function evaluateCalcs(
  text: string,
  formatter: (val: number) => string,
): string {
  let out = '';
  let cursor = 0;
  while (cursor < text.length) {
    const start = text.toLowerCase().indexOf('calc(', cursor);
    if (start === -1) {
      out += text.slice(cursor);
      break;
    }
    out += text.slice(cursor, start);
    let depth = 0;
    let i = start + 4;
    let end = -1;
    for (; i < text.length; i++) {
      if (text[i] === '(') depth++;
      else if (text[i] === ')') {
        depth--;
        if (depth === 0) {
          end = i;
          break;
        }
      }
    }
    if (end === -1) {
      out += text.slice(start);
      break;
    }
    const evaluated = evalArithmetic(text.slice(start + 5, end));
    out += evaluated === null ? '' : formatter(evaluated);
    cursor = end + 1;
  }
  return out;
}

export function interpolateText(text: string | undefined, answers: AnswersMap): string {
  if (!text) return '';
  return evaluateCalcs(replaceVars(text, answers), formatCalcNumber);
}

function evaluateNumeric(expr: string, answers: AnswersMap): number | null {
  const resolved = evaluateCalcs(replaceVars(expr, answers), (n) => String(n)).trim();
  if (!resolved) return null;
  const parsed = Number(resolved.replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : evalArithmetic(resolved);
}

function compareValues(left: number, op: string, right: number): boolean {
  switch (op) {
    case '<':
      return left < right;
    case '>':
      return left > right;
    case '<=':
      return left <= right;
    case '>=':
      return left >= right;
    case '=':
      return left === right;
    case '!=':
      return left !== right;
    default:
      return false;
  }
}

export function matchesWhen(
  when: WhenCondition[][] | undefined,
  answers: AnswersMap,
): boolean {
  if (!when || when.length === 0) return true;
  return when.some((group) =>
    group.every((cond) => {
      const left = evaluateNumeric(cond.expr, answers);
      const right = evaluateNumeric(cond.value, answers);
      if (left === null || right === null) return false;
      return compareValues(left, cond.op, right);
    }),
  );
}

export function isStepBlocked(step: FunnelStep | undefined, answers: AnswersMap): boolean {
  if (!step) return false;
  return step.layers.some((layer) => {
    if (layer.type === 'field' && layer.required && layer.name) {
      const val = answers[layer.name];
      return typeof val !== 'string' || !val.trim();
    }
    return false;
  });
}

export function slugifyCta(label: string): string {
  return (
    label
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'cta'
  );
}
