import { varyQuestion } from "./vary-question"
import type { Question } from "./types"

function assert(cond: boolean, message: string) {
  if (!cond) throw new Error(message)
}

function sample(prompt: string): Question {
  return {
    id: "sample",
    moduleId: "basic-abstract",
    topic: "number sequences",
    difficulty: "beginner",
    kind: "sequence",
    prompt,
    choices: [
      { id: "a", text: "0" },
      { id: "b", text: "1" },
      { id: "c", text: "2" },
      { id: "d", text: "3" },
    ],
    correctChoiceId: "a",
    explanation: "original",
    hint: "hint",
  }
}

function correctText(question: Question) {
  return question.choices.find((choice) => choice.id === question.correctChoiceId)?.text
}

let n = 0
const rng = () => {
  n += 1
  return ((n * 17) % 100) / 100
}

for (let i = 0; i < 30; i += 1) {
  const varied = varyQuestion(sample("What is the next term? 4, 8, 12, 16, ?"), rng)
  const terms = varied.prompt
    .replace("What is the next term? ", "")
    .replace(", ?", "")
    .split(", ")
    .map(Number)
  const step = terms[1] - terms[0]
  assert(terms.every((term, index) => index === 0 || term - terms[index - 1] === step), "gap")
  const answer = terms[terms.length - 1] + step
  assert(correctText(varied) === String(answer), "arithmetic key")
  assert(varied.explanation.includes(String(answer)), "arithmetic explanation")
}

for (let i = 0; i < 20; i += 1) {
  const varied = varyQuestion(sample("What is the next term? 3, 6, 12, 24, ?"), rng)
  const terms = varied.prompt
    .replace("What is the next term? ", "")
    .replace(", ?", "")
    .split(", ")
    .map(Number)
  assert(terms.every((term, index) => index === 0 || term === terms[index - 1] * 2), "double")
  assert(correctText(varied) === String(terms[terms.length - 1] * 2), "double key")
}

for (let i = 0; i < 20; i += 1) {
  const varied = varyQuestion(sample("What letter comes next? C, F, I, L, ?"), rng)
  const letters = varied.prompt
    .replace("What letter comes next? ", "")
    .replace(", ?", "")
    .split(", ")
  const codes = letters.map((letter) => letter.charCodeAt(0))
  const step = codes[1] - codes[0]
  assert(codes.every((code, index) => index === 0 || code - codes[index - 1] === step), "letters")
  const answer = String.fromCharCode(codes[codes.length - 1] + step)
  assert(correctText(varied) === answer, "letter key")
}

for (let i = 0; i < 15; i += 1) {
  const varied = varyQuestion(sample("What is the next term? 81, 27, 9, 3, ?"), rng)
  const terms = varied.prompt
    .replace("What is the next term? ", "")
    .replace(", ?", "")
    .split(", ")
    .map(Number)
  assert(terms.every((term, index) => index === 0 || terms[index - 1] / term === 3), "divide")
  assert(correctText(varied) === String(terms[terms.length - 1] / 3), "divide key")
}

const fixed = varyQuestion(sample("What is the next term? 1, 4, 9, 16, 25, ?"), rng)
assert(fixed.prompt.includes("1, 4, 9, 16, 25"), "squares stay")

console.log("vary-question selfcheck ok")
