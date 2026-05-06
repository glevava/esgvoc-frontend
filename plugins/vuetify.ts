import "@mdi/font/css/materialdesignicons.css";

import "@fontsource/manrope/300.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/700.css";

import "vuetify/styles";
import { createVuetify } from "vuetify";

export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    defaults: {
      VTab: {
        class: "font-weight-bold",
      },
      VBtn: {
        style: { textTransform: "none" },
      },
    },
    ssr: true,
  });
  app.vueApp.use(vuetify);
});
