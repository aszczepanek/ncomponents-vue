<template>
  <input ref="input" type="text" class="n-select" :value="viewValue" @blur="onBlur" @focus="onFocus" @input="onInput" @keydown="onKeydown" @click.prevent.stop="onClick">
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import SelectView from "./SelectView.vue";
import { selectUtils } from "../utils/selectUtils";
import Popper, { Placement } from "popper.js";
import { Prop, Watch } from "vue-property-decorator";
import { keyCodes } from '@/lib/utils/keyCodeMap';

@Component
export default class SelectInput extends Vue {
  static defaultPlacement: Placement = "bottom-start";

  @Prop() value: any | undefined;
  @Prop() items: any[];
  @Prop() itemKey: string;
  @Prop(Boolean) itemKeyAsModel: boolean;
  @Prop() display?: string | Function;
  @Prop() placement?: Placement;
  @Prop(Boolean) nonStrict: boolean;

  popper?: Popper;
  selectView?: SelectView;
  onSelectCallback: (value: any) => void;
  documentClickCallback: () => void;
  isInputFocused = false;
  filterToken = '';

  created() {
    this.onSelectCallback = (value: any) => this.onSelect(value);
    this.documentClickCallback = () => this.onDocumentClick();
    document.addEventListener("click", this.documentClickCallback);
  }

  destroyed() {
    this.hide();
    document.removeEventListener("click", this.documentClickCallback);
  }

  onDocumentClick() {
    this.hide();
  }

  get viewValue() {
    if (this.isInputFocused) {
      return this.getInputElement().value;
    } else {
      return this.formatModelDisplay();
    }
  }

  get filteredItems() {
    let result = this.items || [];

    if ((this.value === undefined || this.value === null || this.nonStrict)  && this.filterToken) {
      result = result.filter(x => {
        const display = this.formatItemDisplay(x).toLowerCase();
        return display.indexOf(this.filterToken) >= 0;
      });
    }

    return result;
  }

  getInputElement(): HTMLInputElement {
    return this.$refs.input as HTMLInputElement;
  }

  formatModelDisplay(): string {
    if (this.value === undefined || this.value == null) {
      return '';
    }
    else {
      if (this.itemKeyAsModel) {
        const item = this.items.filter(x => this.getItemKey(x) == this.value)[0];
        return this.formatItemDisplay(item || this.value);
      }
      else {
        return this.formatItemDisplay(this.value);
      }
    }
  }

  formatItemDisplay(item: any): string {
    return selectUtils.formatItemDisplay(item, this.display);
  }

  getItemKey(item: any) {
    if (typeof item === 'string') return item;
    
    return item[this.itemKey || "id"];
  }

  onFocus() {
    this.isInputFocused = true;
    this.getInputElement().select();
    this.show();
  }

  onBlur() {
    this.isInputFocused = false;
    this.hide();
  }

  onClick() {
    this.show();
  }

  onKeydown(ev: KeyboardEvent) {
    switch (ev.keyCode) {
      case keyCodes.downarrow:
      case keyCodes.uparrow:
        ev.preventDefault();
        ev.stopPropagation();
        this.selectView && this.selectView.onKeydown(ev);
        if (!this.selectView) this.show();
        break;
      case keyCodes.enter:
      case keyCodes.tab:
        this.selectView && this.selectView.onKeydown(ev);
        break;
      default:
        break;
    }
  }

  onInput(ev: Event) {
    if (!this.nonStrict) {
      this.updateModel(undefined);
    }
    else {
      this.updateModel((ev.target as HTMLInputElement).value);
    }

    if (!this.selectView) this.show();
    this.updateFilterToken();
  }

  updateFilterToken() {
    this.filterToken = this.getInputElement().value.toLowerCase();
  }

  updateModel(newValue: any | undefined) {
    let modelValue = newValue;

    if (this.itemKeyAsModel && newValue !== undefined) {
      modelValue = this.getItemKey(newValue);
    }

    this.$emit("input", modelValue);
    this.$emit("change", modelValue);
    if (!this.isInputFocused || newValue !== undefined) {
      this.getInputElement().value = this.formatItemDisplay(newValue);
    }
  }

  onSelect(value: any) {
    this.updateModel(value);
    this.hide();
    //this.getInputElement().blur();
  }

  @Watch('filteredItems')
  updateChild() {
    if (this.selectView) {
      this.selectView.$props.items = this.filteredItems;
    }
  }

  show() {
    this.updateFilterToken();

    if (this.selectView) return;

    this.selectView = new SelectView({
      propsData: {
        itemKey: this.itemKey,
        display: this.display,
        items: this.filteredItems
      }
    });
    this.selectView.$on("select", this.onSelectCallback);
    this.selectView.$mount();
    this.selectView.$el.style.minWidth = `${this.$el.clientWidth}px`;
    document.body.appendChild(this.selectView.$el);
    this.popper = new Popper(this.$el, this.selectView.$el, {
      placement: this.placement || SelectInput.defaultPlacement
    });
  }

  hide() {
    if (this.popper) {
      this.popper.destroy();
      this.popper = undefined;
    }
    if (this.selectView) {
      this.selectView.$off("select", this.onSelectCallback);
      this.selectView.$el.remove();
      this.selectView.$destroy();
      this.selectView = undefined;
    }
  }

  toggle() {
    if (this.popper) {
      this.hide();
    } else {
      this.show();
    }
  }
}
</script>