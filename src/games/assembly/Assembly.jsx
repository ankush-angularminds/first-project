import LetterElements from "./LetterElements";
import Language from "./Language";
import { languages } from "./languages";
import { useState } from "react";
import { clsx } from "clsx";
import Confetti from "react-confetti";
import { getFarewellText, getRandomWord } from "./Utils";

export default function Assembly() {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [guessedLettersMap, setGuessedLettersMap] = useState(new Map());
  const [currentWord, setCurrentWord] = useState(getRandomWord());
  const numGuessesLeft = languages.length - 1;
  const wrongGuessesArray = guessedLetters?.filter(
    (guessedLetter) =>
      !currentWord
        ?.toLocaleUpperCase()
        ?.includes(guessedLetter?.toLocaleUpperCase())
  );
  const isGameLost = wrongGuessesArray?.length >= numGuessesLeft;
  const isGameWon = currentWord
    ?.split("")
    ?.every((letter) => guessedLetters.includes(letter.toLocaleUpperCase()));

  const gameOver = isGameWon || isGameLost;
  const lastGuessLetter =
    guessedLetters[guessedLetters.length - 1]?.toLocaleUpperCase();
  const lastGuessIncorrect =
    lastGuessLetter &&
    !currentWord.toLocaleUpperCase().includes(lastGuessLetter);

  function addGuessedLetter(letter) {
    if (guessedLettersMap.has(letter)) {
      return;
    }

    setGuessedLettersMap((prevLetters) =>
      new Set(prevLetters).add(letter, true)
    );
    setGuessedLetters((previousLetters) => [
      ...previousLetters,
      letter.toLocaleUpperCase(),
    ]);
  }

  function newGame() {
    setGuessedLetters([]);
    setGuessedLettersMap(new Map());
    setCurrentWord(getRandomWord());
  }

  const keyboardElements = alphabet.split("").map((letter) => {
    const isGuessedLetter = guessedLettersMap.has(letter);
    const includesInCurrentWord = currentWord
      ?.toLocaleUpperCase()
      .includes(letter?.toLocaleUpperCase());
    const isCorrectLetter = isGuessedLetter && includesInCurrentWord;

    return (
      <button
        key={letter}
        className={clsx(
          "key",
          isGuessedLetter
            ? isCorrectLetter
              ? "valid-key"
              : "invalid-key"
            : null
        )}
        aria-disabled={isGuessedLetter || gameOver}
        aria-label={`Letter ${letter}`}
        disabled={isGuessedLetter || gameOver}
        onClick={() => addGuessedLetter(letter)}
      >
        {letter.toLocaleUpperCase()}
      </button>
    );
  });

  return (
    <>
      {isGameWon && <Confetti recycle={false} numberOfPieces={1000} />}
      <section className="assembly">
        <header>
          <h1>Assembly: Endgame</h1>
          <p>
            Guess the word within {languages.length - 1} attempts to keep the
            programming world safe from Assembly!
          </p>
        </header>

        <section
          className={clsx("game-status", {
            "game-won": gameOver && isGameWon,
            "game-over": gameOver && isGameLost,
            "farewell-language": !gameOver && lastGuessIncorrect,
          })}
          id="game-won"
          aria-atomic="true"
          role="status"
          aria-live="polite"
        >
          {gameOver ? (
            isGameWon ? (
              <>
                <h2>You Win!</h2>
                <p>Well done 🎉</p>
              </>
            ) : (
              <>
                <h2>Game Over!</h2>
                <p>You lose! Better start learning Assembly 😭</p>
              </>
            )
          ) : lastGuessIncorrect ? (
            <>
              <p>
                {getFarewellText(
                  languages[wrongGuessesArray?.length - 1]?.name
                )}{" "}
                🫡
              </p>
            </>
          ) : null}
        </section>

        <section className="language-chips">
          <ul>
            {languages?.map((language, index) => (
              <Language
                key={language.id}
                {...language}
                eliminated={index < wrongGuessesArray.length}
              />
            ))}
          </ul>
        </section>

        <section className="current-word">
          <LetterElements
            currentWord={currentWord}
            guessedLetters={guessedLetters}
            gameOver={gameOver}
          />
        </section>

        <section className="sr-only" aria-live="polite" role="status">
          <p>
            {currentWord.includes(lastGuessLetter)
              ? `Correct! The letter ${lastGuessLetter} is in the word.`
              : `Sorry, the letter ${lastGuessLetter} is not in the word.`}
            You have {numGuessesLeft - wrongGuessesArray.length} attempts left.
          </p>
          <p>
            Current word:{" "}
            {currentWord
              .split("")
              .map((letter) =>
                guessedLetters.includes(letter) ? letter + "." : "blank."
              )
              .join(" ")}
          </p>
        </section>

        <section className="keyboard">{keyboardElements}</section>

        {gameOver && (
          <button className="new-game" onClick={newGame}>
            New Game
          </button>
        )}
      </section>
    </>
  );
}
