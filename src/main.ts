import Vue from 'vue'
import App from './demo/App.vue'
import 'bootstrap/dist/css/bootstrap.css'
import Popper from 'popper.js';
import BPanel from '@/demo/BPanel.vue';
import {
  DatepickerInput,
  Multiselect,
  SelectInput,
  Dropdown
} from "@/lib";

Popper.Defaults.modifiers!.preventOverflow!.boundariesElement = 'window';

Vue.config.productionTip = false

Vue.component('BPanel', BPanel);
Vue.component('DatepickerInput', DatepickerInput);
Vue.component('SelectInput', SelectInput);
Vue.component('Multiselect', Multiselect);
Vue.component('Dropdown', Dropdown);

new Vue({
  render: h => h(App)
}).$mount('#app')
