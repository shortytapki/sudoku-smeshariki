import type { Board } from "../types/sudoku";
import type { SudokuMatrix } from "./types";

export function boardToMatrix(board: Board): SudokuMatrix {
  return board.map((row) => row.map((cell) => cell.value ?? 0));
}

export function matrixToBoard(matrix: SudokuMatrix): Board {
  return matrix.map((row, rowIndex) =>
    row.map((value, colIndex) => ({
      row: rowIndex,
      col: colIndex,

      value: value === 0 ? null : value,

      fixed: value !== 0,

      notes: [],

      invalid: false,
    })),
  );
}

export const mapValuesToAssets: Record<number, string> = {
  1: "/assets/krosh.webp",
  2: "/assets/ezhik.webp",
  3: "/assets/nusha.webp",
  4: "/assets/barash.webp",
  5: "/assets/losyash.webp",
  6: "/assets/pin.webp",
  7: "/assets/kopatych.webp",
  8: "/assets/sova.webp",
  9: "/assets/karych.webp",
};
