/* eslint-disable no-console */
import assert from 'node:assert';
import { describe, it } from 'node:test';
import { getObjectDifference } from '../index.js';
await describe('basic values comparison', async () => {
    const left = { a: 'abc', b: 123, c: new Date(), d: true, e: 'only in left' };
    const right = {
        a: 'xyz',
        b: 123,
        c: new Date(2001, 1, 1),
        d: undefined,
        f: 'only in right'
    };
    await it('should have comparison results list', () => {
        const result = getObjectDifference(left, right);
        console.log(result);
        assert.strictEqual(result.length, 5, 'length of comparison results');
    });
});
await describe('same object comparison', async () => {
    await it('should have empty array as results', () => {
        const left = {
            a: 'abc',
            b: 123,
            c: new Date(),
            d: true,
            e: 'only in left',
            x: [
                { x1: 123, x2: 456 },
                { x1: 'abc', x2: 'def' }
            ]
        };
        const right = {
            a: 'abc',
            b: 123,
            c: new Date(),
            d: true,
            e: 'only in left',
            x: [
                { x1: 123, x2: 456 },
                { x1: 'abc', x2: 'def' }
            ]
        };
        const result = getObjectDifference(left, right);
        assert.strictEqual(result.length, 0, 'length of comparison results');
    });
    await it('should have no difference event property order changes', () => {
        const left = {
            a: 'abc',
            b: 123,
            c: new Date(),
            d: true,
            e: 'only in left',
            x: [
                { x1: 123, x2: 456 },
                { x1: 'abc', x2: 'def' }
            ]
        };
        const right = {
            x: [
                { x1: 123, x2: 456 },
                { x1: 'abc', x2: 'def' }
            ],
            e: 'only in left',
            a: 'abc',
            b: 123,
            c: new Date(),
            d: true
        };
        const result = getObjectDifference(left, right);
        assert.strictEqual(result.length, 0, 'length of comparison results');
    });
});
