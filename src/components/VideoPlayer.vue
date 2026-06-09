<script setup lang="ts">
import { inject, onBeforeUnmount, ref } from 'vue';
import { playerKey } from '@/composables/playerKey';
import PlayerControls from './PlayerControls.vue';
import type { DeviceMode } from '@/types';

defineProps<{ device: DeviceMode; isLive: boolean }>();

const player = inject(playerKey);
if (!player) throw new Error('VideoPlayer must be used within a player provider');

const { videoRef, buffering, togglePlay, onTime, onMeta } = player;

const showControls = ref(false);
let ctrlTimer: ReturnType<typeof setTimeout> | undefined;

function nudgeControls() {
  showControls.value = true;
  clearTimeout(ctrlTimer);
  ctrlTimer = setTimeout(() => (showControls.value = false), 2600);
}

onBeforeUnmount(() => clearTimeout(ctrlTimer));
</script>

<template>
  <div class="player-wrap" @mousemove="nudgeControls">
    <video
      ref="videoRef"
      playsinline
      @click="togglePlay"
      @timeupdate="onTime"
      @progress="onTime"
      @waiting="buffering = true"
      @playing="buffering = false"
      @loadedmetadata="onMeta"
    ></video>

    <div class="badge-live" v-if="isLive"><span class="dot"></span> LIVE</div>

    <div class="loading-spin" v-if="buffering"><div class="spinner"></div></div>

    <div class="player-overlay" :class="{ show: device === 'tv' || showControls }">
      <PlayerControls />
    </div>
  </div>
</template>

<style scoped>
.player-wrap {
  background: #000;
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  position: relative;
  aspect-ratio: 16 / 9;
}
.player-wrap video {
  width: 100%;
  height: 100%;
  display: block;
  background: #000;
}

.player-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.78) 0%, rgba(0, 0, 0, 0) 42%);
  opacity: 0;
  transition: opacity 0.25s ease;
  pointer-events: none;
}
.player-wrap:hover .player-overlay,
.player-overlay.show {
  opacity: 1;
  pointer-events: auto;
}

.badge-live {
  position: absolute;
  top: 16px;
  left: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(0, 0, 0, 0.55);
  padding: 5px 11px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
}
.badge-live .dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ff4d4d;
  animation: pulse 1.6s infinite;
}
@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

.loading-spin {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  pointer-events: none;
}
.spinner {
  width: 46px;
  height: 46px;
  border: 3px solid rgba(255, 255, 255, 0.2);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
