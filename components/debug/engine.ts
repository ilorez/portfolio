/** The debugger itself: pure state changes, no React and no content. */

export type Value = string | string[] | { text: string; href: string } | { text: string; href: string }[] | number | null;
export type Vars = Record<string, Value>;

export interface Line {
  code: string;
  /** Lines without `run` are comments, blanks and braces: the debugger skips them. */
  run?: boolean;
  /** Function this line calls, for Step into. */
  into?: string;
  breakpoint?: boolean;
  vars?: Vars;
  say?: string;
  image?: { src: string; alt: string };
  links?: { text: string; href: string }[];
  /** Open questions, removed from production builds. */
  confirm?: string[];
}

export interface Fn {
  id: string;
  name: string;
  file: string;
  lines: Line[];
}

export type Program = Record<string, Fn>;
export interface Frame {
  fn: string;
  line: number;
}
/** The innermost frame is last. An empty stack means the program has exited. */
export type Stack = Frame[];

function nextLine(fn: Fn, after: number) {
  return fn.lines.findIndex((l, i) => i > after && l.run);
}

export function start(program: Program, id: string): Stack {
  return [{ fn: id, line: nextLine(program[id], -1) }];
}

/** Runs the current line, without entering what it calls. */
export function step(program: Program, stack: Stack): Stack {
  if (!stack.length) return stack;
  const top = stack[stack.length - 1];
  const line = nextLine(program[top.fn], top.line);
  if (line !== -1) return [...stack.slice(0, -1), { ...top, line }];
  return stepOut(program, stack);
}

export function stepInto(program: Program, stack: Stack): Stack {
  const top = stack[stack.length - 1];
  const target = top && program[top.fn].lines[top.line].into;
  return target ? [...stack, ...start(program, target)] : step(program, stack);
}

/** Finishes the current function and lands on the caller's next line. */
export function stepOut(program: Program, stack: Stack): Stack {
  return stack.length > 1 ? step(program, stack.slice(0, -1)) : [];
}

export const breakpointKey = (fn: string, line: number) => `${fn}:${line}`;

/** Runs until a breakpoint, entering every call on the way, or until the end. */
export function resume(program: Program, stack: Stack, breakpoints: ReadonlySet<string>): Stack {
  let s = stack;
  do {
    s = stepInto(program, s);
    const top = s[s.length - 1];
    if (top && breakpoints.has(breakpointKey(top.fn, top.line))) break;
  } while (s.length);
  return s;
}
