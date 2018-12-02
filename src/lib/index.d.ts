import Vue from 'vue';
import { Placement } from "popper.js";

declare class DatepickerInput extends Vue {
  static defaultModelFormat: string;
  static defaultViewFormat: string;
  static defaultPlacement: Placement;

  show(): void;
  hide(): void;
  toggle(): void;
}

declare class DatepickerView extends Vue {
  static prevMonthHtml: string;
  static nextMonthHtml: string;
  static firstDayOfWeek: number;
}

declare class SelectInput extends Vue {
  static defaultPlacement: Placement;

  show(): void;
  hide(): void;
  toggle(): void;
}

declare class Multiselect extends Vue {
  static defaultPlacement: Placement;

  show(): void;
  hide(): void;
  toggle(): void;
}

declare class Dropdown extends Vue {
  static defaultPlacement: Placement;

  show(): void;
  hide(): void;
}