<template>
  <div id="app" class="container">
    <b-panel>
      <template slot="header">
        Datepicker
      </template>
      <div>
        Model: {{date}}
      </div>
      <datepicker-input v-model="date" model-format="yyyy-MM-dd" @keydown.native.enter="onEnter" />
    </b-panel>

    <b-panel>
      <template slot="header">
        Multiselect
      </template>

      <div class="mb-20">
        Model: {{selectedItems}}
      </div>

      <div class="mb-20">
        Default selected template:<br />
        <multiselect v-model="selectedItems" :items="items" filterable container="local" @keydown.enter="onEnter" />
      </div>

      <div>
        Custom selected template:<br />
        <multiselect v-model="selectedItems" :items="items" @keydown.enter="onEnter">
          <template slot="selected-items" slot-scope="{ selected }">
            <ul>
              <li v-for="s in selected" :key="s.id">
                {{s.label}}
              </li>
            </ul>
            <div v-if="!selected.length">Brak</div>
            <button @click="clear">Clear</button>
          </template>
        </multiselect>
      </div>
    </b-panel>

    <b-panel>
      <template slot="header">
        Select
      </template>
      <div>
        <div>
          Model: {{selectedItem}}
        </div>
        <select-input :items="items" v-model="selectedItem" />
        <button @click="setSelectInputOutOfListValue">Set out of list value</button>
        <button @click="setSelectInputIncompatibleObjectValue">Set incompatible object value</button>
      </div>

      <div>
        <div>
          Custom display
        </div>
        <select-input :items="items" v-model="selectedItem" display="lastName"/>
      </div>

      <div>
        <div>
          Custom display fn
        </div>
        <select-input :items="items" v-model="selectedItem" :display="customSelectItemFormat"/>
      </div>

      <div>
        <div>
          Non strict
        </div>
        <select-input :items="items" v-model="selectedItem" nonStrict />
      </div>

      <div>
        <div>
          Item key as model<br/>
          Model: {{selectedItemByKey}}
        </div>
        <select-input :items="items" v-model="selectedItemByKey" itemKeyAsModel/>
      </div>

      <div>
        <div>
          Plain strings array<br/>
          Model: {{selectedString}}
        </div>
        <select-input :items="strings" v-model="selectedString"/>
      </div>
      
    </b-panel>
  </div>
</template>

<script lang="ts">
import "./lib.styles.less";
import { Component, Vue } from "vue-property-decorator";
import TestCustomInput from "./TestCustomInput.vue";
import BPanel from "./BPanel.vue";
import {
  DatepickerInput,
  DatepickerView,
  SelectView,
  Multiselect,
  SelectInput
} from "@/lib";

@Component({
  components: {
    TestCustomInput,
    DatepickerView,
    DatepickerInput,
    SelectView,
    Multiselect,
    SelectInput,
    BPanel
  }
})
export default class App extends Vue {
  toggled = true;
  name = "Olek";
  date = "2018-05-09";
  items = [
    {
      id: 1,
      label: "Jan",
      lastName: "Kowal"
    },
    {
      id: 2,
      label: "Grześ",
      lastName: "Hardy"
    },
    {
      id: 3,
      label: "Krzyś",
      lastName: "Pyś"
    },
    {
      id: 4,
      label: "Jerzy",
      lastName: "Leży"
    }
  ];
  strings = [
    'test',
    'dwa',
    'trzy',
    'cztery'
  ];
  selectedItem = this.items[0];
  selectedItems = [this.items[0]];
  selectedItemByKey = this.items[0].id;
  selectedString = 'test';

  created() {
    for (let i = 0; i < 50; i++) {
      this.strings.push(`number ${i}`);
    }
  }

  toggle() {
    this.toggled = !this.toggled;
  }

  clear() {
    this.selectedItems = [];
  }

  onItemSelected(item: any) {
    this.selectedItem = item;
  }

  customSelectItemFormat(item: any) {
    return `${item.id}: ${item.label.toUpperCase()}`;
  }

  onEnter() {
    console.log("ON ENTER");
  }

  setSelectInputOutOfListValue() {
    this.selectedItem = {
      id: 99,
      label: 'Test',
      lastName: 'Test 2'
    };
  }

  setSelectInputIncompatibleObjectValue() {
    this.selectedItem = <any>{
      age: 29
    };
  }
}
</script>

<style lang="less">
#app {
  font-family: "Avenir", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  margin-top: 60px;
}

.datepicker-view-container {
  display: inline-block;
  width: 300px;
  height: 300px;
}

.mb-20 {
  margin-bottom: 20px;
}
</style>
