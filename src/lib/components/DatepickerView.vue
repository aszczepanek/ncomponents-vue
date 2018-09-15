<template>
  <div class="n-datepicker-view" @click.stop.prevent @mousedown.stop.prevent @mousewheel="onMouseWheel">
    <table>
      <thead>
        <tr>
          <th>
            <button @click="prevMonth()" v-html="prevMonthHtml">
            </button>
          </th>
          <th colspan="5">
            {{currentDate | date('LLLL yyyy')}}
          </th>
          <th>
            <button @click="nextMonth()" v-html="nextMonthHtml">
            </button>
          </th>
        </tr>
        <tr>
          <th v-for="d in daysOfWeek" :key="d.label">
            {{d.label}}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(week, i) in weeks" :key="i">
          <td v-for="d in week" :key="d.label">
            <button @click="select(d)" :class="{selected: d.isSelected, muted: d.isMuted}">
              {{d.label}}
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import { Prop, Watch } from "vue-property-decorator";
import { isDate } from "../utils/typeHelpers";
import { formatDate, parseISO } from "../utils/dateUtils";
import { DateAdapter } from '../utils/dateAdapter';

interface DateViewItem {
  date: Date;
  label: number;
  isMuted: boolean;
  isSelected: boolean;
}

@Component({
  filters: {
    date: formatDate
  }
})
export default class DatepickerView extends Vue {
  static prevMonthHtml = '<';
  static nextMonthHtml = '>';
  static firstDayOfWeek = 1;

  @Prop() value?: any;

  externallySetValue?: any;
  prevMonthHtml = DatepickerView.prevMonthHtml;
  nextMonthHtml = DatepickerView.nextMonthHtml;
  firstDayOfWeek = DatepickerView.firstDayOfWeek;
  currentDate: Date;
  daysOfWeek: Array<{ label: string }>;
  weeks: DateViewItem[][] = [];
  

  created() {
    this.currentDate = this.getFocusDate();
    this.generateDaysInWeek();
    this.generateMonth();
  }

  onMouseWheel(ev: WheelEvent) {
    const delta = ev.deltaY < 0 || ev.wheelDeltaY > 0 ? 1 : -1;
    if (delta < 0) {
      this.prevMonth();
    }
    else {
      this.nextMonth();
    }
  }

  prevMonth() {
    this.currentDate.setMonth(this.currentDate.getMonth() - 1);
    this.generateMonth();
  }

  nextMonth() {
    this.currentDate.setMonth(this.currentDate.getMonth() + 1);
    this.generateMonth();
  }

  @Watch('value')
  updateCurrentDate() {
    this.currentDate = this.getFocusDate();
    this.generateMonth();
  }

  select(d: DateViewItem) {
    this.$emit('select', d.date);
  }

  generateDaysInWeek() {
    this.daysOfWeek = [];
    var dayNames: any = {};

    var d = new Date();
    for (var i = 0; i < 7; i++) {
      dayNames[d.getDay()] = formatDate(d, "EEE");
      d.setDate(d.getDate() + 1);
    }

    var idx = this.firstDayOfWeek;
    for (i = 0; i < 7; i++) {
      this.daysOfWeek.push({
        label: dayNames[idx]
      });
      idx = (idx + 1) % 7;
    }
  }

  generateMonth() {
    var currentModel = this.getFocusDate();
    var date = this.currentDate;
    var month = date.getMonth();
    var year = date.getFullYear();
    var d = new Date(date.getFullYear(), date.getMonth(), 1);
    if (d.getDay() === 0 && d.getDay() != this.firstDayOfWeek) {
      d.setDate(d.getDate() - 7 + this.firstDayOfWeek);
    } else {
      d.setDate(d.getDate() - d.getDay() + this.firstDayOfWeek);
    }

    this.weeks = [];
    while (
      (d.getMonth() <= month && d.getFullYear() <= year) ||
      d.getTime() < date.getTime()
    ) {
      var week = [];

      for (var i = 0; i < 7; i++) {
        week.push({
          date: new Date(d),
          label: d.getDate(),
          isMuted:
            date.getMonth() != d.getMonth() ||
            date.getFullYear() != d.getFullYear(),
          isSelected:
            currentModel &&
            currentModel.getDate() == d.getDate() &&
            currentModel.getMonth() == d.getMonth() &&
            currentModel.getFullYear() == d.getFullYear()
        });
        d.setDate(d.getDate() + 1);
      }

      this.weeks.push(week);
    }
  }

  getFocusDate() {
    return parseISO(this.externallySetValue || this.value || "") || new Date();
  }
}
</script>