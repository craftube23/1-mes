import { describe, it, expect } from 'vitest';
import { loadingSteps, iconForStep, progressPercent } from '../src/loading.js';

describe('loadingSteps', () => {
    it('has five non-empty steps', () => {
        expect(loadingSteps).toHaveLength(5);
        loadingSteps.forEach((step) => expect(step.length).toBeGreaterThan(0));
    });
});

describe('iconForStep', () => {
    it('returns the icon matching each step', () => {
        expect(iconForStep(0)).toBe('🔍');
        expect(iconForStep(1)).toBe('👁️');
        expect(iconForStep(2)).toBe('💕');
        expect(iconForStep(3)).toBe('✅');
    });

    it('falls back to the rocket for the last and unknown steps', () => {
        expect(iconForStep(4)).toBe('🚀');
        expect(iconForStep(99)).toBe('🚀');
    });
});

describe('progressPercent', () => {
    it('grows from the first step to 100% on the last one', () => {
        expect(progressPercent(0)).toBe(20);
        expect(progressPercent(4)).toBe(100);
    });

    it('is monotonically increasing', () => {
        const values = loadingSteps.map((_, i) => progressPercent(i));
        const sorted = [...values].sort((a, b) => a - b);

        expect(values).toEqual(sorted);
    });

    it('accepts a custom total and handles an empty sequence', () => {
        expect(progressPercent(1, 4)).toBe(50);
        expect(progressPercent(0, 0)).toBe(0);
    });
});
