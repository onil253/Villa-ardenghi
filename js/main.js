import { start } from "./app.js";
const mock = new URLSearchParams(location.search).has("prova");
const mod = mock ? await import("./mockdb.js") : await import("./db.js");
start(mod.connect);
