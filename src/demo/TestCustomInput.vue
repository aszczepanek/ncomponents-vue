<template>
  <div>
    <input :value="value" @keydown="onKeydown" @input="onInput">
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import { Prop } from 'vue-property-decorator';

@Component
export default class TestCustomInput extends Vue {
  @Prop() value: any;

  onInput(ev: Event) {
    console.log('oninput', ev);
    const inputEl = ev.target as HTMLInputElement;
    if (inputEl) {
      //this.$emit('input', inputEl.value);
    }
    return false;
  }

  onKeydown(ev: KeyboardEvent) {
    console.log('onkeydown', ev);
    ev.preventDefault();
    return false;
  }
}
</script>

