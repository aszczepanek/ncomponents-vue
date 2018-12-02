<template>
  <div class="n-dropdown" @mousedown.prevent.stop>
    <ul>
      <li v-for="(item, i) in items" :key="i" @click="select(item)">
        {{item.label}}
      </li>
    </ul>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import { Prop } from "vue-property-decorator";

@Component
export default class DropdownView extends Vue {
  @Prop()
  items: any[] | undefined;

  created() {}

  select(item: any) {
    this.$emit("select", item);
  }
}
</script>