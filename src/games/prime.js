import runGame from "../index.js";

const DESCRIPTION =
  'Responde "yes" si el número dado es primo. De lo contrario, responde "no".';
const MIN_NUMBER = 1;
const MAX_NUMBER = 100;
const SMALLEST_PRIME = 2;

const getRandomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const isPrime = (number) => {
  if (number < SMALLEST_PRIME) {
    return false;
  }

  for (
    let divisor = SMALLEST_PRIME;
    divisor * divisor <= number;
    divisor += 1
  ) {
    if (number % divisor === 0) {
      return false;
    }
  }

  return true;
};

const generateRound = () => {
  const number = getRandomInt(MIN_NUMBER, MAX_NUMBER);
  const question = String(number);
  const correctAnswer = isPrime(number) ? "yes" : "no";

  return { question, correctAnswer };
};

export default function playPrimeGame() {
  runGame(DESCRIPTION, generateRound);
}
