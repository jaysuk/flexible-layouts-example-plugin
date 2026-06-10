/**
 * Flexible Layouts Example - entry point.
 *
 * DWC runs this module once when the plugin loads. This example registers TWO routes to showcase the
 * two ways a plugin's UI gets surfaced inside Flexible Layouts:
 *
 *   1. a full PAGE   (ExamplePage.vue)  - a whole-page view, and
 *   2. a compact PANEL (ExamplePanel.vue) - a small component sized to sit in a grid cell.
 *
 * Both are registered under the **Plugins** menu category, so in DuetWebControl they appear grouped
 * together under "Plugins" in the navigation (and nowhere else). Flexible Layouts discovers every
 * plugin route automatically, so BOTH also appear in its **Add widget -> Plugins** palette, where you
 * drop the panel (or the page) onto one of your custom pages as a "Plugin page" widget.
 *
 * External plugins may only import DWC's externalised API (`@/plugins`, `@/stores/*`, vue, ...).
 */
import { registerRoute } from "@/plugins";

import ExamplePage from "./ExamplePage.vue";
import ExamplePanel from "./ExamplePanel.vue";

// The outer key is the menu category; DWC lower-cases it, so "Plugins" maps to the built-in
// `plugins` category (the purple puzzle section). Keep plugin paths under /Plugins/<id>/... so the
// owning plugin is correctly attributed when a layout that embeds them is exported.
registerRoute(ExamplePage, {
	Plugins: {
		FlexLayoutsExamplePage: {
			icon: "mdi-page-layout-body",
			caption: "Example Page",
			translated: true,
			path: "/Plugins/FlexLayoutsExample",
		},
	},
});

registerRoute(ExamplePanel, {
	Plugins: {
		FlexLayoutsExamplePanel: {
			icon: "mdi-card-outline",
			caption: "Example Panel",
			translated: true,
			path: "/Plugins/FlexLayoutsExample/Panel",
		},
	},
});
