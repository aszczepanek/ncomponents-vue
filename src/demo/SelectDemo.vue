<template>
  <BPanel>
    <template slot="header">Select</template>
    <div>
      <div>Model: {{selectedItem}}</div>
      <SelectInput :items="items" v-model="selectedItem"/>
      <button @click="setOutOfListValue">Set out of list value</button>
      <button @click="setIncompatibleObjectValue">Set incompatible object value</button>
    </div>
    <div>
      <div>Custom display</div>
      <SelectInput :items="items" v-model="selectedItem" display="lastName"/>
    </div>
    <div>
      <div>Custom display fn</div>
      <SelectInput :items="items" v-model="selectedItem" :display="customItemFormat"/>
    </div>
    <div>
      <div>Non strict</div>
      <SelectInput :items="items" v-model="selectedItem" nonStrict/>
    </div>
    <div>
      <div>Item key as model
        <br>
        Model: {{selectedItemByKey}}
      </div>
      <SelectInput :items="items" v-model="selectedItemByKey" itemKeyAsModel/>
    </div>
    <div>
      <div>Plain strings array
        <br>
        Model: {{selectedString}}
      </div>
      <SelectInput :items="strings" v-model="selectedString"/>
    </div>
    <div>
      <div>Plain numbers array
        <br>
        Model: {{selectedNumber}}
      </div>
      <SelectInput :items="numbers" v-model="selectedNumber"/>
    </div>
  </BPanel>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import { demoData } from "./demoData";

@Component
export default class SelectDemo extends Vue {
  items = demoData.people;
  strings = demoData.strings;
  numbers = [0,1,2,3,4];

  selectedItem = this.items[0];
  selectedItemByKey = this.items[0].id;
  selectedString = "test";
  selectedNumber = 3;

  created() {
    for (let i = 0; i < 50; i++) {
      this.strings.push(`number ${i}`);
    }
  }

  customItemFormat(item: any) {
    return `${item.id}: ${item.label.toUpperCase()}`;
  }

  setOutOfListValue() {
    this.selectedItem = {
      id: 99,
      label: "Test",
      lastName: "Test 2"
    };
  }

  setIncompatibleObjectValue() {
    this.selectedItem = <any>{
      age: 29
    };
  }
}
</script>