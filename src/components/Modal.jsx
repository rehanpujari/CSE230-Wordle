export default function Modal({ gameStatus, solutionWord, guesses, onRestart }) {
  const won = gameStatus === "WON";
  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <div className="modal">
        <h2>{won ? "You got it!" : "Out of guesses"}</h2>
        {won ? (
          <p>Solved in {guesses} {guesses === 1 ? "guess" : "guesses"}.</p>
        ) : (
          <p>The word was</p>
        )}
        {!won && <div className="modal__word">{solutionWord}</div>}
        <button className="modal__btn" onClick={onRestart} autoFocus>
          Play again
        </button>
      </div>
    </div>
  );
}
