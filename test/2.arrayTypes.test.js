/* eslint-disable no-console */
import assert from 'node:assert';
import { describe, it } from 'node:test';
import getObjectDifference from '../index.js';
await describe('getObjectDifference() array types', async () => {
    await describe('arrays of simple values', async () => {
        const array1 = [1, 2, 3];
        const array2 = [2, 3, 4];
        await it('should compare the same arrays', () => {
            const result = getObjectDifference(array1, array1);
            assert.strictEqual(result.length, 0, 'length of comparison results');
            assert.deepStrictEqual(result, []);
        });
        await it('should compare arrays in different order', () => {
            const result = getObjectDifference(array1, array1.toReversed());
            assert.strictEqual(result.length, 0, 'length of comparison results');
            assert.deepStrictEqual(result, []);
        });
        await it('should compare different arrays of simple values', () => {
            const result = getObjectDifference(array1, array2);
            console.log(result);
            assert.strictEqual(result.length, 2, 'length of comparison results');
        });
    });
    await describe('arrays of objects', async () => {
        const array1 = [
            { id: 1, name: 'John' },
            { id: 2, name: 'Jane' }
        ];
        const array2 = [
            { id: 2, name: 'Jane' },
            { id: 3, name: 'Jack' }
        ];
        await it('should compare the same arrays of objects', () => {
            const result = getObjectDifference(array1, array1);
            assert.strictEqual(result.length, 0, 'length of comparison results');
            assert.deepStrictEqual(result, []);
        });
        await it('should compare different arrays of objects', () => {
            const result = getObjectDifference(array1, array2);
            // assert.strictEqual(result.length, 2, 'length of comparison results')
            assert.deepStrictEqual(result, [
                {
                    property: '[0]',
                    type: 'deleted',
                    from: { id: 1, name: 'John' },
                    to: undefined
                },
                {
                    property: '[0]',
                    type: 'created',
                    from: undefined,
                    to: { id: 3, name: 'Jack' }
                }
            ]);
        });
    });
    await describe('blank to and from arrays', async () => {
        const array1 = [];
        const array2 = [1, 2, 3];
        await it('should compare blank to array', () => {
            const result = getObjectDifference(array1, array2);
            assert.strictEqual(result.length, 3, 'length of comparison results');
        });
        await it('should compare array to blank', () => {
            const result = getObjectDifference(array2, array1);
            assert.strictEqual(result.length, 3, 'length of comparison results');
        });
        await it('should compare blank to blank', () => {
            const result = getObjectDifference(array1, array1);
            assert.strictEqual(result.length, 0, 'length of comparison results');
        });
        await it('should compare null to array', () => {
            // eslint-disable-next-line unicorn/no-null
            const result = getObjectDifference(null, array2);
            assert.ok(result.length > 0, 'length of comparison results');
        });
        await it('should compare array to null', () => {
            // eslint-disable-next-line unicorn/no-null
            const result = getObjectDifference(array2, null);
            assert.ok(result.length > 0, 'length of comparison results');
        });
    });
});
