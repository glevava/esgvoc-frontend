<script setup lang="ts">
import * as d3 from "d3";
import _ from "lodash";
import { useSelectedProjects } from "~/composables/useSelectedProjects";
import type {
  ConceptDescriptor,
  GraphInstance,
  TermDescriptor,
} from "~/shared/types";
import { matchesSelectedProjects } from "~/utils/matchesSelectedProjects";

// SVG layout
const graphContainerRef = useTemplateRef<HTMLDivElement>("graphContainer");
const VIEW_MODE_THRESHOLD = 0.4;
const CONCEPT_SIZE = 800;
const GRID_GAP = 100;
const CONCEPT_SPACING = CONCEPT_SIZE + GRID_GAP;
const CONCEPT_COLUMNS = 5;
const GRAPH_HORIZONTAL_MARGINS = 1500;
const GRAPH_VERTICAL_MARGINS = 500;
const canvasWidth = ref(window.innerWidth);
const canvasHeight = ref(window.innerHeight);
const viewBox = computed(() =>
  [
    `-${canvasWidth.value / 2}`,
    `-${canvasHeight.value / 2}`,
    `${canvasWidth.value}`,
    `${canvasHeight.value}`,
  ].join(" "),
);
const transform: Ref<{ x: number; y: number; k: number }> = ref({
  x: 0,
  y: 0,
  k: 0.3,
});

const lightMode = computed(() => transform.value.k < VIEW_MODE_THRESHOLD);

/**
 * Update canvas viewbox according to window dimension
 */
function setupResizeHandler() {
  const containerRect = graphContainerRef.value!.getBoundingClientRect();
  canvasWidth.value = containerRect.width;
  canvasHeight.value = containerRect.height;
  window.addEventListener("resize", () => {
    if (graphContainerRef.value) {
      const containerRect = graphContainerRef.value.getBoundingClientRect();
      canvasWidth.value = containerRect.width;
      canvasHeight.value = containerRect.height;
    }
  });
}

// Whole dataset
const vocabularyStore = useVocabularyStore();
const { terms, concepts, termsByConcept } = storeToRefs(vocabularyStore);

const { isFavorite } = useFavoriteTerms();

// Active concept or term (extracted from route)
const route = useRoute();
const activeConceptId = computed(() =>
  route.params.conceptId
    ? decodeURIComponent(route.params.conceptId as string)
    : undefined,
);
const activeTermId = computed(() =>
  route.params.termId
    ? decodeURIComponent(route.params.termId as string)
    : undefined,
);
const activeConcept = computed(() =>
  activeConceptId.value && activeTermId.value === undefined
    ? concepts.value.filter(({ id }) => id === activeConceptId.value)[0]
    : null,
);
const activeTerm = computed(() =>
  activeConceptId.value && activeTermId.value
    ? termsByConcept.value[activeConceptId.value][activeTermId.value]
    : null,
);
const activeNodeId = computed(
  () => activeConcept.value?.id ?? activeTerm.value?.uid,
);

// Filters

const viewByModeStore = useViewByModeStore();
const { viewByMode } = storeToRefs(viewByModeStore);
const displayedTermsStore = useDisplayedTermsStore();
const { displayedTerms } = storeToRefs(displayedTermsStore);

const selectedProjects: ComputedRef<string[]> = useSelectedProjects();

// Selected concepts
const selectedConcepts: ComputedRef<string[]> = computed(() => {
  const queryConcepts = route.query.selectedConcepts;
  if (typeof queryConcepts === "string") {
    return [queryConcepts];
  } else if (queryConcepts == null) {
    return [];
  }
  return queryConcepts as string[];
});

export type NodeDataType = d3.SimulationNodeDatum & {
  id: string;
  type: "term" | "concept";
  x: number;
  y: number;
};

export type LinkDataType = d3.SimulationLinkDatum<NodeDataType> & {
  id: string;
  source: NodeDataType;
  target: NodeDataType;
};

