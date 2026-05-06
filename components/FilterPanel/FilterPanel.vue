<script setup lang="ts">
import FilterPanelConceptFilter from "./FilterPanelConceptFilter.vue";
</script>

<template>
  <div id="filterPanel">
    <div id="filterPanelLeftContainer">
      <div id="searchInputContainer">
        <filter-panel-search-bar />
      </div>
      <FilterPanelProjectsFilter id="projectChipGroup" />
    </div>
    <div id="filterPanelRightContainer">
      <FilterPanelViewByFilter />
      <div id="selectContainer">
        <FilterPanelTermsFilter />
        <FilterPanelConceptFilter />
      </div>
    </div>
  </div>
</template>

<style scoped>
#filterPanel {
  border-bottom: 1px solid #e7e7e7;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
  padding: 1rem 2rem;
}

#filterPanel > div {
  display: flex;
  flex: 1;
  flex-direction: column;
  column-gap: 1rem;
  row-gap: 0.5rem;
}

#filterPanel > div > div {
  height: 56px;
}

#filterPanelLeftContainer {
  max-width: 800px;
}

#filterPanelRightContainer {
  max-width: 500px;
}

@media (max-width: 960px) {
  #filterPanel {
    padding: 1rem;
  }
}

#searchInputContainer {
  flex: 1;
  min-width: 300px;
}

#selectContainer {
  display: flex;
  flex-direction: row;
  gap: 1rem;
  flex: 1 0;
}

#projectChipGroup {
  flex: 2;
  min-width: 300px;
}

.v-select {
  min-width: 150px;
}
</style>
