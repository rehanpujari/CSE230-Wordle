const LAYOUT = [
  ["Q","W","E","R","T","Y","U","I","O","P"],
  ["A","S","D","F","G","H","J","K","L"],
  ["ENTER","Z","X","C","V","B","N","M","BACKSPACE"],
];

export default function Keyboard({ keyStatuses, onKey, disabled }) {
  return (
    <div className="keyboard">
      {LAYOUT.map((row, i) => (
        <div className="keyboard__row" key={i}>
          {row.map((k) => {
            const wide = k === "ENTER" || k === "BACKSPACE";
            const status = keyStatuses[k];
            const cls = ["key", wide && "key--wide", status && `key--${status}`]
              .filter(Boolean)
              .join(" ");
            return (
              <button
                key={k}
                type="button"
                className={cls}
                disabled={disabled}
                onClick={(e) => {
                  onKey(k);
                  e.currentTarget.blur(); // keep Enter key from re-clicking the button
                }}
                aria-label={k === "BACKSPACE" ? "Delete" : k === "ENTER" ? "Submit guess" : k}
              >
                {k === "BACKSPACE" ? "⌫" : k === "ENTER" ? "Enter" : k}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
