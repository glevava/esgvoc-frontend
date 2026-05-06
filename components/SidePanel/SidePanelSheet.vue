<template>
  <v-sheet id="sidePanelSheet" border rounded="lg" :elevation="2">
    <slot />
  </v-sheet>
</template>

<style scoped>
#sidePanelSheet {
  pointer-events: initial;
  padding: 1rem;
  height: 100%;
  flex: 0.4;
  max-width: 600px;
  min-width: 300px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
