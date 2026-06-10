# Flexible Layouts Example — a DuetWebControl plugin

A small, heavily-commented DWC plugin that showcases the **two ways a plugin's UI appears inside the
[Flexible Layouts](https://github.com/jaysuk/Flexible-Layouts) plugin**:

1. a full **page** (`src/ExamplePage.vue`), and
2. a compact **panel** (`src/ExamplePanel.vue`) designed to sit in a grid cell.

Use it as a **starter template** for your own DWC plugin, and as the **dependency** featured by the
Flexible Layouts example gallery layout (so you can test dependency-aware import).

## Where things show up

Both are registered as routes under the **Plugins** menu category (`src/index.ts`), so:

- In **DuetWebControl** they appear together under **Plugins → Example Page / Example Panel** in the
  navigation — and nowhere else.
- In **Flexible Layouts** they appear automatically in **Add widget → Plugins**. Flexible Layouts
  discovers every plugin route; you drop either one onto a custom page as a *Plugin page* widget. The
  compact panel is the one you'll usually want in a grid cell.

You do **not** add these via Flexible Layouts' *Manage pages* dialog — that's only for your own custom
pages. Plugin pages appear in the navigation by themselves once the plugin is installed and started.

```
plugin.json            manifest (id: FlexLayoutsExample)
src/index.ts           entry — registers the page + panel routes under "Plugins"
src/ExamplePage.vue    the full-page view
src/ExamplePanel.vue   the compact, embeddable panel
```

## Build & install

Uses the same `dwc-plugin-*` tooling as Flexible Layouts (provided by the `dwc-plugin-test-kit` devDep).

```sh
npm install
DWC_DIR=/path/to/DuetWebControl npm run typecheck
DWC_DIR=/path/to/DuetWebControl npm run verify-build   # -> FlexLayoutsExample-1.0.0.zip
```

Install the ZIP via **Settings → General → Plugins → Install plugin**, then **Start** it.

## Make it your own

1. Change `id`, `name`, `author`, `homepage` in `plugin.json` (the `id` must be unique).
2. Rename the routes / paths / captions in `src/index.ts` (keep paths under `/Plugins/<id>/…`).
3. Build your UI in the two `.vue` files — or add more routes, a settings tab, etc.

> External plugins may only import DWC's externalised API (`@/plugins`, `@/stores/*`, `vue`,
> `vue-router`, `pinia`, `vuetify/components`, `@duet3d/*`). Other `@/...` internals won't resolve.

MIT licensed — copy freely.
