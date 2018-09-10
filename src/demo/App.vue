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
      <multiselect v-model="selectedItems" :items="items" />
    </div>

    <div>
      <div>
        Model: {{selectedItem}}
      </div>
      <select-view :items="items" @select="onItemSelected"/>
    </div>
  </div>
</template>

<script lang="ts">
import "./lib.styles.less";
import { Component, Vue } from "vue-property-decorator";
import TestCustomInput from "./TestCustomInput.vue";
import { DatepickerInput, DatepickerView, SelectView, Multiselect } from "@/lib";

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
      label: "Jan"
    },
    {
      id: 2,
      label: 'Grześ'
    },
    {
      id: 3,
      label: 'Krzyś'
    },
    {
      id: 4,
      label: 'Jerzy'
    }
  ];
  selectedItem = this.items[0];
  selectedItems = [this.items[0]];

  toggle() {
    this.toggled = !this.toggled;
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
