<script setup lang="ts">
import type { PropType } from "vue";
import type { Cell } from "../types/sudoku";
import { useSudokuStore } from "../stores/sudoku.store";
import { storeToRefs } from "pinia";
import { mapValuesToAssets } from "../engine/mappers";

const props = defineProps({
  cell: {
    type: Object as PropType<Cell>,
    required: true,
  },
});

const store = useSudokuStore();

const { selectedCell } = storeToRefs(store);

const { cell } = props;

const onClick = () => {
  if (cell.fixed) return;
  if (
    selectedCell?.value?.row === cell.row &&
    selectedCell.value.col === cell.col
  ) {
    store.dropCell();
    return;
  }
  store.selectCell(cell.row, cell.col);
};
</script>

<template>
  <button
    class="cell"
    :class="{
      fixed: cell.fixed,
      selected:
        cell.col === store.selectedCell?.col &&
        cell.row === store.selectedCell.row,
    }"
    @click="onClick"
  >
    <img
      v-if="cell.value"
      class="img"
      :src="mapValuesToAssets[cell.value]"
      alt=""
    />
  </button>
</template>

<style lang="css" scoped>
.cell {
  width: var(--cell-size);
  height: var(--cell-size);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: var(--border-radius);
  background-color: var(--bg-cell);
  cursor: pointer;
}

.cell:nth-child(3),
.cell:nth-child(6) {
  margin-right: var(--gap);
}

.cell:nth-child(19),
.cell:nth-child(46) {
  margin-bottom: var(--gap);
}

.img {
  width: 80%;
  height: 80%;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
}

.selected {
  background-color: white;
  color: black;
}

.fixed {
  background-color: var(--filled-bg);
}
</style>
