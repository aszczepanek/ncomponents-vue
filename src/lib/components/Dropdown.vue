<script lang="ts">
import Vue, { CreateElement } from "vue";
import Component from "vue-class-component";
import DropdownView from "./DropdownView.vue";
import Popper, { Placement } from "popper.js";
import { Prop } from "vue-property-decorator";
import { mouseFollower } from "../utils/mouseFollower";

interface AdhocDropdownArgs {
  referenceElement: HTMLElement;
  items: any[];
  parent?: Vue;
  onSelect?: (item: any) => any;
  contextMenu?: boolean;
  placement?: Placement;
}

@Component
export default class Dropdown extends Vue {
  static defaultPlacement: Placement = "bottom-start";

  static adhoc(args: AdhocDropdownArgs) {
    const dropdown = new DropdownView({
      parent: args.parent,
      propsData: {
        items: args.items
      }
    });
    if (args.onSelect) {
      dropdown.$on("select", args.onSelect);
    }
    if (args.contextMenu) {
      mouseFollower.startFollowing();
    }
    dropdown.$mount();
    document.body.appendChild(dropdown.$el);
    const refObj = args.contextMenu
      ? getMouseReferenceObject()
      : args.referenceElement;
    const popper = new Popper(refObj, dropdown.$el, {
      placement: args.placement || Dropdown.defaultPlacement
    });

    const destroy = () => {
      document.removeEventListener("mousedown", destroy);
      document.removeEventListener("contextmenu", destroy);

      popper.destroy();
      dropdown.$el.remove();
      dropdown.$destroy();
    };

    Vue.nextTick(() => {
      document.addEventListener("mousedown", destroy);
      document.addEventListener("contextmenu", destroy);
    });

    return {
      dropdown,
      popper,
      destroy
    };
  }

  @Prop() placement?: Placement;
  @Prop() items: any[];
  @Prop(Boolean) contextMenu: boolean;

  popper?: Popper;
  dropdown?: DropdownView;

  onTriggerCallback: (ev: MouseEvent) => void;
  onSelectCallback: (value: any) => void;
  documentClickCallback: () => void;

  created() {
    this.onSelectCallback = (value: any) => this.onSelect(value);
    this.documentClickCallback = () => this.onDocumentClick();
    this.onTriggerCallback = ev => this.onTrigger(ev);
    document.addEventListener("mousedown", this.documentClickCallback);
    document.addEventListener("contextmenu", this.documentClickCallback);

    if (this.contextMenu) {
      mouseFollower.startFollowing();
    }
  }

  mounted() {
    this.$el.addEventListener(this.getTriggerEvent(), this.onTriggerCallback);
  }

  destroyed() {
    this.$el.removeEventListener(
      this.getTriggerEvent(),
      this.onTriggerCallback
    );
    document.removeEventListener("mousedown", this.documentClickCallback);
    document.removeEventListener("contextmenu", this.documentClickCallback);
    this.hide();
  }

  private getTriggerEvent() {
    return this.contextMenu ? "contextmenu" : "click";
  }

  render(h: CreateElement) {
    return this.$slots.default[0];
  }

  onDocumentClick() {
    this.hide();
  }

  onSelect(item: any) {
    this.$emit("select", item);
    this.hide();
  }

  onTrigger(ev: Event) {
    ev.stopPropagation();
    ev.preventDefault();

    if (this.contextMenu) {
      this.hide();
      this.show();
    } else {
      this.toggle();
    }
  }

  getPopperReferenceObj(): Popper.ReferenceObject {
    if (this.contextMenu) {
      return getMouseReferenceObject();
    } else {
      return this.$el;
    }
  }

  show() {
    if (this.dropdown) return;

    this.dropdown = new DropdownView({
      parent: this,
      propsData: {
        items: this.items
      }
    });
    this.dropdown.$on("select", this.onSelectCallback);
    this.dropdown.$mount();
    document.body.appendChild(this.dropdown.$el);
    this.popper = new Popper(this.getPopperReferenceObj(), this.dropdown.$el, {
      placement: this.placement || Dropdown.defaultPlacement
    });
  }

  hide() {
    if (this.popper) {
      this.popper.destroy();
      this.popper = undefined;
    }
    if (this.dropdown) {
      this.dropdown.$el.remove();
      this.dropdown.$destroy();
      this.dropdown = undefined;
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

function getMouseReferenceObject(): Popper.ReferenceObject {
  const mouse = mouseFollower.getLastPosition();
  return {
    getBoundingClientRect: () => ({
      width: 0,
      height: 0,
      left: mouse.clientX,
      right: mouse.clientX,
      top: mouse.clientY,
      bottom: mouse.clientY
    }),
    clientHeight: 0,
    clientWidth: 0
  };
}
</script>