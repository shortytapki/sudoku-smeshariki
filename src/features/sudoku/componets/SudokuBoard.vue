<script setup lang="ts">
import { computed } from "vue";
import { useSudokuStore } from "../stores/sudoku.store";
import SudokuCell from "./SudokuCell.vue";

const store = useSudokuStore();

const flatBoard = computed(() => store.board.flat());

store.generateGame("easy");
</script>

<template>
  <div class="board">
    <SudokuCell
      v-for="cell in flatBoard"
      :key="`${cell.row}-${cell.col}`"
      :cell="cell"
    />
  </div>
</template>

<style scoped>
.board {
  display: grid;
  grid-template-columns: repeat(9, auto);
  gap: var(--gap);
  width: 100%;
  margin: 0 auto;
}
</style>
