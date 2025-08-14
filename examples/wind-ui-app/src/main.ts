import { createApp } from "vue";
import App from "./App.vue";
import WindUI from "../../../storehouse";
import "@wind-ui/theme/src/index.scss";
const app = createApp(App);
app.use(WindUI);
app.mount("#app");
