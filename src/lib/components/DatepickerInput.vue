<template>
  <input ref="input" type="text" class="n-datepicker" :value="viewValue"
    @blur="onBlur" @focus="onFocus" @input="onInput" @keydown="onKeydown">
</template>

<script lang="ts">
import Vue from "vue";
import Component from "vue-class-component";
import DatepickerView from "./DatepickerView.vue";
import Popper, { Placement } from "popper.js";
import { DateAdapter, dateAdapterFactory } from "../utils/dateAdapter";
import { Prop } from "vue-property-decorator";
import { isDate } from "../utils/typeHelpers";
import { inferDateFormat } from "../utils/dateFormatInferer";
import { datePartUpdater } from "../utils/datePartUpdater";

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

  onKeydown(ev: KeyboardEvent) {}

  onInput(ev: Event) {
    if (ev.target) {
      const parsedValue = this.parseInputValue(
        (ev.target as HTMLInputElement).value
      );
      const newModel = this.modelDateAdapter.format(parsedValue || "");
      this.$emit("input", parsedValue);
    }
  }

  onDateSelect(value: Date) {
    const newModel = this.getModelWithDatePartUpdated(value);
    const newModelValue = this.modelDateAdapter.format(newModel);
    this.$emit("input", newModelValue);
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
      parent: this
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