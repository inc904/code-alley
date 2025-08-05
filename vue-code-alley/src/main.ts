import { createApp } from "vue";
import "./styles/index.css";
import App from "./App.vue";
import vHighLight from "./directive/v-high-light.ts";
import vSlideIn from "./directive/v-slide-in.js";

// 自定义指令

const app = createApp(App);
app.directive("highlight", vHighLight);
app.directive("slide-in", vSlideIn);

app.mount("#app");
