<template>
  <a :href="`https://ror.org/${value}`" target="_blank" rel="noopener">
    {{ value }}
  </a>
</template>

<script>
export default {
  props: {
    value: {
      type: String,
      required: true,
    },
  },
};
</script>
