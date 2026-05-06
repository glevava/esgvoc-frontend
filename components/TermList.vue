<script lang="ts" setup>
import { VVirtualScroll } from "vuetify/components";
import type { TermDescriptor } from "~/shared/types";
import { ref, computed } from "vue";
import { useRoute } from "vue-router";

const virtualScrollRef = useTemplateRef<VVirtualScroll>("virtualScrollRef");
const route = useRoute();

const props = defineProps<{
  terms: TermDescriptor[];
  showConcept?: boolean;
  showIndex?: boolean;
}>();

// Store references to first terms starting with a given character
const termsGlossaryIndex = computed<Record<string, number>>(() => {
  return props.terms.reduce(
    (agg, term, termIndex) => {
      const char = term.id[0].toLocaleLowerCase();
      if (agg[char] === undefined) {
        agg[char] = termIndex;
      }
      return agg;
    },
    {} as Record<string, number>,
  );
});

const ALPHANUMERIC_CHARS = [..."0123456789abcdefghijklmnopqrstuvwxyz"];
const selectedChar = ref<string | null>(null);

const selectChar = (char: string) => {
  selectedChar.value = char;
};
</script>

<template>
  <div :class="{ 'term-list': true, 'show-index': !!showIndex }">
    <v-virtual-scroll ref="virtualScrollRef" :items="terms">
      <template #default="{ item: term }">
        <v-list-item
          link
          :to="{
            path: generateTermUrl(term),
            query: route.query,
          }"
        >
          <template #title>
            <term-title :term="term" :show-concept="showConcept ?? false" />
          </template>
          <template #subtitle>
            <p>{{ term.description }}</p>
            <p class="termListItemLearnMore">Learn More</p>
          </template>
        </v-list-item>
        <v-divider thickness="2"></v-divider>
      </template>
    </v-virtual-scroll>
    <div v-if="showIndex" class="index">
      <template v-for="char in ALPHANUMERIC_CHARS" :key="char">
        <button
          v-if="char in termsGlossaryIndex"
          :class="{ 'selected-char': selectedChar === char }"
          @click="
            selectChar(char);
            virtualScrollRef?.scrollToIndex(termsGlossaryIndex[char]);
          "
        >
          {{ char }}
        </button>
      </template>
    </div>
  </div>
</template>

<style scoped>
.term-list {
  height: 100%;
  width: 100%;
  display: flex;
}

.v-virtual-scroll {
  flex: 1;
}

.show-index .v-virtual-scroll {
  padding-right: 2rem;
}

.termListItemLearnMore {
  padding-top: 0.2rem;
  text-decoration: underline;
}

.index {
  position: absolute;
  right: 1.25rem;
  display: flex;
  gap: 3px;
  flex-direction: column;
  text-align: center;
  height: 100%;
  overflow: auto;
  scrollbar-width: none;
}

.index button {
  width: 0.8rem;
  height: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  text-transform: capitalize;
}

.index button.selected-char {
  font-weight: bold;
  font-size: 1.2rem;
}
</style>
