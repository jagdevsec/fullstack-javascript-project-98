import runGame from "../index.js";

const DESCRIPTION = "Encuentra el máximo común divisor de los números dados.";
const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const getRandomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const getGcd = (firstNumber, secondNumber) => {
  let a = Math.abs(firstNumber);
  let b = Math.abs(secondNumber);

  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }

  return a;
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
