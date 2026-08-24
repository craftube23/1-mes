import { describe, it, expect } from 'vitest';
import { toggleMusicState, PLAY_ICON, PAUSE_ICON } from '../src/music.js';

describe('toggleMusicState', () => {
    it('starts playback when paused', () => {
        expect(toggleMusicState(false)).toEqual({
            isPlaying: true,
            icon: PAUSE_ICON,
            action: 'play'
        });
    });

    it('pauses playback when playing', () => {
        expect(toggleMusicState(true)).toEqual({
            isPlaying: false,
            icon: PLAY_ICON,
            action: 'pause'
        });
    });

    it('returns to the initial state after two toggles', () => {
        const once = toggleMusicState(false);
        const twice = toggleMusicState(once.isPlaying);

        expect(twice.isPlaying).toBe(false);
        expect(twice.icon).toBe(PLAY_ICON);
    });
});
