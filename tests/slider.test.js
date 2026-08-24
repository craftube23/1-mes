import { describe, it, expect } from 'vitest';
import { nextIndex, prevIndex, formatIndicator, placeholderUrl } from '../src/slider.js';

describe('nextIndex', () => {
    it('advances to the following slide', () => {
        expect(nextIndex(0, 17)).toBe(1);
        expect(nextIndex(15, 17)).toBe(16);
    });

    it('wraps around at the end', () => {
        expect(nextIndex(16, 17)).toBe(0);
    });

    it('returns 0 when there are no slides', () => {
        expect(nextIndex(0, 0)).toBe(0);
    });
});

describe('prevIndex', () => {
    it('goes back one slide', () => {
        expect(prevIndex(1, 17)).toBe(0);
        expect(prevIndex(16, 17)).toBe(15);
    });

    it('wraps around at the beginning', () => {
        expect(prevIndex(0, 17)).toBe(16);
    });

    it('returns 0 when there are no slides', () => {
        expect(prevIndex(0, 0)).toBe(0);
    });
});

describe('navigation round trips', () => {
    it('returns to the starting slide after a full loop', () => {
        const total = 17;
        let index = 0;

        for (let i = 0; i < total; i++) index = nextIndex(index, total);

        expect(index).toBe(0);
    });

    it('is reversible', () => {
        expect(prevIndex(nextIndex(5, 17), 17)).toBe(5);
    });
});

describe('formatIndicator', () => {
    it('renders a one-based position', () => {
        expect(formatIndicator(0, 17)).toBe('1 / 17');
        expect(formatIndicator(16, 17)).toBe('17 / 17');
    });
});

describe('placeholderUrl', () => {
    it('builds a placeholder with the one-based photo number', () => {
        expect(placeholderUrl(0)).toBe('https://via.placeholder.com/350x300/1E3A5F/00D4FF?text=Foto+1');
        expect(placeholderUrl(10)).toContain('text=Foto+11');
    });
});
