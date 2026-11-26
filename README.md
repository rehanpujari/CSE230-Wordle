# Wordle Clone (React + Vite)

    npm install
    npm run dev

## Structure
- `src/App.jsx` – central state: solutionWord, currentGuess, pastGuesses, gameStatus
- `src/components/` – GameBoard, Row, Tile, Keyboard, Modal
- `src/utils/evaluate.js` – two-pass green/yellow/gray evaluation (handles duplicate letters)
- `src/utils/words.js` – solution word list
- `src/hooks/useKeyboard.js` – physical keydown listener (cleaned up on unmount)
