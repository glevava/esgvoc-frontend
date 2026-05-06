<template>
  <v-card>
    <v-card-title>{{ getGenericLabel() }}</v-card-title>
    <v-card-text>
      <v-list dense>
        <v-list-item
          v-for="([key, value], index) in Object.entries(displayedFields)"
          :key="index"
        >
          <v-list-item-content>
            <v-list-item-title>{{
              formatLabel(String(key))
            }}</v-list-item-title>
            <v-list-item-subtitle>
              <GenericAttribute :attr-key="key" :value="value" />
            </v-list-item-subtitle>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { EsgVocTerm } from "~/shared/esgvoc";
import GenericAttribute from "./GenericAttribute.vue";

const props = defineProps<{
  term: EsgVocTerm;
}>();

function getGenericLabel() {
  if ("name" in props.term) {
    return props.term.name;
  }
  if ("label" in props.term) {
    return props.term.label;
  }
  return props.term.id;
}

const ignoredKeys = ["id", "@context", "type"];

const displayedFields = computed(() => {
  return Object.fromEntries(
    Object.entries(props.term)
      .filter(
        ([key, value]) =>
          !ignoredKeys.includes(key) && value !== null && value !== "",
      )
      .sort(([keyA], [keyB]) => keyA.localeCompare(keyB)), // Tri par ordre alphabétique
  );
});

function formatLabel(key: string): string {
  return key
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (l) => l.toUpperCase());
}
</script>
