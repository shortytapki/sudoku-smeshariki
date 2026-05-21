import type { SudokuMatrix } from "./types";
import { shuffle } from "./random";
import { isValid } from "./validator";

export function findEmptyCell(matrix: SudokuMatrix): [number, number] | null {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (matrix[row][col] === 0) {
        return [row, col];
      }
    }
  }
  return null;
}

export function solve(matrix: SudokuMatrix): boolean {
  const emptyCell = findEmptyCell(matrix);

  if (!emptyCell) {
    return true;
  }

  const [row, col] = emptyCell;

  const numbers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);

  for (let i = 0; i < numbers.length; i++) {
    if (!isValid(matrix, row, col, numbers[i])) continue;

    matrix[row][col] = numbers[i];

    if (solve(matrix)) {
      return true;
    }

    matrix[row][col] = 0;
  }

  return false;
}

export function createCellPositions() {
  const positions = [];

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      positions.push([row, col]);
    }
  }

  return shuffle(positions);
}

export function removeCells(board: SudokuMatrix, count: number) {
  const positions = createCellPositions();

  for (let i = 0; i < count; i++) {
    const [row, col] = positions[i];

    board[row][col] = 0;
  }
}
