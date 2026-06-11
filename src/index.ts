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
 * It ALSO shows the third, most direct way (DWC 3.7.0-alpha.7+): `registerEmbeddableComponent`
 * publishes a component straight into a layout's widget palette - no route or menu entry needed -
 * carrying its own palette metadata (caption/icon/description/default size) and unregistering itself
 * cleanly when the plugin is stopped or reloaded.
 *
 * External plugins may only import DWC's externalised API (`@/plugins`, `@/stores/*`, vue, ...).
 */
import { registerEmbeddableComponent, registerRoute, unregisterEmbeddableComponent } from "@/plugins";
import Events from "@/utils/events";

import ExamplePage from "./ExamplePage.vue";
import ExamplePanel from "./ExamplePanel.vue";

const PLUGIN_ID = "FlexLayoutsExample";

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

// 3. Embeddable component (DWC 3.7.0-alpha.7+). This is the most direct path: the same panel is
// published straight to a layout's "Add widget -> Plugins" palette as a first-class tile, with its
// own metadata, WITHOUT needing a route or a navigation entry. `id` must be stable and namespaced
// (a saved layout stores it); a layout that embeds this falls back to a "needs plugin" placeholder
// when the plugin isn't loaded. `caption` is an i18n key unless `translated: true`.
const EMBEDDABLE_ID = `${PLUGIN_ID}.StatusCard`;
registerEmbeddableComponent({
	id: EMBEDDABLE_ID,
	pluginId: PLUGIN_ID,
	caption: "Example status card",
	translated: true,
	icon: "mdi-card-account-details-outline",
	description: "Tool-0 temperature + a hello button, contributed straight to the widget palette.",
	author: "Flexible Layouts",
	component: ExamplePanel,
	defaultSize: { w: 4, h: 5 },
	machineMode: "any",
});

// Tidy up when this plugin is stopped or reloaded, so the palette tile doesn't linger or double up.
// (Routes are torn down for us; embeddable components are explicitly owned by the registering plugin.)
Events.on("dwcPluginUnloaded", (id: string) => {
	if (id === PLUGIN_ID) {
		unregisterEmbeddableComponent(EMBEDDABLE_ID);
	}
});
