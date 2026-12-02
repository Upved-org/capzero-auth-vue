// This process owns the API credential and the OIDC session. Vite proxies the five registered routes.
process.env.PORT ||= "3001";
await import(
  new URL(
    "./server.js",
    new URL("../", import.meta.resolve("capzero-auth-express")),
  )
);
