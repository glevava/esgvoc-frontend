<script lang="ts" setup>
import type { TermDescriptor } from "~/shared/types";

const props = defineProps<{
  term: TermDescriptor;
  coordinates: { x: number; y: number };
  active: boolean;
  zoom: number;
}>();
const htmlRef = useTemplateRef<HTMLDivElement>("html");
const zoom = computed(() => props.zoom);
const { width, height } = useElementDimensions(htmlRef, zoom, {
  defaultWidth: 200,
  defaultHeight: 32,
});
</script>

<template>
  <foreignObject
    :data-node-id="term.uid"
    :x="coordinates.x"
    :y="coordinates.y"
    :width="width"
    :height="height"
    :transform="`translate(-${width / 2}, -${height / 2})`"
    :class="{ active: $props.active }"
  >
    <div ref="html" class="termGraphNode">
      <div class="graphNodeTitle">
        <TermTitle :term="term" />
      </div></div
  ></foreignObject>
</template>

<style scoped>
foreignObject {
  pointer-events: none;
}

foreignObject.active {
  filter: drop-shadow(0px 0px 2px rgba(0 0 0 / 0.19));
}

.termGraphNode {
  pointer-events: all;
  display: inline-flex;
  gap: 4px;
  padding-left: 8px;
  padding-right: 8px;
  align-items: center;
  justify-content: center;
  height: 32px;
  border-radius: 4px;
  background-color: white;
  transition: 300ms;
  cursor: pointer;
}
.termGraphNodeDotContainer {
  display: flex;
  gap: 4px;
  align-items: center;
}
.termGraphNodeDotContainer > div {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.active .termGraphNode {
  box-shadow: inset 0px 0px 0px 1px black;
}

.termGraphNode > .graphNodeTitle {
  overflow: hidden;
  text-overflow: ellipsis;
  text-wrap: nowrap;
  font-family: monospace;
  font-size: 14px;
}
.light .termGraphNode {
  opacity: 0;
}
</style>
