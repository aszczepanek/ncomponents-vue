<template>
  <div class="n-dropdown n-select" @mousedown.prevent.stop>
    <ul>
      <li v-if="message">
        {{message}}
      </li>
      <li v-if="items && items.length === 0">
        {{noResultsMessage}}
      </li>
      <li v-for="(item, i) in items" :key="getItemKey(item)" :class="{focused: i == focusedIndex}" @click="select(item)">
        {{formatItemDisplay(item)}}
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import { Prop, Watch } from "vue-property-decorator";
import { keyCodes } from "@/lib/utils/keyCodeMap";
import { selectUtils } from '@/lib/utils/selectUtils';

@Component
export default class SelectView extends Vue {
  @Prop()
  items: any[] | undefined;
  @Prop()
  itemKey: string;
  @Prop()
  display?: string | Function;
  @Prop()
  message: string | undefined;
  @Prop({
    default: "Brak wyników"
  })
  noResultsMessage: string;

  focusedIndex = -1;

  created() {}

  select(item: any) {
    this.$emit("select", item);
  }

  getItemKey(item: any) {
    if (typeof item === "string") return item;

    return item[this.itemKey || "id"];
  }

  formatItemDisplay(item: any) {
    return selectUtils.formatItemDisplay(item, this.display);
  }

  selectFocused() {
    if (!this.items) return;

    const focusedItem = this.items[this.focusedIndex];
    if (focusedItem) {
      this.select(focusedItem);
    }
  }

  focusNext() {
    if (!this.items) return;

    this.focusedIndex = (this.focusedIndex + 1) % this.items.length;
    this.scrollToFocused();
  }

  focusPrev() {
    if (!this.items) return;

    this.focusedIndex--;
    if (this.focusedIndex < 0) this.focusedIndex = this.items.length - 1;
    this.scrollToFocused();
  }

  @Watch("items")
  resetFocusIndex() {
    this.focusedIndex = 0;
    this.scrollToFocused();
  }

  scrollToFocused() {
    Vue.nextTick(() => {
      let focusedEl = this.$el.querySelector(".focused");
      if (focusedEl) {
        focusedEl.scrollIntoView(false);
      }
    });
  }

  onKeydown(event: KeyboardEvent) {
    switch (event.keyCode) {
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

      case keyCodes.enter:
        event.preventDefault();
        event.stopPropagation();
        this.selectFocused();
        break;

      case keyCodes.tab:
        this.selectFocused();
        break;
        
      default:
        break;
    }
  }
}
</script>