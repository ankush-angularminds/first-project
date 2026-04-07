import Die from "./Die";
import { generateAllNewDice } from "./Utils";
import { useState, useRef, useEffect } from "react";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";

export default function Tenzies() {
  const [newDices, setNewDices] = useState(() =>
    generateAllNewDice().map((value) => {
      return { value, isHeld: false, id: nanoid() };
    })
  );

  const [heldValue, setHeldValue] = useState(null);
  const rollDiceBtnRef = useRef(null);
  const isGameWon = newDices.every((dice) => dice.isHeld);

  useEffect(() => {
    if (isGameWon && rollDiceBtnRef.current) {
      rollDiceBtnRef.current.focus();
    }
  }, [isGameWon]);

  function onHoldDice(index) {
    let isHeldValueChanged = false;
    if (heldValue !== newDices[index].value) {
      setHeldValue(newDices[index].value);
      isHeldValueChanged = true;
    }
    setNewDices((prevDices) => {
      return prevDices.map((dice, i) => {
        return index === i
          ? { ...dice, isHeld: !dice.isHeld }
          : isHeldValueChanged
          ? { ...dice, isHeld: false }
          : { ...dice };
      });
    });
  }

  const dices = newDices.map((dice, index) => (
    <Die
      key={dice.id}
      value={dice.value}
      isHeld={dice.isHeld}
      onHoldDice={() => onHoldDice(index)}
    ></Die>
  ));

  function rollDice() {
    if (isGameWon) {
      setNewDices(
        generateAllNewDice().map((value) => {
          return { value, isHeld: false, id: nanoid() };
        })
      );
      setHeldValue(null);
      return;
    }

    const generatedDices = generateAllNewDice();
    setNewDices((prevDices) => {
      return prevDices.map((die, index) => {
        if (!die.isHeld) {
          return {
            ...die,
            value: generatedDices[index],
            isHeld: false,
          };
        }
        return { ...die };
      });
    });
  }

  return (
    <>
      {isGameWon && <Confetti />}
      {/* <div className="sr-only" aria-live="polite">
        {isGameWon && (
          <p>Congratulations! You won! Press "New Game" to start again.</p>
        )}
      </div> */}
      <section className="tenzies">
        <h1 className="title">Tenzies</h1>
        <p className="instructions" aria-description="Game instructions">
          Roll until all dice are the same. Click each die to freeze it at its
          current value between rolls.
        </p>
        <section className="dices">{dices}</section>
        <button ref={rollDiceBtnRef} className="roll-dice" onClick={rollDice}>
          {isGameWon ? "New Game" : "Roll Dice!"}
        </button>
      </section>
    </>
  );
}
