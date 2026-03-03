/* eslint-disable no-console */
import { describe, it } from 'node:test';
import { getObjectDifference } from '../index.js';
await describe('deep object difference comparison', async () => {
    await it('difference between two simple value array', () => {
        const left = { a: 'abc', b: 123, array1: [1, 2, 3] };
        const right = { a: 'xyz', b: 123, array1: [1, 3, 4, 5, 6] };
        const result = getObjectDifference(left, right);
        for (const r of result) {
            console.log(JSON.stringify(r));
        }
    });
    await it('difference between two arrays of object', () => {
        const left = {
            id: 90_123,
            array1: [
                { x: 1, y: 2 },
                { x: 3, y: 4 }
            ],
            array2: [
                { x: 1, y: 2 },
                { time: { year: 1999, month: 'Aug' }, income: 2000 }
            ]
        };
        const right = {
            id: 90_123,
            array1: [
                { x: 1, y: 2 },
                { x: 3, y: 4 }
            ],
            array2: [
                { x: 1, y: 2 },
                { time: { year: 1999, month: 'Aug' }, income: 3000 }
            ]
        };
        const result = getObjectDifference(left, right);
        for (const r of result) {
            console.log(JSON.stringify(r));
        }
    });
    await it('difference between an empty object and a created object', () => {
        const left = {};
        const right = {
            id: 90_123,
            array1: [
                { x: 1, y: 2 },
                { x: 3, y: 4 }
            ],
            array2: [
                { x: 1, y: 2 },
                { time: { year: 1999, month: 'Aug' }, income: 3000 }
            ]
        };
        const result = getObjectDifference(left, right);
        for (const r of result) {
            console.log(JSON.stringify(r));
        }
    });
});
