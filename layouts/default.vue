<script lang="ts" setup>
import config from "public/config.json";
provide("appConfig", config);
</script>

<template>
  <div id="rootLayout">
    <AppHeader />
    <v-main>
      <v-no-ssr>
        <slot />
      </v-no-ssr>
    </v-main>
    <AppFooter />
  </div>
</template>

<style scoped>
#rootLayout {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  display: flex;
  overflow: hidden;
}

footer {
  flex: 0;
}
</style>
