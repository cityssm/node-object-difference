import { type Difference } from './types.js';
/**
 * Get deep difference between two objects. An empty array will be returned for two same objects comparing.
 * @param valueFrom - value comparing on the left
 * @param valueTo - value comparing on the right
 * @returns List of differences. An empty array will be returned for two same objects comparing.
 */
export default function getObjectDifference(valueFrom: unknown, valueTo: unknown): Difference[];
export { type Difference, NOT_COMPARABLE, VALUE_CREATED, VALUE_DELETED, VALUE_UPDATED } from './types.js';
