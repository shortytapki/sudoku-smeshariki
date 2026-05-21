import type { Difficulty, SudokuMatrix } from "./types";
import { removeCells, solve } from "./solver";
import { CELLS_TO_REMOVE } from "./difficulty";

export function createEmptyMatrix(): SudokuMatrix {
  return Array.from({ length: 9 }, () => Array(9).fill(0));
}

export function generateSolvedBoard() {
  const board = createEmptyMatrix();

  solve(board);

  return board;
}

export function generatePuzzle(difficulty: Difficulty) {
  const board = generateSolvedBoard();

  removeCells(board, CELLS_TO_REMOVE[difficulty]);

  return board;
}
