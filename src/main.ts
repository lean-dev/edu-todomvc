import { createApp } from "vue";
import { createPinia } from "pinia";

// Import main app component and styles
import App from "./app.vue";
import "./app.css";

const app = createApp(App);
app.use(createPinia());
app.mount("#app");
