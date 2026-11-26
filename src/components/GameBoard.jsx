import Row from "./Row.jsx";
import { evaluateGuess } from "../utils/evaluate.js";
import { MAX_GUESSES } from "../utils/words.js";

export default function GameBoard({ pastGuesses, currentGuess, solutionWord, gameStatus, shake }) {
  const rows = [];
  for (let r = 0; r < MAX_GUESSES; r++) {
    if (r < pastGuesses.length) {
      const g = pastGuesses[r];
      rows.push(<Row key={r} letters={g} statuses={evaluateGuess(g, solutionWord)} />);
    } else if (r === pastGuesses.length && gameStatus === "IN_PROGRESS") {
      rows.push(<Row key={r} letters={currentGuess} shake={shake} />);
    } else {
      rows.push(<Row key={r} />);
    }
  }
  return (
    <div className="board" role="grid" aria-label="Game board">
      {rows}
    </div>
  );
}
