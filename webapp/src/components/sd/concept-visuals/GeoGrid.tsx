import { useState } from "react";
import { VisualFrame } from "./shared";

const COLS = 8;
const ROWS = 6;
// Driver positions as [col, row] — fixed so the picture is deterministic.
const DRIVERS: [number, number][] = [
  [0, 0], [1, 3], [2, 1], [2, 2], [3, 4], [4, 1], [4, 2], [4, 3], [5, 0], [5, 5],
  [6, 2], [6, 4], [7, 1], [1, 5], [3, 0], [7, 5], [0, 3], [5, 3],
];

export default function GeoGrid() {
  const [rider, setRider] = useState<[number, number]>([3, 2]);
  const near = (col: number, row: number) => Math.abs(col - rider[0]) <= 1 && Math.abs(row - rider[1]) <= 1;
  const candidates = DRIVERS.filter(([col, row]) => near(col, row)).length;
  const cellsSearched = Array.from({ length: COLS * ROWS }).filter((_, i) =>
    near(i % COLS, Math.floor(i / COLS)),
  ).length;

  return (
    <VisualFrame
      title="Try it: move the rider"
      hint="The city is split into cells. Click a cell to move the rider; matching only looks in that cell and its neighbours."
    >
      <div className="sd-geo" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }} role="group" aria-label="City grid">
        {Array.from({ length: COLS * ROWS }, (_, i) => {
          const col = i % COLS;
          const row = Math.floor(i / COLS);
          const isRider = rider[0] === col && rider[1] === row;
          const drivers = DRIVERS.filter(([driverCol, driverRow]) => driverCol === col && driverRow === row).length;
          return (
            <button
              key={i}
              type="button"
              onClick={() => setRider([col, row])}
              aria-label={`Cell ${col},${row}${drivers ? `, ${drivers} driver` : ""}${isRider ? ", rider here" : ""}`}
              className={`sd-geo__cell ${near(col, row) ? "is-near" : ""} ${isRider ? "is-rider" : ""}`}
            >
              {isRider ? "🧍" : drivers ? "🚗" : ""}
            </button>
          );
        })}
      </div>
      <p className="sd-visual__note" aria-live="polite">
        Searched <b>{cellsSearched}</b> of {COLS * ROWS} cells and checked <b>{candidates}</b> of {DRIVERS.length}{" "}
        drivers. Those few candidates are then ranked by real road ETA.
      </p>
    </VisualFrame>
  );
}
