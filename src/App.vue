<script setup lang="ts">
import SudokuBoard from "./features/sudoku/componets/SudokuBoard.vue";
import NumberPad from "./features/sudoku/componets/NumberPad.vue";
</script>

<template>
  <main class="container">
    <h1>Sudoku</h1>

    <SudokuBoard />

    <NumberPad />
  </main>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px;
}
</style>
