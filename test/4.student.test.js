/* eslint-disable no-console */
import assert from 'node:assert';
import { describe, it } from 'node:test';
import { getObjectDifference } from '../index.js';
await describe('student data comparison', async () => {
    const left = {
        id: 12_389,
        name: 'mike',
        birthday: new Date('2016/08/16'),
        address: {
            zipCode: 800_123,
            line: 'Raod A, ar',
            city: ''
        }
    };
    const right = {
        id: 12_389,
        name: 'Mike Grant',
        birthday: new Date('2016/08/16'),
        address: {
            zipCode: 800_123,
            line: 'Raod A, MM district',
            city: 'Shenzhen'
        }
    };
    await it('should have comparison results list', () => {
        const result = getObjectDifference(left, right);
        for (const r of result) {
            console.log(JSON.stringify(r));
        }
        assert.strictEqual(result.length, 3, 'length of comparison results');
    });
});
