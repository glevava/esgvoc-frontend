<template>
  <div>
    <template v-if="isObject(value)">
      {{ String(value.city) }} [{{ String(value.country) }}]
    </template>
    <DefaultDisplay v-else :value="value" />
  </div>
</template>

<script>
import DefaultDisplay from "./DefaultDisplay.vue";

export default {
  components: {
    DefaultDisplay,
  },
  props: {
    value: {
      type: [Object, String, Number, Boolean],
      required: true,
    },
  },
  methods: {
    isObject(val) {
      return val !== null && typeof val === "object";
    },
  },
};
</script>
