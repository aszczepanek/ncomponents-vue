<template>
  <input ref="input" type="text" class="n-datepicker" :value="viewValue" @blur="onBlur" @focus="onFocus" @input="onInput" @keydown="onKeydown" @mousewheel="onMouseWheel">
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import DatepickerView from "./DatepickerView.vue";
import Popper, { Placement } from "popper.js";
import { DateAdapter, dateAdapterFactory } from "../utils/dateAdapter";
import { Prop, Watch } from "vue-property-decorator";
import { isDate } from "../utils/typeHelpers";
import { inferDateFormat } from "../utils/dateFormatInferer";
import { datePartUpdater } from "../utils/datePartUpdater";
import { keyCodes } from '@/lib/utils/keyCodeMap';

@Component
export default class DatepickerInput extends Vue {
  static defaultModelFormat = "ISO8601";
  static defaultViewFormat = "yyyy-MM-dd";
  static defaultPlacement: Placement = "bottom-start";

  @Prop() value: string | Date | undefined;
  @Prop() modelFormat?: string;
  @Prop() viewFormat?: string;
  @Prop() placement?: Placement;

  popper?: Popper;
  datepicker?: DatepickerView;
  datepickerOnSelectCallback: (value: Date) => void;
  isInputFocused = false;

  modelDateAdapter: DateAdapter;
  viewDateAdapter: DateAdapter;

  created() {
    this.modelDateAdapter = dateAdapterFactory.getForFormat(
      this.modelFormat || DatepickerInput.defaultModelFormat
    );
    this.viewDateAdapter = dateAdapterFactory.getForFormat(
      this.viewFormat || DatepickerInput.defaultViewFormat
    );
    this.datepickerOnSelectCallback = (value: Date) => this.onDateSelect(value);
  }

  destroyed() {
    this.hide();
  }

  get viewValue() {
    if (this.isInputFocused) {
      return (this.$refs.input as HTMLInputElement).value;
    } else {
      const date = this.convertToDateModelValue(this.value);

      if (this.value && !date) return "?";
      else if (date) return this.viewDateAdapter.format(date);
      else return "";
    }
  }

  onFocus() {
    this.isInputFocused = true;
    this.show();
  }

  onBlur() {
    this.isInputFocused = false;
    this.hide();
  }

  onKeydown(ev: KeyboardEvent) {
    switch (ev.keyCode) {
      case keyCodes.downarrow:
        ev.preventDefault();
        ev.stopPropagation();
        if (ev.shiftKey) {
          this.addMonth(-1);
        }
        else {
          this.addDate(-1);
        }
        break;
      case keyCodes.uparrow:
        ev.preventDefault();
        ev.stopPropagation();
        if (ev.shiftKey) {
          this.addMonth(1);
        }
        else {
          this.addDate(1);
        }
        break;
      default:
        break;
    }
  }

  onMouseWheel(ev: WheelEvent) {
    const delta = ev.deltaY < 0 || ev.wheelDeltaY > 0 ? 1 : -1;
    const curDate = this.convertToDateModelValue(this.value);

    if (ev.shiftKey) {
      this.addMonth(delta);
    }
    else {
      this.addDate(delta);
    }
  }

  addDate(delta: number) {
    const curDate = this.convertToDateModelValue(this.value);
    if (curDate) {
      curDate.setDate(curDate.getDate() + delta);
      const viewValue = this.viewDateAdapter.format(curDate);
      (this.$refs.input as HTMLInputElement).value = viewValue;
      this.updateModel(curDate);
    }
  }

  addMonth(delta: number) {
    const curDate = this.convertToDateModelValue(this.value);
    if (curDate) {
      curDate.setMonth(curDate.getMonth() + delta);
      const viewValue = this.viewDateAdapter.format(curDate);
      (this.$refs.input as HTMLInputElement).value = viewValue;
      this.updateModel(curDate);
    }
  }

  onInput(ev: Event) {
    if (ev.target) {
      const parsedValue = this.parseInputValue(
        (ev.target as HTMLInputElement).value
      );
      this.updateModel(parsedValue);
    }
  }

  updateModel(newValue: string | Date | undefined) {
    const newModel = this.modelDateAdapter.format(newValue || "");
    this.$emit("input", newModel);
    this.$emit("change", newModel);
  }

  @Watch('value')
  updateDatepickerViewValue() {
    if (this.datepicker) {
      this.datepicker.externallySetValue = this.value;
      this.datepicker.updateCurrentDate();
    }
  }

  onDateSelect(value: Date) {
    const newModel = this.getModelWithDatePartUpdated(value);
    this.updateModel(newModel);
    (this.$refs.input as HTMLInputElement).blur();
  }

  convertToDateModelValue(value: any) {
    if (!value) return undefined;
    if (isDate(value)) return value;

    let result = this.modelDateAdapter.parse(value);

    if (!result) {
      const inferredDateFormat = inferDateFormat(value);
      if (inferredDateFormat) {
        const adapter = dateAdapterFactory.getForFormat(inferredDateFormat);
        result = adapter.parse(value);
      }
    }

    return result;
  }

  parseInputValue(value: string) {
    if (!value) return undefined; // TODO configurable

    const newDate = this.viewDateAdapter.parse(value);
    if (!newDate) {
      return this.value;
    } else {
      const newModelValue = this.getModelWithDatePartUpdated(newDate);
      return <Date | string>this.modelDateAdapter.format(newModelValue);
    }
  }

  getModelWithDatePartUpdated(newDate: Date) {
    var modelDate = this.convertToDateModelValue(this.value);
    return datePartUpdater.setDate(modelDate, newDate);
  }

  show() {
    if (this.datepicker) return;

    this.datepicker = new DatepickerView({
      parent: this,
      propsData: {
        value: this.value
      }
    });
    this.datepicker.$on("select", this.datepickerOnSelectCallback);
    this.datepicker.$mount();
    document.body.appendChild(this.datepicker.$el);
    this.popper = new Popper(this.$el, this.datepicker.$el, {
      placement: this.placement || DatepickerInput.defaultPlacement
    });
  }

  hide() {
    if (this.popper) {
      this.popper.destroy();
      this.popper = undefined;
    }
    if (this.datepicker) {
      this.datepicker.$off("select", this.datepickerOnSelectCallback);
      this.datepicker.$el.remove();
      this.datepicker.$destroy();
      this.datepicker = undefined;
    }
  }

  toggle() {
    if (this.popper) {
      this.hide();
    } else {
      this.show();
    }
  }
}
</script>