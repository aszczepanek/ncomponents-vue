<template functional>
  <div class="panel panel-default">
    <div class="panel-heading">
      <h3 class="panel-title">
        <slot name="header" />
      </h3>
    </div>
    <div class="panel-body">
      <slot/>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";

@Component({
  name: "b-panel"
})
export default class BPanel extends Vue {}
</script>