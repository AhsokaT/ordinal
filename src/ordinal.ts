import assert from 'node:assert/strict';
import { ordinalSuffix } from './ordinalSuffix.js';

/**
 *
 * @param n A number
 * @param transform A transform function to change the suffix
 * @returns The ordinal representation of the number
 */
export function ordinal(n: number, transform?: (s: string) => string) {
    assert(
        typeof n === 'number',
        TypeError(
            `Argument of type '${typeof n}' is not assignable to parameter of type 'number'.`,
        ),
    );

    return n + ordinalSuffix(n, transform);
}
