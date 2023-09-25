# Bun Web-Standard API

A compact JSON API running on Bun 1.0 with Hono. Bun executes the TypeScript entry point directly, and Hono handles requests through the standard `Request` and `Response` model.

## Run it

Install Bun 1.0, then:

```sh
bun install
bun run start
```

For development with automatic restarts:

```sh
bun run dev
```

The server listens on `http://localhost:3000` and exposes `/` plus `/health`.

There is no separate transpile or bundle step in this project. TypeScript loading, package installation, script execution, and the HTTP server all come from one runtime.
