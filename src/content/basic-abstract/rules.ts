export function nthTerm(first: number, step: number, n: number) {
  return first + (n - 1) * step
}

export function nextProduct(last: number, factor: number) {
  return last * factor
}

export function nextQuotient(last: number, divisor: number) {
  if (last % divisor !== 0) throw new Error("non integer quotient")
  return last / divisor
}

export function square(n: number) {
  return n * n
}

export function nextSumPair(terms: number[]) {
  const n = terms.length
  return terms[n - 1] + terms[n - 2]
}

export function nextGapRun(terms: number[]) {
  if (terms.length < 3) throw new Error("need 3 terms")
  const gaps: number[] = []
  for (let i = 1; i < terms.length; i++) gaps.push(terms[i] - terms[i - 1])
  const step = gaps[1] - gaps[0]
  for (let i = 2; i < gaps.length; i++) {
    if (gaps[i] - gaps[i - 1] !== step) throw new Error("gap step broke")
  }
  return terms[terms.length - 1] + gaps[gaps.length - 1] + step
}

export function doublePlusChain(start: number, steps: number) {
  const out = [start]
  let n = start
  for (let i = 0; i < steps; i++) {
    n = n * 2 + 1
    out.push(n)
  }
  return out
}

export function letterAt(n: number) {
  if (n < 1 || n > 26) throw new Error(`letter ${n}`)
  return String.fromCharCode(64 + n)
}

export function walkLetters(start: string, gaps: number[]) {
  let n = start.charCodeAt(0) - 64
  const out = [start]
  for (const gap of gaps) {
    n += gap
    out.push(letterAt(n))
  }
  return out
}

export function letterPairs(start: number, count: number) {
  const out: string[] = []
  for (let i = 0; i < count; i++) {
    const n = start + i * 2
    out.push(letterAt(n) + letterAt(n + 1))
  }
  return out
}

export function endPairs(count: number) {
  const out: string[] = []
  for (let i = 0; i < count; i++) {
    out.push(letterAt(26 - i) + letterAt(1 + i))
  }
  return out
}

export function altSteps(
  start: number,
  even: (n: number) => number,
  odd: (n: number) => number,
  count: number,
) {
  const out = [start]
  let n = start
  for (let i = 0; i < count - 1; i++) {
    n = (i % 2 === 0 ? even : odd)(n)
    out.push(n)
  }
  return out
}

export function factorialGrow(count: number) {
  const out = [1]
  let n = 1
  for (let mul = 2; mul <= count; mul++) {
    n *= mul
    out.push(n)
  }
  return out
}

export function series(first: number, step: number, count: number) {
  return Array.from({ length: count }, (_, i) => nthTerm(first, step, i + 1))
}

export function joinTerms(terms: readonly (string | number)[]) {
  return terms.join(", ")
}
