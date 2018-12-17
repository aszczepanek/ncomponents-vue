<template>
  <BPanel>
    <template slot="header">Dropdown</template>
    <div>
      <div>Model: {{selectedItem}}</div>
      <div>
        <Dropdown :items="items" @select="onSelect">
          <button>Dropdown on button</button>
        </Dropdown>
      </div>
      <div>
        <Dropdown :items="items" @select="onSelect" contextMenu>
          <div style="height: 50px; width: 300px; border: 1px solid #000">
            Right mouse bottom mode
          </div>
        </Dropdown>
      </div>
      <div>
        Adhoc dropdown :
        <div style="height: 50px; width: 300px; border: 1px solid #000" @contextmenu="adhocClick">
            contextmenu mode
        </div>
      </div>
    </div>
  </BPanel>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import { demoData, DemoItem } from "./demoData";
import { Dropdown } from '@/lib';

@Component
export default class DropdownDemo extends Vue {
  items = demoData.people;
  
  selectedItem = this.items[0];

  onSelect(item: DemoItem) {
    this.selectedItem = item;
  }

  adhocClick(ev: MouseEvent) {
    ev.preventDefault();
    Dropdown.adhoc({
      referenceElement: ev.target as HTMLElement,
      items: demoData.people,
      contextMenu: true,
      onSelect: (item: any) => {
        this.selectedItem = item;
      }
    });
  }
}
</script>