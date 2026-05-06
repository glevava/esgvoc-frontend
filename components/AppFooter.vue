<template>
  <v-footer color="#000044">
    <NuxtLink to="/about">About</NuxtLink>
    <NuxtLink to="/docs">Docs</NuxtLink>
    <p>@ IPSL 2025</p>
  </v-footer>
</template>

<style scoped>
footer {
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 1rem;
  border-top: 1px solid #e7e7e7;
}
a,
p {
  color: white;
}
</style>
