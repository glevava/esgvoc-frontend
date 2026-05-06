<template>
  <div>
    <template v-if="isObject(value)">
      <v-list dense>
        <template v-for="(item, index) in value" :key="index">
          <v-list-item :to="`/institution/${item.institution}`" exact>
            <v-list-item-content>
              <v-list-item-title
                >- institution /{{ item.institution }}</v-list-item-title
              >
            </v-list-item-content>
          </v-list-item>
        </template>
      </v-list>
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
      type: [Array, String, Number, Boolean],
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
