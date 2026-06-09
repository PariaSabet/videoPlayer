import { computed, ref, shallowRef } from 'vue';
import Hls from 'hls.js';
import type { QualityLevel } from '@/types';

/** Format seconds as m:ss (used for the scrub timecode). */
export function formatTime(s: number): string {
  if (!s || Number.isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}

/**
 * Owns a single <video> element and an HLS.js instance, exposing reactive
 * playback + adaptive-streaming telemetry. Bind `videoRef` to the element and
 * call `loadSource(url)` to (re)attach a stream.
 */
export function useHlsPlayer() {
  const videoRef = ref<HTMLVideoElement | null>(null);
  const scrubRef = ref<HTMLElement | null>(null);

  // Playback state
  const playing = ref(false);
  const muted = ref(false);
  const buffering = ref(false);
  const current = ref(0);
  const duration = ref(0);
  const progress = computed(() =>
    duration.value ? (current.value / duration.value) * 100 : 0,
  );

  // Adaptive-streaming state
  const levels = ref<QualityLevel[]>([]);
  const currentLevel = ref(-1);
  const autoQuality = ref(true);
  const activeLevelLabel = ref('');
  const bitrate = ref(0);
  const dropped = ref(0);
  const bufferAhead = ref(0);

  // hls is non-reactive; keep it out of the reactivity system.
  const hls = shallowRef<Hls | null>(null);

  const currentQualityLabel = computed(() =>
    autoQuality.value
      ? 'AUTO'
      : levels.value[currentLevel.value]
        ? `${levels.value[currentLevel.value].height}p`
        : 'AUTO',
  );
  const bitrateLabel = computed(() =>
    bitrate.value ? `${(bitrate.value / 1_000_000).toFixed(1)} Mbps` : '—',
  );
  const bufferLabel = computed(() =>
    bufferAhead.value ? `${bufferAhead.value.toFixed(1)}s` : '—',
  );

  function loadSource(src: string) {
    const v = videoRef.value;
    if (!v) return;

    // Reset per-stream telemetry.
    current.value = 0;
    duration.value = 0;
    dropped.value = 0;
    bitrate.value = 0;
    activeLevelLabel.value = '';
    levels.value = [];

    if (hls.value) {
      hls.value.destroy();
      hls.value = null;
    }

    if (Hls.isSupported()) {
      const instance = new Hls({ capLevelToPlayerSize: true, maxBufferLength: 30 });
      hls.value = instance;
      instance.loadSource(src);
      instance.attachMedia(v);

      instance.on(Hls.Events.MANIFEST_PARSED, (_e, data) => {
        levels.value = data.levels.map((l) => ({ height: l.height, bitrate: l.bitrate }));
        v.play().then(() => (playing.value = true)).catch(() => {});
      });

      instance.on(Hls.Events.LEVEL_SWITCHED, (_e, data) => {
        const lvl = instance.levels[data.level];
        if (lvl) {
          activeLevelLabel.value = `${lvl.height}p`;
          bitrate.value = lvl.bitrate;
        }
      });
    } else if (v.canPlayType('application/vnd.apple.mpegurl')) {
      // Native HLS (Safari / iOS).
      v.src = src;
      v.addEventListener(
        'loadedmetadata',
        () => v.play().then(() => (playing.value = true)).catch(() => {}),
        { once: true },
      );
    }
  }

  function togglePlay() {
    const v = videoRef.value;
    if (!v) return;
    if (v.paused) {
      v.play();
      playing.value = true;
    } else {
      v.pause();
      playing.value = false;
    }
  }

  function skip(seconds: number) {
    const v = videoRef.value;
    if (!v) return;
    v.currentTime = Math.max(0, v.currentTime + seconds);
  }

  function toggleMute() {
    const v = videoRef.value;
    if (!v) return;
    v.muted = !v.muted;
    muted.value = v.muted;
  }

  function goFullscreen() {
    const wrap = videoRef.value?.closest('.player-wrap');
    if (wrap?.requestFullscreen) wrap.requestFullscreen();
  }

  function onTime() {
    const v = videoRef.value;
    if (!v) return;
    current.value = v.currentTime;
    duration.value = v.duration || 0;
    if (v.buffered.length) {
      const end = v.buffered.end(v.buffered.length - 1);
      bufferAhead.value = Math.max(0, end - v.currentTime);
    }
    const q = v.getVideoPlaybackQuality ? v.getVideoPlaybackQuality() : null;
    if (q) dropped.value = q.droppedVideoFrames;
  }

  function onMeta() {
    duration.value = videoRef.value?.duration || 0;
  }

  function seek(e: MouseEvent) {
    const v = videoRef.value;
    const bar = scrubRef.value;
    if (!v || !bar) return;
    const rect = bar.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    v.currentTime = pct * (v.duration || 0);
  }

  function setQuality(i: number) {
    const instance = hls.value;
    if (!instance) return;
    if (i === -1) {
      autoQuality.value = true;
      instance.currentLevel = -1;
    } else {
      autoQuality.value = false;
      currentLevel.value = i;
      instance.currentLevel = i;
    }
  }

  function destroy() {
    hls.value?.destroy();
    hls.value = null;
  }

  return {
    videoRef,
    scrubRef,
    playing,
    muted,
    buffering,
    current,
    duration,
    progress,
    levels,
    currentLevel,
    autoQuality,
    activeLevelLabel,
    bitrate,
    dropped,
    bufferAhead,
    currentQualityLabel,
    bitrateLabel,
    bufferLabel,
    loadSource,
    togglePlay,
    skip,
    toggleMute,
    goFullscreen,
    onTime,
    onMeta,
    seek,
    setQuality,
    destroy,
  };
}

export type HlsPlayer = ReturnType<typeof useHlsPlayer>;
