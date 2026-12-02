import readlineSync from "readline-sync";
import greetUser from "./cli.js";

const ROUNDS_TO_WIN = 3;

export default function runGame(description, generateRound) {
  const name = greetUser();
  console.log(description);

  for (let round = 0; round < ROUNDS_TO_WIN; round += 1) {
    const { question, correctAnswer } = generateRound();
    console.log(`Pregunta: ${question}`);
    const userAnswer = readlineSync.question("Tu respuesta: ").trim();

    if (userAnswer !== correctAnswer) {
      console.log(
        `'${userAnswer}' es una respuesta incorrecta ;(. La respuesta correcta era '${correctAnswer}'.`,
      );
      console.log(`¡Intentémoslo de nuevo, ${name}!`);
      return;
    }

    console.log("¡Correcto!");
  }

  console.log(`¡Felicidades, ${name}!`);
}
