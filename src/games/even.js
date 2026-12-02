import runGame from "../index.js";
import getRandomInt from "../utils.js";

const DESCRIPTION =
  'Responde "yes" si el número es par, de lo contrario responde "no".';
const MIN_NUMBER = 1;
const MAX_NUMBER = 100;

const isEven = (number) => number % 2 === 0;

const generateRound = () => {
  const number = getRandomInt(MIN_NUMBER, MAX_NUMBER);
  const question = String(number);
  const correctAnswer = isEven(number) ? "yes" : "no";

  return { question, correctAnswer };
};

export default function playEvenGame() {
  runGame(DESCRIPTION, generateRound);
}
