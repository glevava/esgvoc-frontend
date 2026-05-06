<script setup lang="ts">
const viewByModeStore = useViewByModeStore();
const { viewByMode } = storeToRefs(viewByModeStore);

const model = computed({
  get() {
    return viewByMode.value;
  },
  set(value: ViewByMode) {
    viewByModeStore.setViewByMode(value);
  },
});
</script>

<template>
  <div class="showBy">
    <p>View by:</p>
    <v-radio-group v-model="model" inline :hide-details="true">
      <v-radio label="Union" value="union" />
      <v-radio label="Intersection" value="intersection" />
    </v-radio-group>
  </div>
</template>

<style scoped>
.showBy {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: right;
}
.v-input {
  flex: 0 auto;
}
</style>