interface ConceptsGraphEmits {
  (e: "graphLoaded", graph: GraphInstance): void;
}

const svgElementRef = useTemplateRef<SVGElement>("graph-svg");

const emit = defineEmits<ConceptsGraphEmits>();

function getTranslateExtent(
  conceptNumber: number,
): [[number, number], [number, number]] {
  const conceptsOnLine = Math.min(conceptNumber, 5);
  const conceptsOnColumn = Math.ceil(conceptNumber / 5);
  const width = CONCEPT_SIZE * conceptsOnLine + (conceptsOnLine - 1) * GRID_GAP;
  const height =
    conceptsOnColumn * CONCEPT_SIZE + (conceptsOnColumn - 1) * GRID_GAP;
  const halfNode = CONCEPT_SIZE / 2;
  return [
    [-halfNode - GRAPH_HORIZONTAL_MARGINS, -halfNode - GRAPH_VERTICAL_MARGINS],
    [
      width - halfNode + GRAPH_HORIZONTAL_MARGINS,
      height - halfNode + GRAPH_VERTICAL_MARGINS,
    ],
  ];
}

const zoom = d3.zoom<SVGElement, null>();

const centerOnNode = _.debounce(() => {
  const svg = d3.select<SVGElement, null>(svgElementRef.value!);
  console.log(activeNodeId);
  if (!activeNodeId.value) {
    return;
  }
  const nodeCoords = coordinates.value[activeNodeId.value];

  const offset = canvasWidth.value / 6;
  const scale = 1;
  svg
    .transition()
    .duration(500)
    .call(
      zoom.transform,
      d3.zoomIdentity
        .scale(scale)
        .translate(-nodeCoords.x, -nodeCoords.y)
        .translate(offset / scale, 0),
    );
}, 300);

async function createGraph(svgElement: SVGElement) {
  const svg = d3.select<SVGElement, null>(svgElement);
  svg.call(
    zoom.on("zoom", (event) => {
      transform.value = {
        x: event.transform.x,
        y: event.transform.y,
        k: event.transform.k,
      };
    }),
  );
  svg.call(zoom.transform, d3.zoomIdentity.scale(0.3));
  const newGraph = {
    centerOnNode,
  };
  emit("graphLoaded", newGraph);
}

function isConceptSelected(concept: string) {
  if (selectedConcepts.value.length === 0) {
    return true;
  }
  return selectedConcepts.value.includes(concept);
}

function shouldKeepConcept(concept: ConceptDescriptor) {
  // Keep parent of active term in the graph even if it should be filtered out
  if (activeTerm.value && activeTerm.value.type === concept.id) {
    return true;
  }
  // Keep active concept in the graph even if it should be filtered out
  if (activeConcept.value && activeConcept.value.id == concept.id) {
    return true;
  }

  return (
    isConceptSelected(concept.id) &&
    matchesSelectedProjects(
      concept.projects,
      selectedProjects.value,
      viewByMode.value,
    )
  );
}

function shouldKeepTerm(term: TermDescriptor) {
  if (activeTerm.value && activeTerm.value.uid === term.uid) {
    return true;
  }
  return (
    matchesSelectedProjects(
      term.projects,
      selectedProjects.value,
      viewByMode.value,
    ) &&
    isConceptSelected(term.type) &&
    isTermMatchingDisplayMode(displayedTerms.value, term, isFavorite)
  );
}
const visibleTerms = computed(() =>
  terms.value.filter(shouldKeepTerm).toSorted((t1, t2) => {
    if (activeTerm.value === t1) {
      return 1;
    }
    return t1.id.localeCompare(t2.id);
  }),
);
const visibleConcepts = computed(() =>
  concepts.value.filter(shouldKeepConcept),
);

