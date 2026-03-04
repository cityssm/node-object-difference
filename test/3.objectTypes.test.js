/* eslint-disable no-console */
import assert from 'node:assert';
import { describe, it } from 'node:test';
import getObjectDifference from '../index.js';
await describe('getObjectDifference() object types', async () => {
    const person1 = {
        firstName: 'John',
        age: 30,
        gender: 'm',
        address: {
            city: 'New York',
            country: 'USA'
        }
    };
    const person2 = {
        firstName: 'John',
        lastName: 'Doe',
        age: 31,
        address: {
            city: 'Los Angeles',
            country: 'USA'
        }
    };
    await describe('objects with nested objects', async () => {
        await it('should compare the same objects', () => {
            const result = getObjectDifference(person1, person1);
            assert.strictEqual(result.length, 0, 'length of comparison results');
            assert.deepStrictEqual(result, []);
        });
        await it('should compare different objects with nested objects', () => {
            const result = getObjectDifference(person1, person2);
            console.log(result);
            assert.strictEqual(result.length, 4, 'length of comparison results');
            assert.deepStrictEqual(result, [
                {
                    property: 'age',
                    type: 'updated',
                    from: 30,
                    to: 31
                },
                {
                    property: 'gender',
                    type: 'deleted',
                    from: 'm',
                    to: undefined
                },
                {
                    property: 'address.city',
                    type: 'updated',
                    from: 'New York',
                    to: 'Los Angeles'
                },
                {
                    property: 'lastName',
                    type: 'created',
                    from: undefined,
                    to: 'Doe'
                }
            ]);
        });
    });
});
