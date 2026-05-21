<script setup lang="ts">
import {} from "../engine/generator";
import { useSudokuStore } from "../stores/sudoku.store";
import SudokuCell from "./SudokuCell.vue";

const store = useSudokuStore();

store.generateGame("easy");
</script>

<template>
  <div class="board">
    <div v-for="row in store.board" class="row">
      <SudokuCell
        v-for="cell in row"
        :key="`${cell.row}-${cell.col}`"
        :cell="cell"
      >
        {{ cell.value }}
      </SudokuCell>
    </div>
  </div>
</template>

<style scoped>
.board {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.row {
  display: flex;
  gap: 2px;
}
</style>
