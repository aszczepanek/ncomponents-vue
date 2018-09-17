<template>
  <input ref="input" type="text" class="n-select" :value="viewValue" @blur="onBlur" @focus="onFocus" @input="onInput" @keydown="onKeydown" @click.prevent.stop="onClick">
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import SelectView from "./SelectView.vue";
import Popper, { Placement } from "popper.js";
import { Prop, Watch } from "vue-property-decorator";
import { keyCodes } from '@/lib/utils/keyCodeMap';

@Component
export default class SelectInput extends Vue {
  static defaultPlacement: Placement = "bottom-start";

  @Prop() value: any | undefined;
  @Prop() items: any[];
  @Prop() itemKey: string;
  @Prop() display: string;
  @Prop() placement?: Placement;

  popper?: Popper;
  selectView?: SelectView;
  onSelectCallback: (value: any) => void;
  documentClickCallback: () => void;
  isInputFocused = false;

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
    console.log('Document click');
    this.hide();
  }

  get viewValue() {
    if (this.isInputFocused) {
      return (this.$refs.input as HTMLInputElement).value;
    } else {
      return this.formatModelDisplay();
    }
  }

  formatModelDisplay() {
    if (!this.value) {
      return '';
    }
    else {
      return this.formatItemDisplay(this.value);
    }
  }

  formatItemDisplay(item: any) {
    return item[this.display || "label"];
  }

  getItemKey(item: any) {
    return item[this.itemKey || "id"];
  }

  onFocus() {
    this.isInputFocused = true;
    this.show();
  }

  onBlur() {
    console.log('ON BLUR');
    this.isInputFocused = false;
    this.hide();
  }

  onClick() {
    this.show();
  }

  onKeydown(ev: KeyboardEvent) {
    switch (ev.keyCode) {
      case keyCodes.downarrow:
        break;
      case keyCodes.uparrow:
        break;
      default:
        break;
    }
  }

  onInput(ev: Event) {
    this.updateModel(undefined);
  }

  updateModel(newValue: any | undefined) {
    this.$emit("input", newValue);
    this.$emit("change", newValue);
    (this.$refs.input as HTMLInputElement).value = this.formatItemDisplay(newValue);
  }

  onSelect(value: any) {
    console.log('On select', value);
    this.updateModel(value);
    this.hide();
    //(this.$refs.input as HTMLInputElement).blur();
  }

  show() {
    if (this.selectView) return;

    this.selectView = new SelectView({
      parent: this,
      propsData: {
        items: this.items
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
    console.log('HIDE');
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