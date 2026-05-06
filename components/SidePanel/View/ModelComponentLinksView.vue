<template>
  <v-list>
    <v-simple-table class="custom-table">
      <thead>
        <tr>
          <th class="header">Realm</th>
          <th class="header">Model</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(model, key) in sortedAttributes" :key="key">
          <td>{{ key }}</td>
          <td>{{ model }}</td>
        </tr>
      </tbody>
    </v-simple-table>
  </v-list>
</template>

<script>
export default {
  props: {
    value: {
      type: Object,
      required: true,
    },
  },
  computed: {
    sortedAttributes() {
      return Object.keys(this.value)
        .sort()
        .reduce((acc, key) => {
          acc[key] = this.value[key];
          return acc;
        }, {});
    },
  },
};
</script>

<style scoped>
.custom-table {
  width: 100%;
  border-collapse: collapse;
}

.header {
  font-weight: bold;
  background-color: #f0f0f0;
  padding: 8px;
}

td {
  border: 1px solid #ddd;
  padding: 8px;
}

tr:nth-child(even) {
  background-color: #f9f9f9;
}
</style>
