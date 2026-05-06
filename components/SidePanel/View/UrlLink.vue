<template>
  <a :href="href" target="_blank" rel="noopener">
    {{ displayValue }}
  </a>
</template>

<script>
export default {
  props: {
    value: {
      type: [String, Array],
      required: true,
    },
  },
  computed: {
    href() {
      return typeof this.value === "string" ? this.value : this.value[0];
    },
    displayValue() {
      return this.href;
    },
  },
};
</script>
