<script lang="ts" setup>
import { useSelectedProjects } from "~/composables/useSelectedProjects";
import type { AppConfig } from "~/shared/config";
import type { ConceptDescriptor } from "~/shared/types";

const props = defineProps<{
  concept: ConceptDescriptor;
  coordinates: { x: number; y: number };
  active: boolean;
  zoom: number;
}>();
const vocabularyStore = useVocabularyStore();
const { collections } = storeToRefs(vocabularyStore);
const htmlRef = useTemplateRef<HTMLDivElement>("html");
const zoom = computed(() => props.zoom);
const { width, height } = useElementDimensions(htmlRef, zoom, {
  defaultWidth: 200,
  defaultHeight: 200,
});
const { projects: projectsConfig } = inject<AppConfig>("appConfig")!;
const selectedProjects = useSelectedProjects();
const conceptProjects = computed(() =>
  props.concept.projects.filter((p) => selectedProjects.value.includes(p)),
);
</script>

<template>
  <foreignObject
    :data-node-id="concept.id"
    :class="{ active: $props.active }"
    :x="coordinates.x"
    :y="coordinates.y"
    :width="width"
    :height="width"
    :transform="`translate(-${width / 2}, -${height / 2})`"
  >
    <div ref="html" class="conceptGraphNodeContainer">
      <div class="conceptGraphNode">
        <p class="graphNodeTitle">{{ concept.id }}</p>
        <template
          v-for="project in conceptProjects.slice(0, 2)"
          :key="project.id"
        >
          <p
            class="graphNodeProjectTitle"
            :style="{ color: projectsConfig[project].color }"
          >
            {{ collections[concept.id][project] }}
          </p>
        </template>
        <p v-if="conceptProjects.length >= 3">...</p>
      </div>
    </div>
  </foreignObject>
</template>

<style scoped>
foreignObject {
  pointer-events: none;
}

foreignObject.active {
  filter: drop-shadow(0px 0px 2px rgba(0 0 0 / 0.19));
}
.conceptGraphNodeContainer {
  transition: 0;
  width: 800px;
  height: 800px;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.conceptGraphNode {
  pointer-events: all;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-left: 4px;
  align-items: center;
  justify-content: center;
  width: 400px;
  height: 400px;
  border-radius: 50%;
  background-color: white;
  transition: 300ms;
  overflow: hidden;
  cursor: pointer;
  box-shadow: inset 0px 0px 0px 1.5px #e3e3e3;
  font-size: 2rem;
}
.light .conceptGraphNode {
  font-size: 4rem;
}

.active .conceptGraphNode {
  box-shadow: inset 0px 0px 0px 1.5px black;
}

.altName {
  display: flex;
  gap: 4px;
}

.conceptGraphNode > .graphNodeTitle {
  text-overflow: ellipsis;
  text-wrap: none;
  transition: 300ms;
  font-weight: bold;
  font-size: 1.2em;
}

.conceptGraphNodeDotContainer {
  display: flex;
  gap: 4px;
  align-items: center;
}
.conceptGraphNodeDotContainer > div {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.light .conceptGraphNodeContainer > .conceptGraphNode {
  width: 800px;
  height: 800px;
}
</style>
