import Vue from 'vue';
import Popper, { Placement } from "popper.js";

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

interface AdhocDropdownArgs {
  referenceElement: HTMLElement;
  items: any[];
  parent?: Vue;
  onSelect?: (item: any) => any;
  contextMenu?: boolean;
  placement?: Placement;
}

interface AdhocDropdownReturn {
  dropdown: DropdownView;
  popper: Popper;
  destroy(): void;
}

declare class Dropdown extends Vue {
  static defaultPlacement: Placement;
  static adhoc(args: AdhocDropdownArgs): AdhocDropdownReturn;

  show(): void;
  hide(): void;
}

declare class DropdownView extends Vue {
}