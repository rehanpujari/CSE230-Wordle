export default function Tile({ letter = "", status = "", filled = false, index = 0 }) {
  const cls = ["tile", status && `tile--${status}`, !status && filled && "tile--filled"]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls} style={{ "--i": index }} role="gridcell">
      {letter}
    </div>
  );
}
