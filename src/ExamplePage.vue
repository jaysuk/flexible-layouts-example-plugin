<!--
  Example Page - a full-page view contributed by the plugin.

  This is the "page" half of the example: a whole-page route. In DWC it's reachable from
  Plugins -> Example Page; in Flexible Layouts you can embed it on a custom page with a "Plugin page"
  widget. It reads the object model and sends a code, the two things most plugin UIs need.

  Vuetify components (v-container, v-card, ...) are provided globally by DWC - no imports needed.
-->
<template>
	<v-container class="py-4">
		<v-card max-width="560" class="mx-auto">
			<v-card-title class="d-flex align-center">
				<v-icon class="me-2">mdi-page-layout-body</v-icon>
				Example Page
			</v-card-title>

			<v-card-text>
				<p class="mb-3 text-medium-emphasis">
					A full page contributed by the <strong>Flexible Layouts Example</strong> plugin. Use it as a
					template for a whole-page plugin view, or embed it inside a Flexible Layouts layout.
				</p>

				<v-list density="compact" class="bg-transparent">
					<v-list-item prepend-icon="mdi-printer-3d" title="Machine" :subtitle="machineName" />
					<v-list-item prepend-icon="mdi-state-machine" title="Status" :subtitle="status" />
					<v-list-item prepend-icon="mdi-thermometer" title="Tool 0 temperature" :subtitle="tool0Temp" />
				</v-list>

				<v-btn color="primary" prepend-icon="mdi-message-text" class="mt-2" :loading="sending" @click="sayHello">
					Show a message on the machine
				</v-btn>
				<div class="text-caption text-medium-emphasis mt-1">Sends <code>M117</code> to the Duet.</div>
			</v-card-text>
		</v-card>
	</v-container>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";

import { useMachineStore } from "@/stores/machine";

const machine = useMachineStore();

const machineName = computed(() => machine.model.network?.name || machine.model.boards?.[0]?.name || "Duet");
const status = computed(() => machine.model.state?.status ?? "unknown");
const tool0Temp = computed(() => {
	const heater = machine.model.heat?.heaters?.[machine.model.tools?.[0]?.heaters?.[0] ?? -1];
	return typeof heater?.current === "number" ? `${heater.current.toFixed(1)} °C` : "—";
});

const sending = ref(false);
async function sayHello(): Promise<void> {
	sending.value = true;
	try {
		await machine.sendCode('M117 "Hello from the Example Page!"');
	} finally {
		sending.value = false;
	}
}
</script>
