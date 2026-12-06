# CapZero Auth for Vue

A standalone browser application calls a separate Express API. The API handles the OIDC redirect and stores tokens. The browser sees an opaque HttpOnly cookie. Vite forwards login, callback, refresh, logout and API requests to the server under the same HTTPS origin.

[Open the CapZero Auth quickstart](https://docs.capzero.ai/auth/web-quickstarts/#vue)

1. Install Node.js 24 or later and run `npm ci`.
2. Open **Auth → Developer → Application settings** and register a **Development** application. Use `https://localhost:3000/callback`, `https://localhost:3000/signed-out` and `https://localhost:3000/api/me`. Copy `.env.example` to `.env` and enter the issuer, client ID and API resource.
3. Confirm the resource-server credential in the workspace with MFA. Put its ID and value in the server environment only. In **Users → All users**, invite an inbox you control.
4. Run `npm run api` in one terminal and `npm run dev` in another. Trust the local development certificate in your browser. Keep API configuration and session storage outside the client directory. Use a same-origin reverse proxy to the API after deployment.
5. Open `https://localhost:3000`, select **Sign in**, enter the code and call the protected API. **Refresh session** rotates the grant. **Sign out** revokes it. Revocation denies the next protected request. Use the sign-in button on the denied account page to authorize again in the same browser. When the issuer is unavailable, retry after it recovers.

Production needs its own CapZero registration, verified account and sender domains, server credential, and HTTPS front end. Keep cookies, authorization headers and callback query strings out of server logs. The sample API stores opaque sessions in SQLite on a single persistent Node instance. For multiple instances, share a transactional store. The server helper comes from the [public Express integration](https://github.com/Upved-org/capzero-auth-express) at the revision pinned in the lockfile.

`npm test` checks access refusals with synthetic settings. `npm run build` builds the application.

## Add to an existing application

Reuse the actions in client/src/customer.js from your Vue routes and render the returned identity as in client/src/App.vue. Keep the mounted auth and protected resource paths on a separate server as shown in api.js. Forward these paths under your front end’s HTTPS origin.
