export interface Episode {
  title: string;
  creator: string;
  genre: string;
  /** Display duration, or the literal string "Live" for live streams. */
  dur: string;
  /** HLS manifest URL (.m3u8). */
  src: string;
  /** CSS background used as the thumbnail placeholder. */
  grad: string;
}

export interface QualityLevel {
  height: number;
  bitrate: number;
}

export type DeviceMode = 'desktop' | 'tv';
