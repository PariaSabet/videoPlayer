<script setup lang="ts">
import { inject, ref } from 'vue';
import { playerKey } from '@/composables/playerKey';
import { formatTime } from '@/composables/useHlsPlayer';

const player = inject(playerKey);
if (!player) throw new Error('PlayerControls must be used within a player provider');

const {
  scrubRef,
  progress,
  playing,
  muted,
  current,
  duration,
  levels,
  currentLevel,
  autoQuality,
  activeLevelLabel,
  currentQualityLabel,
  togglePlay,
  skip,
  toggleMute,
  goFullscreen,
  seek,
  setQuality,
} = player;

const qMenu = ref(false);

function pickQuality(i: number) {
  setQuality(i);
  qMenu.value = false;
}
</script>

<template>
  <div class="controls">
    <div class="scrub" ref="scrubRef" @click="seek">
      <div class="scrub-fill" :style="{ width: progress + '%' }"></div>
    </div>
    <div class="ctrl-row">
      <button class="ctrl-btn" @click="togglePlay">{{ playing ? '❚❚' : '▶' }}</button>
      <button class="ctrl-btn" @click="skip(-10)">⟲</button>
      <button class="ctrl-btn" @click="skip(10)">⟳</button>
      <span class="time">{{ formatTime(current) }} / {{ formatTime(duration) }}</span>
      <div class="spacer"></div>
      <div class="quality-pill">
        <button @click="qMenu = !qMenu">{{ currentQualityLabel }}</button>
        <div class="quality-menu" v-if="qMenu">
          <button :class="{ sel: autoQuality }" @click="pickQuality(-1)">
            Auto
            <span v-if="autoQuality && activeLevelLabel">· {{ activeLevelLabel }}</span>
          </button>
          <button
            v-for="(lvl, i) in levels"
            :key="i"
            :class="{ sel: !autoQuality && currentLevel === i }"
            @click="pickQuality(i)"
          >
            {{ lvl.height }}p
          </button>
        </div>
      </div>
      <button class="ctrl-btn" @click="toggleMute">{{ muted ? '🔇' : '🔊' }}</button>
      <button class="ctrl-btn" @click="goFullscreen">⛶</button>
    </div>
  </div>
</template>

<style scoped>
.controls {
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.scrub {
  width: 100%;
  height: 5px;
  background: rgba(255, 255, 255, 0.22);
  border-radius: 99px;
  cursor: pointer;
  position: relative;
}
.scrub-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 99px;
  position: relative;
}
.scrub-fill::after {
  content: '';
  position: absolute;
  right: -6px;
  top: 50%;
  transform: translateY(-50%);
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #fff;
  opacity: 0;
  transition: opacity 0.15s;
}
.scrub:hover .scrub-fill::after {
  opacity: 1;
}
.ctrl-row {
  display: flex;
  align-items: center;
  gap: 16px;
}
.ctrl-btn {
  background: transparent;
  border: none;
  color: #fff;
  cursor: pointer;
  font-size: 19px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  transition: background 0.15s;
}
.ctrl-btn:hover {
  background: rgba(255, 255, 255, 0.14);
}
.time {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.82);
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
}
.spacer {
  flex: 1;
}
.quality-pill {
  position: relative;
}
.quality-pill > button {
  background: rgba(255, 255, 255, 0.13);
  border: none;
  color: #fff;
  font-family: var(--font);
  font-size: 12px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 7px;
  cursor: pointer;
  letter-spacing: 0.03em;
}
.quality-menu {
  position: absolute;
  bottom: 38px;
  right: 0;
  background: #1a2236;
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 6px;
  min-width: 130px;
  box-shadow: var(--shadow);
}
.quality-menu button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: transparent;
  border: none;
  color: var(--text);
  font-family: var(--font);
  font-size: 13px;
  padding: 8px 10px;
  border-radius: 6px;
  cursor: pointer;
}
.quality-menu button:hover {
  background: var(--bg-card);
}
.quality-menu button.sel {
  color: var(--accent-hot);
  font-weight: 600;
}
</style>
