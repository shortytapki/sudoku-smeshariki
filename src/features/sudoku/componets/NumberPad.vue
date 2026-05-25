<script setup lang="ts">
import { mapValuesToAssets } from "../engine/mappers";
import { useSudokuStore } from "../stores/sudoku.store";

const store = useSudokuStore();

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const onPadClick = (num: number) => {
  store.setValue(num);
  store.dropCell();
};
</script>

<template>
  <div class="pad">
    <button
      v-for="number in numbers"
      :key="number"
      class="button"
      @click="() => onPadClick(number)"
    >
      <img class="img" :src="mapValuesToAssets[number]" alt="" />
    </button>

    <button @click="store.clearCell()" class="button">Clear</button>
  </div>
</template>

<style scoped>
.pad {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: var(--gap);
  margin-top: 24px;
  max-width: 420px;
}

.button {
  background-color: var(--bg-cell);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--cell-size);
  height: var(--cell-size);
  color: black;
}

.img {
  width: 80%;
  height: 80%;
  border-radius: 50%;
  object-fit: cover;
  object-position: center;
}
</style>
