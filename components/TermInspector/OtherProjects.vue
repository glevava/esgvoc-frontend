<script setup lang="ts">
import { atomizeChangeset, diff } from "json-diff-ts";
import type { AppConfig } from "~/shared/config";
import type { EsgVocTerm } from "~/shared/esgvoc";
const props = defineProps<{
  universeTerm: EsgVocTerm;
}>();
const { projects: projectsConfig } = inject<AppConfig>("appConfig")!;
const selectedProjects = useSelectedProjects();
const { data: otherProjects } = await useFetch<
  { projectId: string; term: EsgVocTerm }[]
>(() => `/api${generateTermUrl(props.universeTerm)}/in-other-projects`, {
  default: () => [],
});

const diffs = computed(() => {
  return otherProjects.value
    .filter((data) => selectedProjects.value.includes(data.projectId))
    .map(({ projectId, term: projectTerm }) => ({
      projectId,
      diff: atomizeChangeset(diff(props.universeTerm, projectTerm)).map(
        (change) => ({
          attribute: change.path.replace(/^\$\./, ""),
          universeValue: change.oldValue,
          projectValue: change.value,
          type: change.type,
        }),
      ),
    }));
});
</script>

<template>
  <div v-if="selectedProjects.length > 0">
    <v-card
      v-for="item in diffs"
      :key="item.projectId"
      border
      :elevation="0"
      class="mb-2"
    >
      <v-card-title class="text-center">
        <v-chip
          :key="item.projectId"
          variant="outlined"
          :text="item.projectId.toUpperCase()"
          :color="projectsConfig[item.projectId].color"
        />
      </v-card-title>
      <v-table v-if="item.diff.length > 0" density="compact" fixed-header>
        <thead>
          <tr>
            <th>Attribute path</th>
            <th>In universe</th>
            <th>In {{ projectsConfig[item.projectId].label }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(diffLine, diffLineIndex) in item.diff"
            :key="diffLineIndex"
            :class="{ [diffLine.type]: true }"
          >
            <td class="text-center">
              {{ diffLine.attribute }}
              <v-icon
                v-if="diffLine.type === 'ADD'"
                :title="`Added by ${projectsConfig[item.projectId].label}`"
                class="ADD"
                icon="mdi-plus-box"
              />
              <v-icon
                v-else-if="diffLine.type === 'UPDATE'"
                :title="`Updated by ${projectsConfig[item.projectId].label}`"
                class="UPDATE"
                icon="mdi-plus-minus-box"
              />
              <v-icon
                v-else-if="diffLine.type === 'REMOVE'"
                :title="`Removed by ${projectsConfig[item.projectId].label}`"
                class="REMOVE"
                icon="mdi-minus-box"
              />
            </td>
            <td>
              {{ diffLine.universeValue }}
            </td>
            <td>
              {{ diffLine.projectValue }}
            </td>
          </tr>
        </tbody>
      </v-table>
      <v-card-text v-else class="text-center">
        No override found in this project.
      </v-card-text>
    </v-card>
  </div>
  <div v-else class="text-center">
    Select some projects to see their overrides.
  </div>
</template>

<style scoped>
tr.ADD {
  background-color: rgb(242, 255, 242);
}
.v-icon.ADD {
  color: #83cc00;
}

tr.UPDATE {
  background-color: rgb(255, 252, 242);
}
.v-icon.UPDATE {
  color: #e39706;
}

tr.REMOVE {
  background-color: rgb(255, 242, 242);
}
.v-icon.REMOVE {
  color: #c80000;
}

th,
tbody tr td:first-child {
  text-align: center !important;
  font-weight: bold !important;
}

thead th {
  border-top: thin solid rgba(var(--v-border-color), var(--v-border-opacity));
}

thead th:not(:last-child) {
  border-right: thin solid rgba(var(--v-border-color), var(--v-border-opacity));
}

tbody th,
tbody td:not(:last-child) {
  border-right: thin solid rgba(var(--v-border-color), var(--v-border-opacity));
}
</style>
