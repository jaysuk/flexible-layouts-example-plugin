# Example Panel — a minimal DuetWebControl plugin

A tiny, heavily-commented DWC plugin that registers **one new page**. Use it as:

- a **starter template** for building your own DWC plugin, and
- the **dependency** featured by the [Flexible Layouts](https://github.com/jaysuk/Flexible-Layouts)
  example gallery layout — so you can test Flexible Layouts' dependency-aware import.

## What it does

`src/index.ts` calls `registerRoute(...)` to add a page at `/Plugins/ExamplePanel` (it appears in the
**Control** menu). `src/ExamplePanelPage.vue` is the page itself: it reads live state from the object
model (machine name, status, tool temperature) and sends an `M117` message to the Duet on a button
press. That's the whole plugin — three files plus the manifest.

```
plugin.json              manifest (id, name, version, dwcVersion)
src/index.ts             entry — registers the route
src/ExamplePanelPage.vue the page component
```

## Build & install

This plugin uses the same `dwc-plugin-*` tooling as Flexible Layouts.

```sh
npm install
# point at a DuetWebControl checkout to build against:
DWC_DIR=/path/to/DuetWebControl npm run typecheck
DWC_DIR=/path/to/DuetWebControl npm run verify-build
```

`verify-build` produces `ExamplePanel-1.0.0.zip`. Install it in DWC via **Settings → General →
Plugins → Install plugin**, then **Start** it. The new page appears under **Control → Example Panel**.

## Using it with Flexible Layouts

Once installed, add a **Plugin page** widget in a Flexible Layouts page and pick *Example Panel*, or
import the example gallery layout that already embeds it. If you import that layout **without** this
plugin installed, Flexible Layouts will warn you that *Example Panel* is required — that's the
dependency check working as intended.

## Make it your own

1. Change `id`, `name`, `author`, `homepage` in `plugin.json` (the `id` must be unique).
2. Rename the route name / `path` / `caption` in `src/index.ts`.
3. Build your UI in `ExamplePanelPage.vue` (or add more routes / a settings tab — see the DWC plugin
   docs and the Flexible Layouts source for richer examples).

> External plugins may only import DWC's externalised API (`@/plugins`, `@/stores/*`, `vue`,
> `vue-router`, `pinia`, `vuetify/components`, `@duet3d/*`). Other `@/...` internals won't resolve in
> the built bundle.

MIT licensed — copy freely.
