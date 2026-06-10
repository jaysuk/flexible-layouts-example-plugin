<!--
  Example Panel - a COMPACT component contributed by the plugin.

  This is the "panel" half of the example. Unlike the page, it's built to sit in a small grid cell:
  it fills its container (`fill-height`, no page-level v-container or fixed max-width) so it looks
  right when dropped into a Flexible Layouts grid via Add widget -> Plugins -> "Example Panel".

  Design tips for a good embeddable panel:
   - fill the cell (height: 100%) and let content scroll if needed,
   - avoid page margins / fixed widths,
   - keep it self-contained (read the object model, send codes).
-->
<template>
	<v-card class="fill-height d-flex flex-column" variant="flat">
		<v-card-title class="d-flex align-center py-2">
			<v-icon size="small" class="me-2">mdi-card-outline</v-icon>
			<span class="text-subtitle-2">Example Panel</span>
		</v-card-title>

		<v-card-text class="flex-grow-1 d-flex flex-column justify-center py-2">
			<div class="d-flex align-baseline">
				<span class="text-h4 font-weight-medium">{{ tool0Temp }}</span>
				<span class="text-caption text-medium-emphasis ms-2">tool 0</span>
			</div>
			<div class="text-caption text-medium-emphasis mt-1">{{ machineName }} · {{ status }}</div>
		</v-card-text>

		<v-card-actions class="pt-0">
			<v-btn size="small" variant="tonal" color="primary" block prepend-icon="mdi-message-text"
				   :loading="sending" @click="sayHello">
				Say hello
			</v-btn>
		</v-card-actions>
	</v-card>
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
		await machine.sendCode('M117 "Hello from the Example Panel!"');
	} finally {
		sending.value = false;
	}
}
</script>
