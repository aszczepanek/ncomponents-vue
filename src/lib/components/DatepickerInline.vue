<template>
  
</template>

<script lang="ts">
import Vue from 'vue'
import Component from 'vue-class-component';
import { DateAdapter, dateAdapterFactory } from '@/lib/utils/dateAdapter';
import { Prop } from 'vue-property-decorator';

@Component
export default class DatepickerInline extends Vue {
  @Prop() modelFormat?: string;
  @Prop() viewFormat?: string;
  
  modelDateAdapter: DateAdapter;
  viewDateAdapter: DateAdapter;

  created() {
    this.modelDateAdapter = dateAdapterFactory.getForFormat(this.modelFormat || 'ISO8601');
    this.viewDateAdapter = dateAdapterFactory.getForFormat(this.viewFormat || 'd.MM.yyyy');
  }
}
</script>