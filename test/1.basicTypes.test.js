import assert from 'node:assert';
import { describe, it } from 'node:test';
import getObjectDifference from '../index.js';
await describe('getObjectDifference() basic types', async () => {
    await describe('numbers', async () => {
        const number1 = 123;
        const number2 = 456;
        await it('should compare the same numbers', () => {
            const result = getObjectDifference(number1, number1);
            assert.strictEqual(result.length, 0, 'length of comparison results');
        });
        await it('should compare different simple numbers', () => {
            const result = getObjectDifference(number1, number2);
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: '',
                type: 'updated',
                from: number1,
                to: number2
            });
        });
        await it('should compare the same numbers in objects', () => {
            const result = getObjectDifference({ a: number1 }, { a: number1 });
            assert.strictEqual(result.length, 0, 'length of comparison results');
        });
        await it('should compare different numbers in objects', () => {
            const result = getObjectDifference({ a: number1 }, { a: number2 });
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: 'a',
                type: 'updated',
                from: number1,
                to: number2
            });
        });
        await it('should know when a number is created', () => {
            const result = getObjectDifference({}, { a: number1 });
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: 'a',
                type: 'created',
                from: undefined,
                to: number1
            });
        });
        await it('should know when a number is deleted', () => {
            const result = getObjectDifference({ a: number1 }, {});
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: 'a',
                type: 'deleted',
                from: number1,
                to: undefined
            });
        });
    });
    await describe('strings', async () => {
        const string1 = 'hello';
        const string2 = 'world';
        await it('should compare the same strings', () => {
            const result = getObjectDifference(string1, string1);
            assert.strictEqual(result.length, 0, 'length of comparison results');
        });
        await it('should compare different simple strings', () => {
            const result = getObjectDifference(string1, string2);
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: '',
                type: 'updated',
                from: string1,
                to: string2
            });
        });
        await it('should compare the same strings in objects', () => {
            const result = getObjectDifference({ a: string1 }, { a: string1 });
            assert.strictEqual(result.length, 0, 'length of comparison results');
        });
        await it('should compare different strings in objects', () => {
            const result = getObjectDifference({ a: string1 }, { a: string2 });
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: 'a',
                type: 'updated',
                from: string1,
                to: string2
            });
        });
        await it('should know when a string is created', () => {
            const result = getObjectDifference({}, { a: string1 });
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: 'a',
                type: 'created',
                from: undefined,
                to: string1
            });
        });
        await it('should know when a string is deleted', () => {
            const result = getObjectDifference({ a: string1 }, {});
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: 'a',
                type: 'deleted',
                from: string1,
                to: undefined
            });
        });
    });
    await describe('dates', async () => {
        const date1 = new Date('2020-01-01');
        const date2 = new Date('2021-01-01');
        await it('should compare the same dates', () => {
            const result = getObjectDifference(date1, date1);
            assert.strictEqual(result.length, 0, 'length of comparison results');
        });
        await it('should compare different simple dates', () => {
            const result = getObjectDifference(date1, date2);
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: '',
                type: 'updated',
                from: date1,
                to: date2
            });
        });
        await it('should compare the same dates in objects', () => {
            const result = getObjectDifference({ a: date1 }, { a: date1 });
            assert.strictEqual(result.length, 0, 'length of comparison results');
        });
        await it('should compare different dates in objects', () => {
            const result = getObjectDifference({ a: date1 }, { a: date2 });
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: 'a',
                type: 'updated',
                from: date1,
                to: date2
            });
        });
        await it('should know when a date is created', () => {
            const result = getObjectDifference({}, { a: date1 });
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: 'a',
                type: 'created',
                from: undefined,
                to: date1
            });
        });
        await it('should know when a date is deleted', () => {
            const result = getObjectDifference({ a: date1 }, {});
            assert.strictEqual(result.length, 1, 'length of comparison results');
            assert.deepStrictEqual(result[0], {
                property: 'a',
                type: 'deleted',
                from: date1,
                to: undefined
            });
        });
    });
    await it('should compare undefined values', () => {
        const result = getObjectDifference(undefined, undefined);
        assert.strictEqual(result.length, 0, 'length of comparison results');
    });
    await it('should compare null values', () => {
        const result = getObjectDifference(null, null);
        assert.strictEqual(result.length, 0, 'length of comparison results');
    });
});
