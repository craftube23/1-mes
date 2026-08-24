import { describe, it, expect } from 'vitest';
import { swipeDirection, keyDirection, SWIPE_THRESHOLD } from '../src/swipe.js';

describe('swipeDirection', () => {
    it('detects a swipe to the left as next', () => {
        expect(swipeDirection(200, 100)).toBe('next');
    });

    it('detects a swipe to the right as prev', () => {
        expect(swipeDirection(100, 200)).toBe('prev');
    });

    it('ignores movement at or below the threshold', () => {
        expect(swipeDirection(100, 100)).toBeNull();
        expect(swipeDirection(100, 100 - SWIPE_THRESHOLD)).toBeNull();
        expect(swipeDirection(100, 100 + SWIPE_THRESHOLD)).toBeNull();
    });

    it('honours a custom threshold', () => {
        expect(swipeDirection(100, 90, 5)).toBe('next');
        expect(swipeDirection(100, 90, 20)).toBeNull();
    });
});

describe('keyDirection', () => {
    it('maps arrow keys to directions', () => {
        expect(keyDirection('ArrowRight')).toBe('next');
        expect(keyDirection('ArrowLeft')).toBe('prev');
    });

    it('ignores other keys', () => {
        expect(keyDirection('Enter')).toBeNull();
        expect(keyDirection('ArrowUp')).toBeNull();
        expect(keyDirection(undefined)).toBeNull();
    });
});
