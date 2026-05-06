<template>
  <div id="esApp">
    <v-app>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </v-app>
  </div>
</template>

<script setup lang="ts">
const vocabulary = useVocabularyStore();

await callOnce(async () => await vocabulary.loadVocabulary());

useHead({
  titleTemplate: (title?: string) =>
    title ? `${title} - ES VOCAB` : "ES VOCAB",
});
</script>
