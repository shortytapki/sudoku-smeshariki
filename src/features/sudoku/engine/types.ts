import { CELLS_TO_REMOVE } from "./difficulty";

export type SudokuMatrix = number[][];

export type Difficulty = keyof typeof CELLS_TO_REMOVE;
