import runGame from "../index.js";
import getRandomInt from "../utils.js";

const DESCRIPTION = "Encuentra el máximo común divisor de los números dados.";
const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const getGcd = (firstNumber, secondNumber) => {
  let dividend = Math.abs(firstNumber);
  let divisor = Math.abs(secondNumber);

  while (divisor !== 0) {
    const remainder = dividend % divisor;
    dividend = divisor;
    divisor = remainder;
  }

  return dividend;
};

const generateRound = () => {
  const firstNumber = getRandomInt(MIN_NUMBER, MAX_NUMBER);
  const secondNumber = getRandomInt(MIN_NUMBER, MAX_NUMBER);
  const question = `${firstNumber} ${secondNumber}`;
  const correctAnswer = String(getGcd(firstNumber, secondNumber));

  return { question, correctAnswer };
};

export default function playGcdGame() {
  runGame(DESCRIPTION, generateRound);
}
