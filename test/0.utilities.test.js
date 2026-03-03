/* eslint-disable @typescript-eslint/no-empty-function */
/* eslint-disable prefer-arrow-callback */
/* eslint-disable max-nested-callbacks */
/* eslint-disable unicorn/no-null */
/* eslint-disable unicorn/no-useless-undefined */
import assert from 'node:assert';
import { describe, it } from 'node:test';
import { getTypeOfUnknown, isBlank } from '../utilities.js';
await describe('utilities', async () => {
    await describe('getTypeOfUnknown', async () => {
        await it('should return the type of a string', () => {
            assert.strictEqual(getTypeOfUnknown('hello world'), 'string');
        });
        await it('should return the type of a number', () => {
            assert.strictEqual(getTypeOfUnknown(42), 'number');
        });
        await it('should return the type of a boolean', () => {
            assert.strictEqual(getTypeOfUnknown(false), 'boolean');
            assert.strictEqual(getTypeOfUnknown(true), 'boolean');
        });
        await it('should return the type of a date', () => {
            assert.strictEqual(getTypeOfUnknown(new Date()), 'date');
        });
        await it('should return the type of an array', () => {
            assert.strictEqual(getTypeOfUnknown([]), 'array');
            assert.strictEqual(getTypeOfUnknown([1, 2, 3]), 'array');
        });
        await it('should return the type of an object', () => {
            assert.strictEqual(getTypeOfUnknown({}), 'object');
            assert.strictEqual(getTypeOfUnknown({ a: 1 }), 'object');
        });
        await it('should return the type of a function', () => {
            assert.strictEqual(getTypeOfUnknown(() => { }), 'function');
            assert.strictEqual(getTypeOfUnknown(function () { }), 'function');
        });
        await it('should return the type of a symbol', () => {
            assert.strictEqual(getTypeOfUnknown(Symbol('test')), 'symbol');
        });
        await it('should return the type of null', () => {
            assert.strictEqual(getTypeOfUnknown(null), 'null');
        });
        await it('should return the type of undefined', () => {
            assert.strictEqual(getTypeOfUnknown(undefined), 'undefined');
        });
    });
    await describe('isBlank', async () => {
        await it('should return true for an empty string', () => {
            assert.strictEqual(isBlank(''), true);
        });
        await it('should return true for undefined', () => {
            assert.strictEqual(isBlank(undefined), true);
        });
        await it('should return true for null', () => {
            assert.strictEqual(isBlank(null), true);
        });
        await it('should return false for a non-empty string', () => {
            assert.strictEqual(isBlank('hello world'), false);
        });
        await it('should return false for a number', () => {
            assert.strictEqual(isBlank(42), false);
        });
        await it('should return false for a boolean', () => {
            assert.strictEqual(isBlank(false), false);
            assert.strictEqual(isBlank(true), false);
        });
        await it('should return false for an array', () => {
            assert.strictEqual(isBlank([]), false);
            assert.strictEqual(isBlank([1, 2, 3]), false);
        });
        await it('should return false for an object', () => {
            assert.strictEqual(isBlank({}), false);
            assert.strictEqual(isBlank({ a: 1 }), false);
        });
        await it('should return false for a function', () => {
            assert.strictEqual(isBlank(() => { }), false);
            assert.strictEqual(isBlank(function () { }), false);
        });
        await it('should return false for a symbol', () => {
            assert.strictEqual(isBlank(Symbol('test')), false);
        });
    });
});
