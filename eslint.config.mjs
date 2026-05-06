// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";

export default withNuxt([
  // Your custom configs here
  {
    rules: {
      "vue/no-unused-vars": ["error", { ignorePattern: "^_" }],
    },
  },
  eslintPluginPrettierRecommended,
]);
