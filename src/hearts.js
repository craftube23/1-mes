export const heartEmojis = ['❤️', '💙', '💚', '💛', '🩵'];

export const HEART_LIFETIME_MS = 7000;
export const HEART_INTERVAL_MS = 800;

export function heartStyle(random = Math.random) {
    return {
        emoji: heartEmojis[Math.floor(random() * heartEmojis.length)],
        left: `${random() * 100}vw`,
        animationDuration: `${random() * 3 + 4}s`,
        fontSize: `${random() * 15 + 15}px`
    };
}
