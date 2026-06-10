/**
 * Example Panel - entry point.
 *
 * DWC runs this module once when the plugin is loaded. Anything you do here at the top level
 * (registering routes, settings tabs, themes, i18n, event listeners) is how a plugin plugs itself
 * into DuetWebControl. This example does the simplest useful thing: it registers ONE new page.
 *
 * That page then:
 *   - appears in DWC's navigation menu (under "Control" here), and
 *   - can be embedded by the Flexible Layouts "Plugin page" widget, which is what the companion
 *     example layout does (see the gallery). Importing that layout without this plugin installed is
 *     how you test Flexible Layouts' dependency-aware import (it warns that "Example Panel" is needed).
 *
 * External plugins may only import DWC's *externalised* API surface - notably `@/plugins` and
 * `@/stores/*`. Importing other `@/...` internals will fail to resolve in the built bundle.
 */
import { registerRoute } from "@/plugins";

import ExamplePanelPage from "./ExamplePanelPage.vue";

// registerRoute(component, menu) adds a route + a navigation entry.
//   - The outer key ("Control") is the menu category. Valid categories include Control, Job,
//     Files, Settings, Plugins (they map to DWC's menu sections).
//   - The inner key ("ExamplePanel") is a unique route name.
//   - `path` is the URL. Keep plugin pages under /Plugins/<something> to avoid clashes.
//   - `translated: true` tells DWC the caption is literal display text, not an i18n key to look up.
registerRoute(ExamplePanelPage, {
	Control: {
		ExamplePanel: {
			icon: "mdi-puzzle-outline",
			caption: "Example Panel",
			translated: true,
			path: "/Plugins/ExamplePanel",
		},
	},
});
