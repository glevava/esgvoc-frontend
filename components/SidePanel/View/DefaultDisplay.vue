<template>
  <div class="allow-long-text">
    <p>{{ displayValue }}</p>
  </div>
</template>

<script>
export default {
  props: {
    value: {
      type: [String, Number, Boolean],
      required: true,
    },
  },
  computed: {
    displayValue() {
      return String(this.value);
    },
  },
};
</script>

<style scoped>
.allow-long-text {
  height: 100%;
  width: 100%;
  display: flex;
}
</style>
