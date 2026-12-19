import * as clock from "./widgets/clock.js";

const app = document.getElementById("app");
const ctx = { size: "8x4", sendAction: () => {} };  // stub ctx until the socket exists
clock.mount(app, ctx);