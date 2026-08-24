import { describe, it, expect } from 'vitest';
import { photos } from '../src/photos.js';

describe('photos', () => {
    it('contains the 17 photos of the gallery', () => {
        expect(photos).toHaveLength(17);
    });

    it('references each photo file once, in order', () => {
        photos.forEach((photo, index) => {
            expect(photo.src).toBe(`fotos/photo_${index + 1}_2026-07-14_22-27-24.jpg`);
        });
    });

    it('gives every photo a non-empty caption', () => {
        photos.forEach((photo) => {
            expect(photo.caption.trim().length).toBeGreaterThan(0);
        });
    });
});
