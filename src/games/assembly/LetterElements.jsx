import { nanoid } from "nanoid";

export default function LetterElements({
  currentWord,
  guessedLetters,
  gameOver,
} = props) {
  const currentWordArray = Array.from(currentWord?.toLocaleUpperCase()) || [];

  return (
    <>
      {currentWordArray.map((wordChar) => {
        const isGuessedLetter = guessedLetters?.includes(
          wordChar?.toLocaleUpperCase()
        );

        return (
          <span
            key={nanoid()}
            className={
              !isGuessedLetter && gameOver
                ? "current-word-char empty-letter"
                : "current-word-char"
            }
          >
            {isGuessedLetter || gameOver ? wordChar : null}
          </span>
        );
      })}
    </>
  );
}
