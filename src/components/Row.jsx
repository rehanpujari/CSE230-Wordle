import Tile from "./Tile.jsx";
import { WORD_LENGTH } from "../utils/words.js";

export default function Row({ letters = "", statuses = [], shake = false }) {
  return (
    <div className={`row${shake ? " row--shake" : ""}`} role="row">
      {Array.from({ length: WORD_LENGTH }, (_, i) => (
        <Tile
          key={i}
          index={i}
          letter={letters[i] || ""}
          status={statuses[i] || ""}
          filled={Boolean(letters[i])}
        />
      ))}
    </div>
  );
}
