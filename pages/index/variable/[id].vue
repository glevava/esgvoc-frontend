<script setup lang="ts">
const route = useRoute();
</script>

<template>
  <SidePanelSheet>
    <SidePanelHeader />
    <div class="variable-container">
      <h3 class="text-h3">{{ route.params.id }}</h3>
      <NuxtLink to="/concept/test">Concept</NuxtLink>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sit amet
        vulputate lacus. Nunc scelerisque imperdiet arcu quis mollis. Nullam
        neque mi, condimentum at molestie ut, dapibus eu dolor. Nullam vitae
        risus ac velit ornare commodo quis at ipsum. Maecenas sed eros posuere,
        scelerisque dui ornare, feugiat nibh. Sed sodales aliquet diam in
        cursus. Aenean turpis tellus, rutrum eget eros facilisis, gravida luctus
        neque. Nullam feugiat ipsum at mauris convallis, a lobortis ex maximus.
        Curabitur nibh tellus, ullamcorper nec accumsan sit amet, porttitor id
        purus. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
        est velit, ultrices quis lacinia at, cursus placerat massa. Mauris
        finibus maximus quam quis interdum.
      </p>
    </div>
  </SidePanelSheet>
</template>

<style scoped>
.variable-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: scroll;
}
</style>
