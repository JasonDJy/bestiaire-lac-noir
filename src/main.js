import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";

const app = createApp(App);

// Pinia est installé au démarrage, jamais dans une vue chargée à la demande :
// toutes les vues partagent ainsi la même mémoire.
app.use(createPinia());
app.use(router);

app.mount("#app");
