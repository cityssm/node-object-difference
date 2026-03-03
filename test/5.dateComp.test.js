/* eslint-disable no-console */
import assert from 'node:assert';
import { describe, it } from 'node:test';
import { getObjectDifference } from '../index.js';
await describe('checking between a date and a value', async () => {
    await it('should be same', () => {
        const left = new Date('1979-08-22 22:00:00');
        const right = new Date('1979-08-22 22:00:00');
        const result = getObjectDifference(left, right);
        assert.strictEqual(result.length, 0, 'length of comparison results');
    });
    await it('should be different', () => {
        const left = new Date('1979-08-22 22:00:00');
        const right = new Date('1979-08-22 21:00:00');
        const result = getObjectDifference(left, right);
        console.log(result);
        assert.strictEqual(result.length, 1, 'length of comparison results');
    });
    await it('should be different for different types', () => {
        const left = new Date('1979-08-22 22:00:00');
        const right = 'abc';
        const result = getObjectDifference(left, right);
        assert.strictEqual(result.length, 1, 'length of comparison results');
    });
    await it('should be different for empty date string', () => {
        const left = new Date('1979-08-22 22:00:00');
        const right = '';
        const result = getObjectDifference(left, right);
        assert.strictEqual(result.length, 1, 'length of comparison results');
    });
});
