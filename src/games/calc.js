import runGame from "../index.js";
import getRandomInt from "../utils.js";

const DESCRIPTION = "¿Cuál es el resultado de la expresión?";
const MIN_NUMBER = 1;
const MAX_NUMBER = 25;

const OPERATIONS = {
  "+": (firstNumber, secondNumber) => firstNumber + secondNumber,
  "-": (firstNumber, secondNumber) => firstNumber - secondNumber,
  "*": (firstNumber, secondNumber) => firstNumber * secondNumber,
};

const OPERATORS = Object.keys(OPERATIONS);

const generateRound = () => {
  const firstNumber = getRandomInt(MIN_NUMBER, MAX_NUMBER);
  const secondNumber = getRandomInt(MIN_NUMBER, MAX_NUMBER);
  const operator = OPERATORS[getRandomInt(0, OPERATORS.length - 1)];
  const calculate = OPERATIONS[operator];
  const question = `${firstNumber} ${operator} ${secondNumber}`;
  const correctAnswer = String(calculate(firstNumber, secondNumber));

  return { question, correctAnswer };
};

export default function playCalcGame() {
  runGame(DESCRIPTION, generateRound);
}
