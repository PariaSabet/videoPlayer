<script setup lang="ts">
import type { DeviceMode } from '@/types';

defineProps<{ device: DeviceMode }>();
const emit = defineEmits<{ (e: 'update:device', value: DeviceMode): void }>();
</script>

<template>
  <div class="topbar">
    <div class="brand"><span class="brand-dot">▶</span> Stream</div>
    <div class="device-toggle">
      <button :class="{ active: device === 'desktop' }" @click="emit('update:device', 'desktop')">
        Desktop
      </button>
      <button :class="{ active: device === 'tv' }" @click="emit('update:device', 'tv')">TV</button>
    </div>
  </div>
</template>

<style scoped>
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 21px;
  letter-spacing: -0.02em;
}
.brand-dot {
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: linear-gradient(135deg, var(--accent), #9d7dff);
  display: grid;
  place-items: center;
  font-size: 14px;
}
.device-toggle {
  display: flex;
  gap: 4px;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 4px;
}
.device-toggle button {
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-family: var(--font);
  font-size: 13px;
  font-weight: 500;
  padding: 7px 14px;
  border-radius: 7px;
  cursor: pointer;
  transition: all 0.18s ease;
}
.device-toggle button.active {
  background: var(--accent);
  color: #fff;
}
.device-toggle button:hover:not(.active) {
  color: var(--text);
}

@media (max-width: 860px) {
  .device-toggle {
    display: none;
  }
}
</style>
