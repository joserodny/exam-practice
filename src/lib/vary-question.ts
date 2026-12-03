import type { Choice, Question } from "@/lib/types"

function roll(span: number, rng: () => number) {
  return Math.floor(rng() * span)
}

function letterAt(n: number) {
  return String.fromCharCode(64 + n)
}

function shuffle<T>(list: T[], rng: () => number) {
  const next = [...list]
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = roll(i + 1, rng)
    const swap = next[i]
    next[i] = next[j]
    next[j] = swap
  }
  return next
}

function termList(prompt: string) {
  const match = prompt.match(/What is the next term\? (.+), \?$/)
  if (!match) return null
  const parts = match[1].split(", ").map(Number)
  if (parts.length < 3 || parts.some((n) => !Number.isInteger(n))) return null
  return parts
}

function letterList(prompt: string) {
  const match = prompt.match(/What letter comes next\? ([A-Z](?:, [A-Z])*), \?$/)
  if (!match) return null
  const letters = match[1].split(", ")
  return letters.length >= 3 ? letters : null
}

function withAnswer(
  question: Question,
  prompt: string,
  answer: string,
  distractors: string[],
  explanation: string,
  rng: () => number,
): Question {
  const texts = shuffle(
    [answer, ...distractors.filter((item) => item !== answer)].slice(0, 4),
    rng,
  )
  while (texts.length < 4) texts.push(`${answer}${texts.length}`)
  const choices: Choice[] = (["a", "b", "c", "d"] as const).map((id, index) => ({
    id,
    text: texts[index] ?? answer,
  }))
  const correct = choices.find((choice) => choice.text === answer)
  if (!correct) return question
  return { ...question, prompt, choices, correctChoiceId: correct.id, explanation }
}

function varyArithmetic(question: Question, rng: () => number) {
  const terms = termList(question.prompt)
  if (!terms) return null
  const gaps = terms.slice(1).map((n, index) => n - terms[index])
  const step = gaps[0]
  if (step === 0 || gaps.some((gap) => gap !== step)) return null
  const sign = step > 0 ? 1 : -1
  const magnitude = 2 + roll(5, rng)
  const nextStep = sign * magnitude
  const count = terms.length
  const start =
    nextStep > 0 ? 3 + roll(12, rng) : magnitude * count + 2 + roll(8, rng)
  const shown = Array.from({ length: count }, (_, index) => start + nextStep * index)
  const answer = start + nextStep * count
  const distractors = [answer + nextStep, answer - sign, answer + sign * 2, answer - nextStep]
    .filter((n) => n !== answer)
    .map(String)
  const verb = nextStep > 0 ? "adds" : "subtracts"
  const mark = nextStep > 0 ? "+" : "−"
  return withAnswer(
    question,
    `What is the next term? ${shown.join(", ")}, ?`,
    String(answer),
    distractors,
    `Each step ${verb} ${magnitude}. ${shown[shown.length - 1]} ${mark} ${magnitude} = ${answer}.`,
    rng,
  )
}

function varyRatio(question: Question, rng: () => number) {
  const terms = termList(question.prompt)
  if (!terms || terms.some((n) => n === 0)) return null
  const multiply = terms[1] / terms[0]
  const growing =
    Number.isInteger(multiply) &&
    multiply >= 2 &&
    terms.every((n, index) => index === 0 || n === terms[index - 1] * multiply)
  if (growing) {
    const factor = multiply
    let value = 2 + roll(4, rng)
    const shown = [value]
    for (let i = 1; i < terms.length; i += 1) {
      value *= factor
      shown.push(value)
    }
    const answer = value * factor
    if (answer > 4000) return null
    return withAnswer(
      question,
      `What is the next term? ${shown.join(", ")}, ?`,
      String(answer),
      [String(answer * factor), String(answer + factor), String(answer - factor), String(value + factor)],
      `Each term is multiplied by ${factor}. ${value} × ${factor} = ${answer}.`,
      rng,
    )
  }
  const divisor = terms[0] / terms[1]
  const shrinking =
    Number.isInteger(divisor) &&
    divisor >= 2 &&
    terms.every((n, index) => index === 0 || terms[index - 1] / n === divisor)
  if (!shrinking) return null
  let small = 1 + roll(4, rng)
  const chain = [small]
  for (let i = 0; i < terms.length; i += 1) {
    small *= divisor
    chain.push(small)
  }
  const shown = chain.slice().reverse().slice(0, -1)
  const next = chain[0]
  return withAnswer(
    question,
    `What is the next term? ${shown.join(", ")}, ?`,
    String(next),
    [String(next * divisor), String(Math.max(0, next - 1)), String(shown[shown.length - 1] - divisor), String(next + divisor)],
    `Each term is divided by ${divisor}. ${shown[shown.length - 1]} ÷ ${divisor} = ${next}.`,
    rng,
  )
}

function varyLetters(question: Question, rng: () => number) {
  const letters = letterList(question.prompt)
  if (!letters) return null
  const codes = letters.map((letter) => letter.charCodeAt(0) - 64)
  const gaps = codes.slice(1).map((n, index) => n - codes[index])
  const step = gaps[0]
  if (step === 0 || gaps.some((gap) => gap !== step)) return null
  const starts: number[] = []
  for (let start = 1; start <= 26; start += 1) {
    const end = start + step * letters.length
    if (end >= 1 && end <= 26) starts.push(start)
  }
  if (starts.length === 0) return null
  const start = starts[roll(starts.length, rng)]
  const shown = Array.from({ length: letters.length }, (_, index) =>
    letterAt(start + step * index),
  )
  const answerCode = start + step * letters.length
  const answer = letterAt(answerCode)
  const distractors = [1, -1, 2, -2]
    .map((delta) => answerCode + delta)
    .filter((n) => n >= 1 && n <= 26 && n !== answerCode)
    .map(letterAt)
  const direction = step > 0 ? "forward" : "back"
  return withAnswer(
    question,
    `What letter comes next? ${shown.join(", ")}, ?`,
    answer,
    distractors,
    `Each letter moves ${Math.abs(step)} ${direction}. ${shown[shown.length - 1]} lands on ${answer}.`,
    rng,
  )
}

export function varyQuestion(question: Question, rng: () => number = Math.random) {
  if (question.kind !== "sequence") return question
  return (
    varyArithmetic(question, rng) ??
    varyRatio(question, rng) ??
    varyLetters(question, rng) ??
    question
  )
}
