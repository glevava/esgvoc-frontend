<template>
  <v-simple-table class="custom-table">
    <tbody>
      <tr v-for="id in value" :key="id">
        <td>
          <nuxt-link
            :to="`/concept/${attrkey}/term/${id}`"
            style="text-decoration: none"
          >
            <span class="chip">•</span> {{ id }}
          </nuxt-link>
        </td>
      </tr>
    </tbody>
  </v-simple-table>
</template>

<script>
export default {
  props: {
    value: {
      type: Array,
      required: true,
    },
    attrkey: {
      type: String,
      required: true,
    },
  },
};
</script>

<style scoped>
.chip {
  color: #03070b;
  margin-right: 8px;
}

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
