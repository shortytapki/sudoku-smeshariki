import { defineStore } from "pinia";
import type { Board } from "../types/sudoku";
import type { Difficulty } from "../engine/types";
import { boardToMatrix, matrixToBoard } from "../engine/mappers";
import { solve } from "../engine/solver";
import { generatePuzzle } from "../engine/generator";

function createEmptyBoard(): Board {
  return Array.from({ length: 9 }, (_, row) =>
    Array.from({ length: 9 }, (_, col) => ({
      row,
      col,
      value: null,
      fixed: false,
      notes: [],
      invalid: false,
    })),
  );
}

export const useSudokuStore = defineStore("sudoku", {
  state: () => ({
    board: createEmptyBoard(),
    selectedCell: null as { row: number; col: number } | null,
  }),

  actions: {
    selectCell(row: number, col: number) {
      this.selectedCell = { row, col };
    },

    setValue(value: number) {
      if (!this.selectedCell) return;

      const { row, col } = this.selectedCell;

      const cell = this.board[row][col];

      if (cell.fixed) return;

      cell.value = value;
    },

    clearCell() {
      if (!this.selectedCell) return;

      const { row, col } = this.selectedCell;

      this.board[row][col].value = null;
    },

    solveCurrentBoard() {
      const matrix = boardToMatrix(this.board);
      solve(matrix);
    },

    dropCell() {
      this.selectedCell = null;
    },

    generateGame(difficulty: Difficulty) {
      const matrix = generatePuzzle(difficulty);

      this.board = matrixToBoard(matrix);
    },
  },
});
