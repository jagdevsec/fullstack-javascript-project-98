import runGame from "../index.js";

const DESCRIPTION = "¿Qué número falta en la progresión?";
const PROGRESSION_LENGTH = 10;
const MIN_START = 1;
const MAX_START = 30;
const MIN_STEP = 1;
const MAX_STEP = 10;

const getRandomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const buildProgression = (start, step, length) => {
  const progression = [];

  for (let index = 0; index < length; index += 1) {
    progression.push(start + index * step);
  }

  return progression;
};

const generateRound = () => {
  const start = getRandomInt(MIN_START, MAX_START);
  const step = getRandomInt(MIN_STEP, MAX_STEP);
  const progression = buildProgression(start, step, PROGRESSION_LENGTH);
  const hiddenIndex = getRandomInt(0, progression.length - 1);
  const correctAnswer = String(progression[hiddenIndex]);

  const hiddenProgression = progression.map((value, index) =>
    index === hiddenIndex ? ".." : String(value),
  );

  return {
    question: hiddenProgression.join(" "),
    correctAnswer,
  };
};

export default function playProgressionGame() {
  runGame(DESCRIPTION, generateRound);
}
