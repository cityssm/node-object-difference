import { type Difference } from './types.js';
/**
 * Get deep difference between two objects. An empty array will be returned for two same objects comparing.
 *
 * @export
 * @param {unknown} valueFrom value comparing on the left
 * @param {unknown} valueTo value comparing on the right
 * @returns {Difference[]} List of differences. An empty array will be returned for two same objects comparing.
 */
export declare function getObjectDifference(valueFrom: unknown, valueTo: unknown, config?: {
    ArrayKeyProperty?: string;
}): Difference[];
