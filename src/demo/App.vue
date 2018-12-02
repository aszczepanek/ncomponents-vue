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

    <SelectDemo />

    <DropdownDemo />
  </div>
</template>

<script lang="ts">
import "./lib.styles.less";
import { Component, Vue } from "vue-property-decorator";
import TestCustomInput from "./TestCustomInput.vue";
import SelectDemo from "./SelectDemo.vue";
import DropdownDemo from "./DropdownDemo.vue";
import {
  DatepickerInput,
  DatepickerView,
  SelectView,
  Multiselect,
  SelectInput
} from "@/lib";
import { demoData } from '@/demo/demoData';

@Component({
  components: {
    TestCustomInput,
    SelectDemo,
    DropdownDemo
  }
})
export default class App extends Vue {
  toggled = true;
  name = "Olek";
  date = "2018-05-09";
  items = demoData.people;
  selectedItems = [this.items[0]];

  toggle() {
    this.toggled = !this.toggled;
  }

  clear() {
    this.selectedItems = [];
  }

  onEnter() {
    console.log("ON ENTER");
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
  margin-bottom: 200px;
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
