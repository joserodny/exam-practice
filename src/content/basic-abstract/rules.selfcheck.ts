import {
  altSteps,
  doublePlusChain,
  endPairs,
  factorialGrow,
  letterPairs,
  nextGapRun,
  nextProduct,
  nextQuotient,
  nextSumPair,
  nthTerm,
  series,
  square,
  walkLetters,
} from "./rules"

function assert(cond: boolean, message: string) {
  if (!cond) throw new Error(message)
}

assert(nthTerm(4, 4, 5) === 20, "add 4")
assert(series(4, 4, 5).join() === "4,8,12,16,20", "add series")
assert(nthTerm(9, -2, 5) === 1, "subtract 2")
assert(nthTerm(15, 3, 5) === 27, "add 3")
assert(square(6) === 36, "square")
assert(nextGapRun([3, 4, 6, 9, 13]) === 18, "gaps 1-4")
assert(walkLetters("C", [3, 3, 3, 3]).join() === "C,F,I,L,O", "letters +3")
assert(walkLetters("M", [-1, -1, -1, -1]).at(-1) === "I", "letters -1")
assert(walkLetters("B", [2, 2, 2, 2]).at(-1) === "J", "letters +2")
assert(walkLetters("A", [1, 2, 3, 4, 5]).at(-1) === "P", "letters growing")
assert(endPairs(5).at(-1) === "VE", "end pairs")
assert(nthTerm(6, 7, 5) === 34, "add 7")
assert(nthTerm(50, -5, 5) === 30, "subtract 5")
assert(nthTerm(8, 3, 5) === 20, "add 3 from 8")
assert(nextSumPair([2, 5, 7, 12, 19]) === 31, "sum pair")
assert(nextGapRun([4, 5, 7, 10, 14]) === 19, "gaps from 4")
assert(nextProduct(24, 2) === 48, "double")
assert(nextQuotient(3, 3) === 1, "divide")
assert(nextProduct(54, 3) === 162, "triple")
assert(nthTerm(7, 7, 5) === 35, "sevens")
assert(letterPairs(1, 5).at(-1) === "IJ", "pairs")
assert(doublePlusChain(1, 5).at(-1) === 63, "double plus")
assert(walkLetters("D", [2, 3, 4, 5, 6]).at(-1) === "X", "D walk")
assert(nextGapRun([2, 6, 12, 20, 30]) === 42, "even gaps")
assert(factorialGrow(6).join() === "1,2,6,24,120,720", "factorial grow")
assert(
  altSteps(1, (n) => n + 3, (n) => n - 1, 7).join() === "1,4,3,6,5,8,7",
  "alt +3 -1",
)
assert(
  altSteps(2, (n) => n + 1, (n) => n * 2, 7).join() === "2,3,6,7,14,15,30",
  "alt +1 *2",
)
assert(walkLetters("A", [2, 3, 4, 5, 6]).at(-1) === "U", "A walk")
assert(walkLetters("Z", [-1, -2, -3, -4, -5]).at(-1) === "K", "Z walk")
assert(doublePlusChain(4, 4).at(-1) === 79, "double plus from 4")
assert(walkLetters("A", [1, 2, 3, 4]).at(-1) === "K", "lesson letter")
assert(nextGapRun([4, 7, 11, 16]) === 22, "lesson arithmetic")

console.log("abstract rules ok")
