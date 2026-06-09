<script setup lang="ts">
import type { Episode } from '@/types';

defineProps<{ episode: Episode }>();
</script>

<template>
  <div class="now-meta">
    <div class="now-title">{{ episode.title }}</div>
    <div class="now-sub">
      <span>{{ episode.creator }}</span>
      <span class="chip">{{ episode.genre }}</span>
      <span class="chip">HLS · Adaptive</span>
    </div>
  </div>
</template>

<style scoped>
.now-meta {
  margin-top: 18px;
}
.now-title {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.now-sub {
  color: var(--text-dim);
  font-size: 14px;
  margin-top: 5px;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}
.chip {
  background: var(--bg-card);
  border: 1px solid var(--border);
  padding: 3px 9px;
  border-radius: 6px;
  font-size: 12px;
  color: var(--text-dim);
}

/* TV layout enlarges the now-playing title. */
:global(.layout.tv) .now-title {
  font-size: 26px;
}
</style>
