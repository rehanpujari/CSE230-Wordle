import { useState, useCallback, useMemo, useEffect } from "react";
import GameBoard from "./components/GameBoard.jsx";
import Keyboard from "./components/Keyboard.jsx";
import Modal from "./components/Modal.jsx";
import useKeyboard from "./hooks/useKeyboard.js";
import { buildKeyStatuses } from "./utils/evaluate.js";
import { pickWord, WORD_LENGTH, MAX_GUESSES } from "./utils/words.js";

export default function App() {
  const [solutionWord, setSolutionWord] = useState(pickWord);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS"); // IN_PROGRESS | WON | LOST
  const [message, setMessage] = useState("");
  const [shake, setShake] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Show the end screen shortly after the last row flips, so the colors are seen first
  useEffect(() => {
    if (gameStatus === "IN_PROGRESS") {
      setShowModal(false);
      return;
    }
    const id = setTimeout(() => setShowModal(true), 1500);
    return () => clearTimeout(id);
  }, [gameStatus]);

  const keyStatuses = useMemo(
    () => buildKeyStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord]
  );

  const flash = (text) => {
    setMessage(text);
    setShake(true);
    setTimeout(() => setShake(false), 400);
    setTimeout(() => setMessage(""), 1600);
  };

  const handleKey = useCallback(
    (key) => {
      if (gameStatus !== "IN_PROGRESS") return; // halt input after win/loss

      if (key === "BACKSPACE") {
        setCurrentGuess((g) => g.slice(0, -1));
      } else if (key === "ENTER") {
        if (currentGuess.length < WORD_LENGTH) {
          flash("Not enough letters");
          return;
        }
        const updated = [...pastGuesses, currentGuess];
        setPastGuesses(updated);
        setCurrentGuess("");
        if (currentGuess === solutionWord) setGameStatus("WON");
        else if (updated.length >= MAX_GUESSES) setGameStatus("LOST");
      } else if (/^[A-Z]$/.test(key)) {
        setCurrentGuess((g) => (g.length < WORD_LENGTH ? g + key : g));
      }
    },
    [gameStatus, currentGuess, pastGuesses, solutionWord]
  );

  useKeyboard(handleKey);

  const restart = () => {
    setSolutionWord(pickWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setGameStatus("IN_PROGRESS");
    setMessage("");
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Wordle</h1>
        <p>Guess the five-letter word in six tries.</p>
      </header>

      <div className="toast" aria-live="polite">
        {gameStatus === "WON" ? "You got it!" : gameStatus === "LOST" ? `The word was ${solutionWord}` : message}
      </div>

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
        gameStatus={gameStatus}
        shake={shake}
      />

      <Keyboard keyStatuses={keyStatuses} onKey={handleKey} disabled={gameStatus !== "IN_PROGRESS"} />

      {showModal && (
        <Modal
          gameStatus={gameStatus}
          solutionWord={solutionWord}
          guesses={pastGuesses.length}
          onRestart={restart}
        />
      )}
    </div>
  );
}
