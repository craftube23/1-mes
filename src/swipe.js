export const SWIPE_THRESHOLD = 50;

export function swipeDirection(startX, endX, threshold = SWIPE_THRESHOLD) {
    const diff = startX - endX;

    if (Math.abs(diff) <= threshold) return null;
    return diff > 0 ? 'next' : 'prev';
}

export function keyDirection(key) {
    if (key === 'ArrowRight') return 'next';
    if (key === 'ArrowLeft') return 'prev';
    return null;
}
