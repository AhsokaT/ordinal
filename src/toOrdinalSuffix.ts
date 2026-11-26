import assert from 'node:assert/strict';

/**
 *
 * @param n A number
 * @param transform A transform function to change the suffix
 * @returns The ordinal suffix of the number
 */
export function toOrdinalSuffix(n: number, transform?: (s: string) => string) {
    assert(
        typeof n === 'number',
        TypeError(
            `Argument of type '${typeof n}' is not assignable to parameter of type 'number'.`,
        ),
    );
    assert(
        !transform || typeof transform === 'function',
        TypeError(
            `Argument of type '${typeof n}' is not assignable to parameter of type '(s: string) => string'.`,
        ),
    );

    const s = ['th', 'st', 'nd', 'rd'] as const;
    const v = Math.abs(n) % 100;
    const o = s[(v - 20) % 10] || s[v] || s[0];

    return transform ? transform(o) : o;
}
