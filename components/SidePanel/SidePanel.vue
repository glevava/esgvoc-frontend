<template>
  <div id="sidePanel">
    <NuxtPage
      :transition="{
        name: 'sidemenu',
        mode: 'out-in',
      }"
    />
  </div>
</template>

<style scoped>
#sidePanel {
  display: flex;
  padding: 2rem;
  height: 100%;
  width: 100%;
  pointer-events: none;
  overflow: hidden;
}
</style>

<style>
.sidemenu-enter-active,
.sidemenu-leave-active {
  transition: all 0.3s;
}
.sidemenu-enter-from,
.sidemenu-leave-to {
  opacity: 0;
  filter: blur(0.3rem);
}
</style>
