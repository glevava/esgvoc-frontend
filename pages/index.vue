<script setup lang="ts">
import { provide, ref } from "vue";
import type { GraphInstance } from "~/shared/types";

const graph = ref<GraphInstance | null>(null);

function onGraphLoaded(g: GraphInstance) {
  graph.value = markRaw(g);
}

provide("graph", readonly(graph));
</script>

<template>
  <div id="content">
    <FilterPanel />
    <div id="graphContainer">
      <ConceptsGraph
        style="position: absolute; width: 100%; height: 100%"
        @graph-loaded="onGraphLoaded"
      />
      <SidePanel style="position: relative" />
    </div>
  </div>
</template>

<style scoped>
#content {
  display: flex;
  flex-direction: column;
  flex: 1;
}

#graphContainer {
  display: flex;
  position: relative;
  flex: 1;
  overflow: hidden;
}
</style>
