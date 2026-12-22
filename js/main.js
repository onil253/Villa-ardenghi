// Il numero di versione nei percorsi evita che il telefono usi file vecchi rimasti in memoria.
const V = "1797939443";
const { start } = await import("./app.js?v=" + V);
const mock = new URLSearchParams(location.search).has("prova");
const mod = mock ? await import("./mockdb.js?v=" + V) : await import("./db.js?v=" + V);
start(mod.connect);
