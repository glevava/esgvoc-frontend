<template>
  <v-app-bar :elevation="0" :height="75" color="#000044" border>
    <div class="app-bar-container">
      <NuxtLink class="brand" to="/">es vocab</NuxtLink>
      <div class="app-bar-center">
        <p class="app-bar-center-title">Earth System Vocabularies</p>
        <p class="app-bar-center-subtitle">terms viewer</p>
      </div>
      <div>
        <img src="~/assets/logo/IPSL.png" height="60" />
        <img src="~/assets/logo/CLIMERI.png" height="60" />
      </div>
    </div>
  </v-app-bar>
</template>

<style scoped>
.brand {
  text-transform: uppercase;
  font-weight: 700;
  text-decoration: none;
  color: inherit;
}
.app-bar-container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 0 1rem;
}
.app-bar-center {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.app-bar-center > p {
  text-align: center;
}
.app-bar-center-title {
  font-size: 1.5rem;
}
.app-bar-center-subtitle {
  font-style: italic;
}
</style>