const allConceptNodes: Record<string, NodeDataType> = Object.fromEntries(
  concepts.value.map(
    (concept) =>
      [
        concept.id,
        { id: concept.id, type: "concept" } as NodeDataType,
      ] satisfies [string, NodeDataType],
  ),
);
const allTermNodes: Record<string, NodeDataType> = Object.fromEntries(
  terms.value.map((term) => [
    term.uid,
    { id: term.uid, type: "term" } as NodeDataType,
  ]),
);

watch(
  visibleConcepts,
  (nextVisibleConcepts, previousVisibleConcepts) => {
    const previousIds = previousVisibleConcepts?.map((c) => c.id) ?? [];
    const visibleConceptNodes = nextVisibleConcepts.map(
      (concept) => allConceptNodes[concept.id],
    );
    let i = 0;
    while (true) {
      const node = visibleConceptNodes[i];
      if (node === undefined) {
        break;
      }
      const x = (i % CONCEPT_COLUMNS) * CONCEPT_SPACING;
      const y = Math.floor(i / CONCEPT_COLUMNS) * CONCEPT_SPACING;
      node.fx = x;
      node.fy = y;
      if (!previousIds?.includes(node.id)) {
        const conceptTerms = Object.values(termsByConcept.value[node.id]);
        conceptTerms
          .map((term) => allTermNodes[term.uid])
          .forEach((termNode) => {
            termNode.x = x;
            termNode.y = y;
          });
      }
      i++;
    }
    zoom.translateExtent(getTranslateExtent(visibleConceptNodes.length));
    const svg = d3.select<SVGElement, null>(svgElementRef.value!);
    // Force the view extent to update
    zoom.translateBy(svg, 0, 0);
  },
  { immediate: true, deep: true },
);
const allNodes = { ...allConceptNodes, ...allTermNodes };

const allLinks: Record<string, LinkDataType> = Object.fromEntries(
  terms.value.map(
    (term) =>
      [
        term.uid,
        {
          source: allTermNodes[term.uid],
          target: allConceptNodes[term.type],
        },
      ] as [string, LinkDataType],
  ),
);

// Simulation
const coordinates: Ref<Record<string, NodeDataType>> = ref({
  ...allNodes,
});
const simulation = d3.forceSimulation().alphaDecay(0.05).velocityDecay(0.2);
simulation.on("tick", function () {
  coordinates.value = JSON.parse(JSON.stringify(allNodes));
});

// Re-center on active node when it moves
const trackedConceptCoordinates = computed(() => {
  const trackedConceptId: string | undefined =
    activeTerm.value?.type ?? activeConceptId.value;
  if (trackedConceptId !== undefined) {
    const { x, y } = coordinates.value[trackedConceptId];
    return { x, y };
  }
  return null;
});

watch(
  [activeNodeId, trackedConceptCoordinates],
  ([newActiveNodeId, newCoords], [prevActiveNodeId, prevCoords]) => {
    const activeNodeChanged = newActiveNodeId !== prevActiveNodeId;
    const activeConceptMoved = !_.isEqual(newCoords, prevCoords);
    if (
      activeNodeChanged ||
      (activeConceptMoved && !lightMode.value) // Don't react to layout changes when in light mode
    ) {
      centerOnNode();
    }
  },
  { immediate: true },
);

// Reheat the simulation when drag starts, and fix the subject position.
const dragstarted = (event: d3.D3DragEvent<Element, unknown, NodeDataType>) => {
  if (!event.active) simulation.alphaTarget(0.3).restart();
  event.subject.fx = event.subject.x;
  event.subject.fy = event.subject.y;
};

// Update the subject (dragged node) position during drag.
const dragged = (event: d3.D3DragEvent<Element, unknown, NodeDataType>) => {
  event.subject.fx = event.x;
  event.subject.fy = event.y;
};

// Restore the target alpha so the simulation cools after dragging ends.
// Unfix the subject position now that it’s no longer being dragged.
const dragended = (event: d3.D3DragEvent<Element, unknown, NodeDataType>) => {
  if (!event.active) simulation.alphaTarget(0);
  event.subject.fx = null;
  event.subject.fy = null;
};

