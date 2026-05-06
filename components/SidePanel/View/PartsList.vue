<template>
  <div>
    <template v-if="isObject(value)">
      <v-list dense>
        <template v-for="(item, index) in value" :key="index">
          <template v-if="item.id && item.id.length > 0">
            <v-list-item
              v-for="(id, idIndex) in item.id"
              :key="`${index}-${idIndex}`"
              :to="`/concept/${item.type}/term/${id}`"
              exact
            >
              <v-list-item-content>
                <v-list-item-title
                  >- {{ item.type }}/{{ id }}</v-list-item-title
                >
              </v-list-item-content>
            </v-list-item>
          </template>
          <template v-else>
            <v-list-item
              :key="`${index}-no-id`"
              :to="`/concept/${item.type}`"
              exact
            >
              <v-list-item-content>
                <v-list-item-title>- {{ item.type }}</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </template>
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
      type: Array,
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
