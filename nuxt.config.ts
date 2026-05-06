import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],
  build: {
    transpile: ["vuetify"],
  },
  devtools: { enabled: true },

  modules: [
    "@pinia/nuxt",
    "@nuxt/eslint",
    "@vueuse/nuxt",
    (_options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        config?.plugins?.push(
          vuetify({
            autoImport: true,
            styles: {
              configFile: "./styles/settings.scss",
            },
          }),
        );
      });
    },
  ],
  typescript: {
    typeCheck: true, // Enable type checking at dev and build time
  },
  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
  nitro: {
    storage: {
      cache: {
        driver: "memory",
      },
    },
  },
  runtimeConfig: {
    apiUrl: "https://esgvoc.ipsl.fr/api/v1",
  },
});