watchEffect(() => {
  const visibleNodes = [
    ...visibleTerms.value
      .toSorted((term1, term2) => term1.uid.localeCompare(term2.uid))
      .map((term) => allTermNodes[term.uid]),
    ...visibleConcepts.value.map((concept) => allConceptNodes[concept.id]),
  ];
  const visibleLinks = visibleTerms.value.map((term) => allLinks[term.uid]);
  // Wait for the next tick before installing drag event handlers.
  // Otherwise the elements are not present
  nextTick(() => {
    const foreignObjectSelection = d3
      .select(svgElementRef.value!)
      .select("#graph-terms")
      .selectAll<SVGForeignObjectElement, NodeDataType>("foreignObject");
    // Add a drag behavior on nodes.
    foreignObjectSelection.call(
      // @ts-expect-error FIXME why is TS complaining
      d3
        .drag<SVGGElement, unknown>()
        .subject((event) => {
          const nodeId =
            event.sourceEvent.target.closest("foreignObject").dataset["nodeId"];
          return allNodes[nodeId];
        })
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended),
    );
  });

  zoom.scaleExtent([0.1, 1]);
  zoom.translateBy(d3.select(svgElementRef.value!), 0, 0);
  simulation
    .nodes(visibleNodes)
    .force(
      "link",
      d3
        .forceLink<NodeDataType, LinkDataType>(visibleLinks)
        .id((d) => d.id)
        .distance(300)
        .strength(0.3),
    )
    .force("collide", d3.forceCollide(40))
    .force(
      "charge",
      d3.forceManyBody<NodeDataType>().strength(-20).distanceMax(100),
    );
  simulation.alpha(0.5).alphaTarget(0).restart();
});

async function onTermClicked(term: TermDescriptor) {
  await navigateTo({ path: generateTermUrl(term), query: route.query });
}
async function onConceptClicked(concept: ConceptDescriptor) {
  await navigateTo({ path: generateConceptUrl(concept), query: route.query });
}

onMounted(() => {
  setupResizeHandler();
  if (svgElementRef.value) {
    createGraph(svgElementRef.value);
  }
});
</script>

<template>
  <div id="graph" ref="graphContainer">
    <svg
      id="graphSvg"
      ref="graph-svg"
      width="100%"
      height="100%"
      :viewBox="viewBox"
      :class="{ light: lightMode }"
    >
      <g
        :transform="`translate(${transform.x} ${transform.y}) scale(${transform.k})`"
      >
        <g id="graph-links">
          <line
            v-for="term in visibleTerms"
            :key="term.uid"
            stroke="#e3e3e3"
            stroke-width="2"
            :stroke-opacity="lightMode ? 0 : 1"
            :x1="coordinates[term.uid].x"
            :y1="coordinates[term.uid].y"
            :x2="coordinates[term.type].x"
            :y2="coordinates[term.type].y"
          ></line>
        </g>
        <g id="graph-terms">
          <term-graph-node
            v-for="term in visibleTerms"
            :key="term.uid"
            :term="term"
            :coordinates="coordinates[term.uid]"
            :active="term.uid === activeTerm?.uid"
            :zoom="transform.k"
            @click="() => onTermClicked(term)"
          />
        </g>
        <g id="graph-concepts">
          <concept-graph-node
            v-for="concept in visibleConcepts"
            :key="concept.id"
            :concept="concept"
            :coordinates="coordinates[concept.id]"
            :active="concept.id === activeConcept?.id"
            :zoom="transform.k"
            @click="() => onConceptClicked(concept)"
          />
        </g>
      </g>
    </svg>
  </div>
</template>

<style>
#graph {
  background: #f6f6f6;
}

line {
  transition: 0.3s;
}
</style>
