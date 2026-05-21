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
  width: 48px;
  height: 48px;
  font-size: 20px;
}

.img {
  width: 36px;
  height: 36px;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
}

.cell:hover {
  cursor: pointer;
}

.selected {
  background-color: white;
  color: black;
}

.fixed {
  background-color: #3e3e3e;
}
</style>
