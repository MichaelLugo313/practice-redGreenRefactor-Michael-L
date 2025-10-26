const { countVowels } = require ("../count-vowels");

describe('countVowels', () => {
    test('counts vowels in a string with mixed case', () => {
        expect(countVowels('hello')).toBe(2); // e, o
        expect(countVowels('AeIoU')).toBe(5); // A, e, I, o, U
    });


    test('returns 0 for a string with no vowels', () => {
        expect(countVowels('cry')).toBe(0);
        expect(countVowels('xyz')).toBe(0);
    });

    test('handles empty string', () => {
        expect(countVowels('')).toBe(0);
    });

    test('handles non-string inputs', () => {
        expect(countVowels(123)).toBe(0);
        expect(countVowels(null)).toBe(0);
        expect(countVowels(undefined)).toBe(0);
        expect(countVowels({})).toBe(0);
    });
});