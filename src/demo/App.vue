<template>
  <div id="app">
    <div>
      Demo app
    </div>

    <div>
      <div>
        Model: {{date}}
      </div>
      <datepicker-input v-model="date" model-format="yyyy-MM-dd" />
    </div>

    <div>
      <div>
        Model: {{selectedItems}}
      </div>
      <multiselect v-model="selectedItems" :items="items">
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

    <div>
      <div>
        Model: {{selectedItem}}
      </div>
      <select-view :items="items" @select="onItemSelected" />
    </div>
  </div>
</template>

<script lang="ts">
import "./lib.styles.less";
import { Component, Vue } from "vue-property-decorator";
import TestCustomInput from "./TestCustomInput.vue";
import {
  DatepickerInput,
  DatepickerView,
  SelectView,
  Multiselect
} from "@/lib";

@Component({
  components: {
    TestCustomInput,
    DatepickerView,
    DatepickerInput,
    SelectView,
    Multiselect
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
  selectedItem = this.items[0];
  selectedItems = [this.items[0]];

  toggle() {
    this.toggled = !this.toggled;
  }

  clear() {
    this.selectedItems = [];
  }

  onItemSelected(item: any) {
    this.selectedItem = item;
  }
}
</script>

<style lang="less">
#app {
  font-family: "Avenir", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}

.datepicker-view-container {
  display: inline-block;
  width: 300px;
  height: 300px;
}
</style>
