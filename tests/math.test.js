const { sum, multiply, divide } = require('../src/math');

describe('Math functions', () => {
    test('sum should add two numbers', () => {
        console.log('Testing sum function...');
        expect(sum(2, 3)).toBe(5);
        expect(sum(-1, 1)).toBe(0);
        expect(sum(0, 0)).toBe(0);
    });

    test('multiply should multiply two numbers', () => {
        console.log('Testing multiply function...');
        expect(multiply(2, 3)).toBe(6);
        expect(multiply(5, 0)).toBe(0);
    });

    test('divide should divide two numbers', () => {
        console.log('Testing divide function...');
        expect(divide(6, 2)).toBe(3);
        expect(divide(10, 5)).toBe(2);
    });

    test('divide should throw error when dividing by zero', () => {
        console.log('Testing division by zero...');
        expect(() => divide(5, 0)).toThrow('Division by zero');
    });
});