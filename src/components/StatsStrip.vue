<script setup lang="ts">
import { inject } from 'vue';
import { playerKey } from '@/composables/playerKey';

const player = inject(playerKey);
if (!player) throw new Error('StatsStrip must be used within a player provider');

const { activeLevelLabel, bitrateLabel, bufferLabel, dropped } = player;
</script>

<template>
  <div class="stats-strip">
    <div class="stat">
      <div class="k">Resolution</div>
      <div class="v">{{ activeLevelLabel || '—' }}</div>
    </div>
    <div class="stat">
      <div class="k">Bitrate</div>
      <div class="v">{{ bitrateLabel }}</div>
    </div>
    <div class="stat">
      <div class="k">Buffer</div>
      <div class="v">{{ bufferLabel }}</div>
    </div>
    <div class="stat">
      <div class="k">Dropped frames</div>
      <div class="v live-c">{{ dropped }}</div>
    </div>
  </div>
</template>

<style scoped>
.stats-strip {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
.stat {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 12px 14px;
}
.stat .k {
  font-size: 11px;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.stat .v {
  font-size: 17px;
  font-weight: 600;
  margin-top: 4px;
  font-variant-numeric: tabular-nums;
}
.stat .v.live-c {
  color: var(--accent-hot);
}

@media (max-width: 860px) {
  .stats-strip {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
