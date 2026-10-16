# Angular microfrontend playground

An Angular host that loads remotes built with Angular, React, Preact, Vue, Svelte, Lit, Solid, Stencil, Qwik, and vanilla web components — via Module Federation, Native Federation, web components, and iframes.

Inspired by [Manfred Steyer](https://github.com/manfredsteyer)'s microfrontend examples.

## Projects

| Folder | Port | Role |
| --- | --- | --- |
| `backend/` | 8080 | Mock REST API (`apps.json`) |
| `host-angular/` | 4200 | Angular shell / navigation |
| `remote-angular-nf/` | 4201 | Angular Native Federation remote |
| `remote-angular-mf/` | 4202 | Angular Module Federation remote |
| `remote-angular-iframe/` | 4203 | Standalone Angular app in an iframe |
| `remote-react-mf/` | 4204 | React 18 web component via Module Federation |
| `remote-vue-mf/` | 4205 | Vue 3 web component via Module Federation |
| `remote-svelte-mf/` | 4206 | Svelte 4 web component via Module Federation |
| `remote-lit-mf/` | 4207 | Lit 3 web component via Module Federation |
| `remote-solid-mf/` | 4208 | SolidJS web component via Module Federation |
| `remote-vanilla-mf/` | 4209 | Framework-free custom element via Module Federation |
| `remote-preact-mf/` | 4210 | Preact web component via Module Federation |
| `remote-stencil-mf/` | 4211 | Stencil web component via Module Federation |
| `remote-qwik-mf/` | 4212 | Qwik CSR web component via Module Federation |

## Quick start

```bash
npm install
npm run install:all
npm start
```

Open [http://localhost:4200](http://localhost:4200).

### VS Code / Cursor launch profiles

Use the Run and Debug panel:

- **Start all** — backend, host, and every remote
- Or launch any single app from the configuration list (`backend`, `host-angular`, `remote-preact-mf`, …)

Profiles live in [`.vscode/launch.json`](./.vscode/launch.json).

## Manual start (per project)

1. `cd` into a project folder
2. `npm install`
3. `npm start`
4. Host: [http://localhost:4200](http://localhost:4200)

## GitHub Pages

A full GitHub Pages demo is usually not practical here: remotes use absolute `remoteEntry` URLs, need CORS / correct `publicPath`, and Native Federation is not a simple static drop-in. Local `npm start` or the VS Code **Start all** profile is the supported way to run the sample.
