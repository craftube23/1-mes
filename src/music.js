export const PLAY_ICON = '▶';
export const PAUSE_ICON = '⏸';

export function toggleMusicState(isPlaying) {
    return isPlaying
        ? { isPlaying: false, icon: PLAY_ICON, action: 'pause' }
        : { isPlaying: true, icon: PAUSE_ICON, action: 'play' };
}
