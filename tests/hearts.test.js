import { describe, it, expect } from 'vitest';
import { heartStyle, heartEmojis } from '../src/hearts.js';

function sequence(values) {
    let i = 0;
    return () => values[i++ % values.length];
}

describe('heartStyle', () => {
    it('derives every property from the random source', () => {
        const style = heartStyle(sequence([0, 0.5, 1 / 3, 0]));

        expect(style).toEqual({
            emoji: heartEmojis[0],
            left: '50vw',
            animationDuration: '5s',
            fontSize: '15px'
        });
    });

    it('picks the last emoji when random is close to one', () => {
        const style = heartStyle(() => 0.999);

        expect(style.emoji).toBe(heartEmojis[heartEmojis.length - 1]);
    });

    it('never selects an out-of-range emoji', () => {
        for (let i = 0; i < 200; i++) {
            expect(heartEmojis).toContain(heartStyle().emoji);
        }
    });

    it('keeps duration and size inside their ranges', () => {
        for (let i = 0; i < 200; i++) {
            const style = heartStyle();
            const duration = parseFloat(style.animationDuration);
            const size = parseFloat(style.fontSize);
            const left = parseFloat(style.left);

            expect(duration).toBeGreaterThanOrEqual(4);
            expect(duration).toBeLessThan(7);
            expect(size).toBeGreaterThanOrEqual(15);
            expect(size).toBeLessThan(30);
            expect(left).toBeGreaterThanOrEqual(0);
            expect(left).toBeLessThan(100);
        }
    });
});
