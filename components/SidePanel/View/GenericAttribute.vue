<template>
  <div>
    <UrlLink v-if="attrKey === 'url'" :value="value" />
    <RorLink v-else-if="attrKey === 'ror'" :value="value" />
    <PartsList v-else-if="attrKey === 'parts'" :value="value" />
    <LocationDisplay v-else-if="attrKey === 'location'" :value="value" />
    <MembersList v-else-if="attrKey === 'members'" :value="value" />
    <TermIdDisplay
      v-else-if="attrKey === 'nominal_resolution'"
      :attrkey="'resolution'"
      :value="value"
    />
    <TermIdDisplay
      v-else-if="attrKey === 'realm'"
      :attrkey="attrKey"
      :value="value"
    />
    <TermIdDisplay
      v-else-if="attrKey === 'license'"
      :attrkey="attrKey"
      :value="value"
    />
    <TermIDList
      v-else-if="attrKey === 'variable_entry'"
      :attrkey="'variable'"
      :value="value"
    />
    <TermIDList
      v-else-if="attrKey === 'activity_participation'"
      :attrkey="'activity'"
      :value="value"
    />
    <TermDisplay
      v-else-if="attrKey === 'activity_id'"
      :attrkey="'activity'"
      :value="value"
    />
    <TermDisplay
      v-else-if="attrKey === 'parent_activity_id'"
      :attrkey="'activity'"
      :value="value"
    />
    <TermDisplay
      v-else-if="attrKey === 'parent_experiment_id'"
      :attrkey="'experiment'"
      :value="value"
    />
    <TermDisplay
      v-else-if="attrKey === 'product'"
      :attrkey="'product'"
      :value="value"
    />
    <TermDisplay
      v-else-if="attrKey === 'sub_experiment_id'"
      :attrkey="'sub_experiment'"
      :value="value"
    />
    <ModelComponentLinksView
      v-else-if="attrKey === 'model_component'"
      :value="value"
    />
    <TermIDList
      v-else-if="attrKey === 'additional_allowed_model_components'"
      :attrkey="'source_type'"
      :value="value"
    />
    <TermIDList
      v-else-if="attrKey === 'required_model_components'"
      :attrkey="'source_type'"
      :value="value"
    />
    <DefaultDisplay v-else :value="value" />
  </div>
</template>

<script>
import UrlLink from "./UrlLink.vue";
import RorLink from "./RorLink.vue";
import PartsList from "./PartsList.vue";
import LocationDisplay from "./LocationDisplay.vue";
import MembersList from "./MembersList.vue";
import DefaultDisplay from "./DefaultDisplay.vue";
import TermIdDisplay from "./TermIdDisplay.vue";
import ModelComponentLinksView from "./ModelComponentLinksView.vue";
import TermIDList from "./TermIDList.vue";
import TermDisplay from "./TermDisplay.vue";

export default {
  components: {
    UrlLink,
    RorLink,
    PartsList,
    LocationDisplay,
    MembersList,
    DefaultDisplay,
    TermIdDisplay,
    ModelComponentLinksView,
    TermIDList,
    TermDisplay,
  },
  props: {
    attrKey: {
      type: String,
      default: "",
    },
    value: {
      type: [String, Object, Number, Boolean, Array],
      default: () => "",
    },
  },
  methods: {
    isObject(val) {
      return val !== null && typeof val === "object";
    },
  },
};
</script>
