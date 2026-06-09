import type { InjectionKey } from 'vue';
import type { HlsPlayer } from './useHlsPlayer';

/** Provide/inject key for the shared HLS player instance. */
export const playerKey: InjectionKey<HlsPlayer> = Symbol('hls-player');
