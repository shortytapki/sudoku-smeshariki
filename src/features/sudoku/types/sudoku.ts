export interface Cell {
  row: number;
  col: number;
  value: number | null;
  fixed: boolean;
  notes: number[];
  invalid: boolean;
}

export type Board = Cell[][];

export type Difficulty = "easy" | "medium" | "hard" | "expert";
