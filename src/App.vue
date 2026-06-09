<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, provide, ref, watch } from 'vue';
import TopBar from './components/TopBar.vue';
import VideoPlayer from './components/VideoPlayer.vue';
import NowMeta from './components/NowMeta.vue';
import StatsStrip from './components/StatsStrip.vue';
import PlaylistPanel from './components/PlaylistPanel.vue';
import { useHlsPlayer } from './composables/useHlsPlayer';
import { playerKey } from './composables/playerKey';
import { playlist } from './data/playlist';
import type { DeviceMode } from './types';

const player = useHlsPlayer();
provide(playerKey, player);

const device = ref<DeviceMode>('desktop');
const activeIdx = ref(0);
const active = computed(() => playlist[activeIdx.value]);
const isLive = computed(() => active.value.dur === 'Live');

function select(index: number) {
  activeIdx.value = index;
}

watch(activeIdx, () => player.loadSource(active.value.src));

onMounted(() => player.loadSource(active.value.src));
onBeforeUnmount(() => player.destroy());
</script>

<template>
  <div class="app">
    <TopBar v-model:device="device" />

    <div class="layout" :class="{ tv: device === 'tv' }">
      <div class="main">
        <VideoPlayer :device="device" :is-live="isLive" />
        <NowMeta :episode="active" />
        <StatsStrip />
      </div>

      <PlaylistPanel :episodes="playlist" :active-idx="activeIdx" @select="select" />
    </div>

    <!-- <div class="note">
      <b>What this demonstrates:</b> Vue 3 (Composition API + <code>&lt;script setup&gt;</code>) driving an
      HLS.js adaptive-streaming player. Real ABR with manual quality override, live buffer / bitrate /
      dropped-frame telemetry, and a single component tree that re-flows for desktop, mobile, and a 10-foot
      TV layout. Toggle Desktop / TV to see the same player adapt its controls and navigation model.
    </div> -->
  </div>
</template>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
  align-items: start;
}
.layout.tv {
  grid-template-columns: 1fr;
  max-width: 920px;
  margin: 0 auto;
}

.note {
  margin-top: 40px;
  padding: 16px 18px;
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: 12px;
  font-size: 13px;
  color: var(--text-dim);
  line-height: 1.6;
}
.note b {
  color: var(--text);
  font-weight: 600;
}
.note code {
  background: var(--bg-card);
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 12px;
}

@media (max-width: 860px) {
  .layout {
    grid-template-columns: 1fr;
  }
}
</style>
