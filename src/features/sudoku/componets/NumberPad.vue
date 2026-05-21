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
      @click="() => onPadClick(number)"
    >
      <img class="img" :src="mapValuesToAssets[number]" alt="" />
    </button>

    <button @click="store.clearCell()">Clear</button>
  </div>
</template>

<style scoped>
.pad {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
  margin-top: 24px;
}

.img {
  width: 36px;
  height: 36px;
  border-radius: 50%;
}
</style>
