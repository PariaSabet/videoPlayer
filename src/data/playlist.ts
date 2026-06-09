import type { Episode } from '@/types';

/** Public test HLS streams (Mux / video-dev). */
export const playlist: Episode[] = [
  {
    title: 'Big Buck Bunny',
    creator: 'Blender Foundation',
    genre: 'Animation',
    dur: '10:34',
    src: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    grad: 'linear-gradient(135deg,#2a3a5e,#3d5a8a)',
  },
  {
    title: 'Tears of Steel',
    creator: 'Blender Foundation',
    genre: 'Sci-Fi',
    dur: '12:14',
    src: 'https://test-streams.mux.dev/tears-of-steel/tears-of-steel.m3u8',
    grad: 'linear-gradient(135deg,#4a2e5e,#7a4a8a)',
  },
  {
    title: 'Adaptive Test Stream',
    creator: 'Mux',
    genre: 'Demo',
    dur: 'Live',
    src: 'https://test-streams.mux.dev/test_001/stream.m3u8',
    grad: 'linear-gradient(135deg,#2e5e4a,#4a8a6a)',
  },
];
