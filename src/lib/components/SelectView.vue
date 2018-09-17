<template>
  <div class="n-dropdown n-select" @mousedown.prevent.stop>
    <ul>
      <li v-if="message">
        {{message}}
      </li>
      <li v-if="items && items.length === 0">
        {{noResultsMessage}}
      </li>
      <li v-for="(item, i) in items" :key="item.id" :class="{focused: i == focusedIndex}" @click="select(item)">
        {{formatItemDisplay(item)}}
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import { Prop, Watch } from "vue-property-decorator";

@Component
export default class SelectView extends Vue {
  @Prop() items: any[] | undefined;
  @Prop() message: string | undefined;
  @Prop({
    default: "Brak wyników"
  })
  noResultsMessage: string;

  focusedIndex = -1;

  created() {}

  select(item: any) {
    this.$emit("select", item);
  }

  formatItemDisplay(item: any) {
    if (item.label) {
      return item.label;
    }
  }
}
</script>