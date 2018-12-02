<script lang="ts">
import Vue, { CreateElement } from "vue";
import Component from "vue-class-component";
import DropdownView from "./DropdownView.vue";
import Popper, { Placement } from "popper.js";
import { Prop } from "vue-property-decorator";
import { mouseFollower } from "../utils/mouseFollower";

@Component
export default class Dropdown extends Vue {
  static defaultPlacement: Placement = "bottom-start";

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
    document.addEventListener("click", this.documentClickCallback);

    if (this.contextMenu) {
      mouseFollower.startFollowing();
    }
  }

  mounted() {
    this.$el.addEventListener(this.getTriggerEvent(), this.onTriggerCallback);
  }

  destroyed() {
    this.$el.removeEventListener(this.getTriggerEvent(), this.onTriggerCallback);
    document.removeEventListener("click", this.documentClickCallback);
    this.hide();
  }

  private getTriggerEvent() {
    return this.contextMenu ? 'contextmenu' : 'click';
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
    }
    else {
      this.toggle();
    }
  }

  getPopperReferenceObj(): Popper.ReferenceObject {
    if (this.contextMenu) {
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
</script>