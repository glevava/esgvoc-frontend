<script lang="ts" setup>
const displayedTermsStore = useDisplayedTermsStore();
const { displayedTerms: initialDisplayedTerms } =
  storeToRefs(displayedTermsStore);

const displayedTerms = ref<string>(initialDisplayedTerms.value);
watch(displayedTerms, displayedTermsStore.setDisplayedTerms);
</script>

<template>
  <v-select
    v-model="displayedTerms"
    :hide-details="true"
    prepend-inner-icon="mdi-filter"
    label="Displayed Terms"
    variant="outlined"
    rounded="lg"
    density="compact"
    :items="['All', 'Suggested', 'Favorites']"
  />
</template>
