<template>
  <div>
    <nuxt-link
      :to="`/concept/${attrkey}/term/${displayValue}`"
      style="text-decoration: none"
    >
      {{ displayValue }}</nuxt-link
    >
  </div>
</template>

<script>
export default {
  props: {
    value: {
      type: [String, Number, Boolean],
      required: true,
    },
    attrkey: {
      type: String,
      required: true,
    },
  },
  computed: {
    displayValue() {
      return String(this.value.id);
    },
  },
};
</script>
