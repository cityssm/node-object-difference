import assert from 'node:assert';
import { before, describe, it } from 'node:test';
import { getObjectDifference } from '../index.js';
await describe('performance of 10000 times of comparison', async () => {
    const loopTimes = 10_000;
    before(() => {
        performance.mark('before');
    });
    await it('loops 10000 times', () => {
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
        const result = [];
        for (let index = 0; index < loopTimes; index += 1) {
            const r = getObjectDifference(left, right);
            result.push(r);
        }
        assert.strictEqual(result.length, loopTimes, `length of comparison results after ${loopTimes} loops`);
    });
});
