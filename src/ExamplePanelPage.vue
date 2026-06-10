<!--
  Example Panel - the page component.

  A deliberately small, well-commented panel showing the three things most plugin pages need:
    1. reading live machine state from the object model (`useMachineStore().model`),
    2. showing a derived/reactive read-out, and
    3. sending a G/M-code back to the machine on a user action.

  Vuetify components (v-card, v-btn, ...) are provided globally by DWC - you don't import them.
-->
<template>
	<v-container class="py-4">
		<v-card max-width="520" class="mx-auto">
			<v-card-title class="d-flex align-center">
				<v-icon class="me-2">mdi-puzzle-outline</v-icon>
				Example Panel
			</v-card-title>

			<v-card-text>
				<p class="mb-3 text-medium-emphasis">
					This page comes from the <strong>Example Panel</strong> plugin - a minimal template for
					building your own DuetWebControl plugin, and the dependency featured by the Flexible
					Layouts example layout.
				</p>

				<!-- 1 + 2: live read-outs from the object model -->
				<v-list density="compact" class="bg-transparent">
					<v-list-item prepend-icon="mdi-printer-3d" title="Machine" :subtitle="machineName" />
					<v-list-item prepend-icon="mdi-state-machine" title="Status" :subtitle="status" />
					<v-list-item prepend-icon="mdi-thermometer" title="Tool 0 temperature" :subtitle="tool0Temp" />
				</v-list>

				<!-- 3: send a code back to the machine -->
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

// `machine.model` is DWC's reactive object model - the same tree you see in the Object Model Browser.
// Read defensively: fields can be null/absent depending on the firmware and connection state.
const machineName = computed(() => machine.model.network?.name || machine.model.boards?.[0]?.name || "Duet");
const status = computed(() => machine.model.state?.status ?? "unknown");
const tool0Temp = computed(() => {
	const heater = machine.model.heat?.heaters?.[machine.model.tools?.[0]?.heaters?.[0] ?? -1];
	return typeof heater?.current === "number" ? `${heater.current.toFixed(1)} °C` : "—";
});

// Sending codes: `sendCode` returns a promise that resolves with the machine's reply.
const sending = ref(false);
async function sayHello(): Promise<void> {
	sending.value = true;
	try {
		await machine.sendCode('M117 "Hello from the Example Panel plugin!"');
	} finally {
		sending.value = false;
	}
}
</script>
