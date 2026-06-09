<script setup lang="ts">
import type { Episode } from '@/types';

defineProps<{ episodes: Episode[]; activeIdx: number }>();
const emit = defineEmits<{ (e: 'select', index: number): void }>();
</script>

<template>
  <div class="playlist">
    <h3>Up Next</h3>
    <div class="eps">
      <div
        v-for="(ep, i) in episodes"
        :key="i"
        class="ep"
        :class="{ active: i === activeIdx }"
        @click="emit('select', i)"
      >
        <div class="ep-thumb">
          <div class="grad" :style="{ background: ep.grad }"></div>
          <div class="playicon">▶</div>
          <span class="dur">{{ ep.dur }}</span>
        </div>
        <div class="ep-info">
          <div class="t">{{ ep.title }}</div>
          <div class="s">{{ ep.creator }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.playlist h3 {
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-dim);
  margin-bottom: 14px;
}
.ep {
  display: flex;
  gap: 12px;
  padding: 9px;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.15s;
  border: 1px solid transparent;
}
.ep:hover {
  background: var(--bg-elev);
}
.ep.active {
  background: var(--bg-elev);
  border-color: var(--border);
}
.ep-thumb {
  width: 104px;
  aspect-ratio: 16 / 9;
  border-radius: 8px;
  flex-shrink: 0;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #1e2740, #2a3654);
}
.ep-thumb .grad {
  position: absolute;
  inset: 0;
}
.ep-thumb .dur {
  position: absolute;
  bottom: 5px;
  right: 5px;
  background: rgba(0, 0, 0, 0.72);
  font-size: 10px;
  padding: 2px 5px;
  border-radius: 4px;
  font-variant-numeric: tabular-nums;
}
.ep-thumb .playicon {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 20px;
  opacity: 0;
  transition: opacity 0.15s;
}
.ep:hover .ep-thumb .playicon {
  opacity: 1;
}
.ep.active .ep-thumb .playicon {
  opacity: 1;
}
.ep-info {
  flex: 1;
  min-width: 0;
}
.ep-info .t {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
}
.ep-info .s {
  font-size: 12px;
  color: var(--text-dim);
  margin-top: 3px;
}

/* TV layout: playlist becomes a horizontal rail. */
:global(.layout.tv) .playlist {
  margin-top: 26px;
}
:global(.layout.tv) .eps {
  display: flex;
  gap: 14px;
  overflow-x: auto;
  padding-bottom: 8px;
}
:global(.layout.tv) .ep {
  flex-direction: column;
  width: 220px;
  flex-shrink: 0;
  padding: 0;
}
:global(.layout.tv) .ep-thumb {
  width: 100%;
}
:global(.layout.tv) .ep-info {
  padding: 10px 4px;
}
</style>
