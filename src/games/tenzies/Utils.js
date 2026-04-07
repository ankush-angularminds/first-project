function randomNumber() {
  return Math.floor(Math.random() * 6);
}

export function generateAllNewDice() {
  return new Array(10).fill(0).map(() => randomNumber());
}
