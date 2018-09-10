<template>
  <ul class="n-dropdown n-multiselect-view" @click.prevent.stop>
    <li v-for="(item, i) in items" :key="getItemKey(item)"
      :class="{focused: i == focusedIndex, selected: isSelected(item)}"
      @click="select(item)">
      {{formatItemDisplay(item)}}
    </li>
  </ul>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import { Prop, Watch } from "vue-property-decorator";

@Component
export default class MultiselectView extends Vue {
  @Prop() items: any[] | undefined;
  @Prop() selected: any[] | undefined;
  @Prop() itemKey: string;
  @Prop() display: string;

  focusedIndex = -1;

  created() {
  }

  select(item: any) {
    this.$emit("select", item);
  }

  isSelected(item: any) {
    const key = this.getItemKey(item);
    return (this.selected || []).filter(x => this.getItemKey(x) == key).length;
  }

  getItemKey(item: any) {
    return item[this.itemKey || 'id'];
  }

  formatItemDisplay(item: any) {
    return item[this.display || 'label'];
  }
}
</script>