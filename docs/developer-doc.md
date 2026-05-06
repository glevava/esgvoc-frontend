ESGF-VOCAB-FRONTEND: Developer Documentation
============================================

This document is the developper Documentation for [ES-VOCAB](https://esgvoc.ipsl.fr) : Earth system vocabularies term viewer.

This front end application aims at navigating and searching term for
earth system vocabularies. It is a web user interface over [ESGVOC Library](https://github.com/ESPRI-Mod/esgf-vocab-backend)

Data management (search, retrieval of information) is done through the ESGVOC library. The goal of the front-end part is to provide a search interface and navigation that requires little evolution when data changes or is added.

Main features of the interface are :
* Navigation on a term map grouped by concept
* Filtering by project and concept
* Filtering by suggested or favorites term
* List of all term associated to a concept
* Inspection of all data related to a term
* Textual search in term data
* Establishing a list of favorite terms.

# Prerequisites


Installation instructions are defined in the [README file](../README.md)

Technologies to be targeted for reading the rest of this document are:
* [Typescript](https://www.typescriptlang.org/)
* [Vue.js](https://vuejs.org/) en version 3
* [Nuxt.js](https://nuxt.com/)
* [Vuetify](https://vuetifyjs.com)
* [D3.js](https://d3js.org/)



# Global architecture


## Deployment infrastucture

In production, the deployment is done around two Docker images. One for the graphical interface (JavaScript and Vue.js dependencies), and another for the data management API (Python and FastAPI). The whole thing is served by an Nginx server. This structure allows for a clear separation between data visualization and data management.


![Architecture](images/infra-archi.png)



## Front-end code structure


A typical Nuxt.js project follows a specific directory structure that helps organize files and components effectively.
This structure allows for a modular approach to building applications, making it easier to manage and scale.
Nuxt.js uses a file-based routing system, which means that the structure of the `pages/` directory directly corresponds to the routes of the application.


Usage in ESVOCAB

| Directory/File      | Description                                                                 |
|---------------------|-----------------------------------------------------------------------------|
| `assets/`           | Contains ES-VOCAB images.        |
| `components/`       | Holds Vue.js components that can be reused throughout the application. Definition of specific routes for the front-end.      |
| `layouts/`          | Contains layout components that define the structure of pages. A header, a map and a footer|
| `pages/`            | Automatically generates routes based on the Vue files in this directory. Three pages are available main application page, docs and about |
| `plugins/`	      | Used to add an configure vuetify.js |
| `public/`	      | Used to add a config.json for project colors configuration |
| `nuxt.config.js`    | Configuration file for Nuxt.js, where you can customize settings.         |
| `server/`           | Contains server-related files. Definition of specific routes for the front-end.|
| `stores/`           | Used to manages application states|
| `composable/`       | Used to store reusable logic that can be shared across components. Composition API introduced in Vue 3| 


### server directory (backend for front)

The server-side part of the application is crucial. In order to format the data from the ESGVOC API, the back-end of the front-end formats the data. The TypeScript code of the front-end only calls the routes of its back-end. A client (see server/EsgVocClient.ts) for the ESGVOC API (see https://esgvoc.ipsl.fr/api/v1/docs) has therefore been implemented, which is in charge of all ESGVOC API calls. This client sets up a caching system to avoid overloading the ESGVOC API.

Routes effectively called by the front code are :
* https://esgvoc.ipsl.fr/api/vocabulary
* https://esgvoc.ipsl.fr/api/projects
* https://esgvoc.ipsl.fr/api/search
* https://esgvoc.ipsl.fr/api/concept/{concept_id}
* https://esgvoc.ipsl.fr/api/concept/{concept_id}/term/{term_id}

### stores directory (state management)

 Two centralized store are created for ESVOCAB. Centralized store can be accessed by any component of the application, facilitating state sharing and management.
 
 * `useVocabularyStore` is used to save data of https://esgvoc.ipsl.fr/api/vocabulary
 * `useSelectedProjectsStore` is used to save selected project


usevocabularyStore: A store that contains all vocabulary data, including:
- terms: A list of all terms (array of TermDescriptor).
- concepts: A list of all concepts (array of ConceptDescriptor).
- termsByConcept: An object that maps each concept to its associated terms (Record<string, TermDescriptor[]>).

### component directory

Holds Vue.js components that can be reused throughout the application.

The source code corresponding to the mapping functionality is located in the files: 
* `component/ConceptsGraph.vue` the map logic
* `component/ConceptGraphNode.vue` the view of concept
* `component/TermGraphNode.vue` the view of a term

The different components managing the filters and the search bar are located in `component/SidePanel` directory

The main tab of the view corresponding to each term is located in component/SidePanel/View. The entry point is the `GenericView.vue` file, which uses the `GenericAttribute.vue` component to display each attribute using the most appropriate component. The other tabs ("other project" and "related term") are defined in `component/TermInspector`


# HOW TO

## Update "final user documentation page" (https://esgvoc.ipsl.fr/docs)

Steps to Edit `pages/docs.vue`

1. **Open the file**: Access your project and open the `pages/docs.vue` file.

2. **Add the basic structure**: Start by defining the structure of your component. You can use Vuetify components to make your documentation more appealing.

3. **Include sections**: Create sections for different aspects of your application, such as installation, features, and usage examples.

4. **Use Vuetify components**: Take advantage of Vuetify components to structure your content, such as `v-container`, `v-row`, `v-col`, `v-card`, etc.

example of possible content :

```vue
<template>
  <v-container>
    <v-row>
      <v-col>
        <h1>Application Documentation</h1>
        <v-card>
          <v-card-title>Introduction</v-card-title>
          <v-card-text>
            Welcome to the documentation for our application. Here, you will find information about the features and usage of the application.
          </v-card-text>
        </v-card>

        <v-card>
          <v-card-title>Features</v-card-title>
          <v-card-text>
            <ul>
              <li>Feature 1: Description of feature 1.</li>
              <li>Feature 2: Description of feature 2.</li>
            </ul>
          </v-card-text>
        </v-card>

        <v-card>
          <v-card-title>Usage Examples</v-card-title>
          <v-card-text>
            Here are some usage examples of the application:
            <pre><code>const example = 'This is an example';</code></pre>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  head() {
    return {
      title: 'Documentation',
      meta: [
        { hid: 'description', name: 'description', content: 'Application documentation' }
      ]
    }
  }
}
</script>

<style scoped>
/* Add your styles here if necessary */
</style>
```


## Update "about page" (https://esgvoc.ipsl.fr/about)

see "Update "final user documentation page" and replace `pages/docs.vue` by
`pages/about.vue`


## Add new collection ot terms

When the data in the ESGVOC library changes, the addition or removal of concepts and terms is automatically taken into account. These new terms will be visible and their content will be viewable in the term inspector. However, it is possible that the new terms have composite attributes. There are two possibilities: either it is a type that already has an available component, in which case you must update the GenericAttribute.vue file, or you must create a new component and assign it to the attribute in the GenericAttribute.vue file.

For example, the component `component/SidePanel/LocationDisplay.vue` has been defined for an
object representing information for location, ig a new added term has a *country* attribute which is a location you must configure it in GenericAttribute.vue

something like adding next line
```
<LocationDisplay v-else-if="attrKey === 'country'" :value="value" />
```

:warning: When the data changes, it is preferable to review the view for each new type to ensure that the chosen component is the correct one.


## Include concept/collection descriptions

The code has been prepared and is located on the "wip-description-from-backend" branch. It can be integrated once the route "/cross/collections" returns a description of the concepts.

:warning: Don't forget to suppress temporary description from server/api/concept/[conceptId]/index.get.ts


## Understand D3 usage in the map

The code for the Vue.js component describing the interaction with D3.js is defined in components/ConceptsGraph.vue This code creates an interactive graph where users can explore concepts and terms, with zoom and drag features. Data is filtered and displayed dynamically based on user interactions and URL parameters.

To achieve this, the global data from the store useVocabularyStore must be transformed into a dedicated format for display (NodeDataType and LinkDataType)

1. **NodeDataType**: Represents a node in the graph, which can be either a term or a concept.
   - **id**: Unique identifier for the node (string).
   - **type**: Type of the node, which can be "term" or "concept" (string).
   - **x**: X position of the node in the graph (number).
   - **y**: Y position of the node in the graph (number).

2. **LinkDataType**: Represents a link between two nodes.
   - **id**: Unique identifier for the link (string).
   - **source**: Reference to the source node (NodeDataType).
   - **target**: Reference to the target node (NodeDataType).


The SVG component in the provided code is used to render an interactive graph that visualizes concepts and terms. The positioning of nodes within this graph is managed through a D3.js simulation, which applies physics-based calculations to determine the layout of the nodes.

The SVG element is defined in the template section of the code:
```html
<svg
  id="graphSvg"
  ref="graph-svg"
  width="100%"
  height="100%"
  :viewBox="viewBox"
  :class="{ light: lightMode }"
>
  <g :transform="`translate(${transform.x} ${transform.y}) scale(${transform.k})`">
    <g id="graph-links">
      <!-- Links between nodes -->
    </g>
    <g id="graph-terms">
      <!-- Term nodes -->
    </g>
    <g id="graph-concepts">
      <!-- Concept nodes -->
    </g>
  </g>
</svg>
```
- The SVG element is set to occupy the full width and height of its container.
- The `viewBox` attribute allows for responsive scaling of the SVG content.
- The main `<g>` element applies transformations (translation and scaling) based on user interactions, such as zooming and panning.

The D3 simulation is a key feature that manages the layout of nodes in the graph see https://d3js.org/d3-force/simulation for more information.

Here’s how it works:

1. **Simulation Initialization**:
   The simulation is created using D3's `forceSimulation()` method:
   ```javascript
   const simulation = d3.forceSimulation()
     .alphaDecay(0.05)
     .velocityDecay(0.2);
   ```

2. **Node and Link Forces**:
   The simulation applies various forces to the nodes:
   - **Link Force**: This force pulls connected nodes closer together.
   - **Collision Force**: This prevents nodes from overlapping.
   - **Charge Force**: This applies a repulsive force between nodes to spread them out.

   The forces are defined as follows:
   ```javascript
   simulation
     .nodes(visibleNodes)
     .force("link", d3.forceLink(visibleLinks).id((d) => d.id).distance(300).strength(0.3))
     .force("collide", d3.forceCollide(40))
     .force("charge", d3.forceManyBody().strength(-20).distanceMax(100));
   ```

3. **Updating Node Positions**:
   The simulation runs in a loop, continuously updating the positions of the nodes based on the applied forces. This is done using the `tick` event:
   ```javascript
   simulation.on("tick", function () {
     coordinates.value = JSON.parse(JSON.stringify(allNodes));
   });
   ```
   During each tick, the positions of the nodes are recalculated, and the `coordinates` object is updated with the new positions.

4. **Rendering Nodes and Links**:
   The nodes and links are rendered in the SVG based on the updated coordinates. For example, the links are drawn using `<line>` elements, and the nodes are represented by custom components:
   ```html
   <line
     v-for="term in visibleTerms"
     :key="term.uid"
     :x1="coordinates[term.uid].x"
     :y1="coordinates[term.uid].y"
     :x2="coordinates[term.type].x"
     :y2="coordinates[term.type].y"
   ></line>
   ```

5. **Interactivity**:
   The simulation allows for interactivity, such as dragging nodes. The drag behavior is defined with D3's drag events:
   ```javascript
   const dragstarted = (event) => {
     if (!event.active) simulation.alphaTarget(0.3).restart();
     event.subject.fx = event.subject.x;
     event.subject.fy = event.subject.y;
   };
   ```


## Update representation of projects in the selection chips

The representation of projects in the selection chips is configurable. You can specify the text displayed as well as the color of the chip. To do this, you need to modify the *config.json* file which is located in the /public directory of the code repository.

example for "cmip6" and "cmi6plus project"

```
{
  "projects": {
    "cmip6": {
      "label": "CMIP6",
      "color": "#458262"
    },
    "cmip6plus": {
      "label": "CMIP6 plus",
      "color": "#D9730F"
    }
  }
}
```

The configuration of a new project involves modifying the source code, rebuilding image and redeploying the front-end container.
