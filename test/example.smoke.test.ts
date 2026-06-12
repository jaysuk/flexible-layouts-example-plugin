import { describe, expect, it } from "vitest";
import { mountInDwc } from "dwc-plugin-test-kit";

import ExamplePage from "../src/ExamplePage.vue";
import ExamplePanel from "../src/ExamplePanel.vue";

/** Both surfaces this template demonstrates must mount cleanly against the kit's DWC stubs. */
describe("example plugin smoke", () => {
	it("mounts the full page", () => {
		const wrapper = mountInDwc(ExamplePage);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});

	it("mounts the compact panel (also used as the embeddable component)", () => {
		const wrapper = mountInDwc(ExamplePanel);
		expect(wrapper.exists()).toBe(true);
		wrapper.unmount();
	});
});
