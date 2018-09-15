<template>
  <div class="n-multiselect" @focus="onFocus" tabindex="0" @click.prevent.stop>
    <slot name="selected-items" :selected="selected">
      {{formatSelectedItems()}}
    </slot>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import Popper, { Placement } from "popper.js";
import { Prop } from "vue-property-decorator";
import MultiselectView from './MultiselectView.vue';

@Component
export default class Multiselect extends Vue {
  static defaultPlacement: Placement = "bottom-start";

  @Prop() items: any[] | undefined;
  @Prop() value: any[] | undefined;
  @Prop() itemKey: string;
  @Prop() display: string;
  @Prop(Boolean) filterable: boolean;
  @Prop() placement?: Placement;

  popper?: Popper;
  multiselectView?: MultiselectView;
  multiselectViewOnSelectCallback: (item: any) => void;
  documentClickCallback: () => void;

  created() {
    this.multiselectViewOnSelectCallback = (item: any) => this.onItemSelect(item);
    this.documentClickCallback = () => this.onDocumentClick();
    document.addEventListener('click', this.documentClickCallback);
  }

  destroyed() {
    this.hide();
    document.removeEventListener('click', this.documentClickCallback);
  }

  onDocumentClick() {
    this.hide();
  }

  onFocus() {
    this.show();
  }

  formatSelectedItems() {
    return this.selected.map(x => this.formatItemDisplay(x)).join(', ') || '-';
  }

  formatItemDisplay(item: any) {
    return item[this.display || 'label'];
  }

  getItemKey(item: any) {
    return item[this.itemKey || 'id'];
  }

  onItemSelect(item: any) {
    let newModel = this.selected;

    const key = this.getItemKey(item);
    const existingItem = newModel.filter(x => this.getItemKey(x) == key)[0];
    if (existingItem) {
      const idx = newModel.indexOf(existingItem);
      newModel.splice(idx, 1);
    }
    else {
      newModel.push(item);
    }

    this.$emit('input', newModel);
  }

  get selected() {
    return this.value || [];
  }

  show() {
    if (this.multiselectView) return;

    this.multiselectView = new MultiselectView({
      parent: this,
      propsData: {
        items: this.items,
        selected: this.selected,
        itemKey: this.itemKey,
        display: this.display,
        filterable: this.filterable
      }
    });
    this.multiselectView.$on("select", this.multiselectViewOnSelectCallback);
    this.multiselectView.$mount();
    this.multiselectView.$el.style.minWidth = `${this.$el.clientWidth}px`;
    document.body.appendChild(this.multiselectView.$el);
    this.popper = new Popper(this.$el, this.multiselectView.$el, {
      placement: this.placement || Multiselect.defaultPlacement
    });
  }

  hide() {
    if (this.popper) {
      this.popper.destroy();
      this.popper = undefined;
    }
    if (this.multiselectView) {
      this.multiselectView.$off("select", this.multiselectViewOnSelectCallback);
      this.multiselectView.$el.remove();
      this.multiselectView.$destroy();
      this.multiselectView = undefined;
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