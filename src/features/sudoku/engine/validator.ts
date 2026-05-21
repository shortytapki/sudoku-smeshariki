import type { SudokuMatrix } from "./types";

export function isValid(
  board: SudokuMatrix,
  row: number,
  col: number,
  value: number,
): boolean {
  // row
  for (let i = 0; i < 9; i++) {
    if (i !== col && board[row][i] === value) {
      return false;
    }
  }

  // column
  for (let i = 0; i < 9; i++) {
    if (i !== row && board[i][col] === value) {
      return false;
    }
  }

  // box
  const startRow = Math.floor(row / 3) * 3;

  const startCol = Math.floor(col / 3) * 3;

  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      if ((r !== row || c !== col) && board[r][c] === value) {
        return false;
      }
    }
  }

  return true;
}
