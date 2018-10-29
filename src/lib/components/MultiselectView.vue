<template>
  <div class="n-dropdown n-multiselect-view" @click.prevent.stop>
    <div v-if="filterable">
      <input type="text" ref="filterInput" v-autofocus v-model="filterToken" @keydown="onKeydown">
    </div>
    <ul>
      <li v-for="(item, i) in filteredItems" :key="getItemKey(item)" :class="{focused: i == focusedIndex, selected: isSelected(item)}" @click="select(item)">
        {{formatItemDisplay(item)}}
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import { Prop, Watch } from "vue-property-decorator";
import { keyCodes } from '@/lib/utils/keyCodeMap';

@Component({
  directives: {
    autofocus: {
      inserted($el) {
        Vue.nextTick(() => $el.focus());
      }
    }
  }
})
export default class MultiselectView extends Vue {
  @Prop() items: any[] | undefined;
  @Prop() selected: any[] | undefined;
  @Prop() itemKey: string;
  @Prop() display: string;
  @Prop(Boolean) filterable: boolean;

  focusedIndex = -1;
  filterToken = '';

  created() {}

  get filteredItems() {
    if (!this.filterable || !this.filterToken || !this.items) return this.items || [];
    const token = this.filterToken.toLowerCase();

    return this.items.filter(x => this.formatItemDisplay(x).toLowerCase().indexOf(token) >= 0);
  }

  onKeydown(event: KeyboardEvent) {
    switch(event.keyCode) {
      case keyCodes.downarrow:
        event.preventDefault();
        event.stopPropagation();
        this.focusNext();
        break;
      case keyCodes.uparrow:
        event.preventDefault();
        event.stopPropagation();
        this.focusPrev();
        break;
      case keyCodes.space:
        event.preventDefault();
        event.stopPropagation();
        this.toggleFocused();
        break;
      default:
        break;
    }
  }

  focusInput() {
    if (this.$refs.filterInput) {
      (this.$refs.filterInput as HTMLInputElement).focus();
    }
  }

  focusNext() {
    this.focusedIndex = (this.focusedIndex + 1) % this.filteredItems.length;
  }

  focusPrev() {
    this.focusedIndex--;
    if (this.focusedIndex < 0) this.focusedIndex = this.filteredItems.length - 1;
  }

  @Watch('filterToken')
  resetFocusIndex() {
    if (this.filterToken) {
      this.focusedIndex = 0;
    }
    else {
      this.focusedIndex = -1;
    }
  }

  toggleFocused() {
    const focusedItem = this.filteredItems[this.focusedIndex];
    if (!focusedItem) return;

    this.select(focusedItem);
  }

  select(item: any) {
    this.$emit("select", item);
  }

  isSelected(item: any) {
    const key = this.getItemKey(item);
    return (this.selected || []).filter(x => this.getItemKey(x) == key).length;
  }

  getItemKey(item: any) {
    return item[this.itemKey || "id"];
  }

  formatItemDisplay(item: any): string {
    return item[this.display || "label"];
  }
}
</script>