import Vue from 'vue'
import App from './demo/App.vue'
import 'bootstrap/dist/css/bootstrap.css'
import Popper from 'popper.js';

Popper.Defaults.modifiers!.preventOverflow!.boundariesElement = 'window';

Vue.config.productionTip = false

new Vue({
  render: h => h(App)
}).$mount('#app')
