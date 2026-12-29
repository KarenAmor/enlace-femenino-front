import {everyValue, someValue} from './valuesValidations';

describe('someValue Validation', () => {
  test('should return true if some arr value is true', () => {
    const arr = [false, false, true, false];

    expect(someValue(arr)).toBe(true);
  });

  test('should return true if all arr values are true', () => {
    const arr = [true, true, true, true];

    expect(someValue(arr)).toBe(true);
  });

  test('should return false if all arr values are false', () => {
    const arr = [false, false, false, false];

    expect(someValue(arr)).toBe(false);
  });
});

describe('everyValue Validation', () => {
  test('should return false if some arr value is false', () => {
    const arr = [false, false, true, false];

    expect(everyValue(arr)).toBe(false);
  });

  test('should return true if all arr values are true', () => {
    const arr = [true, true, true, true];

    expect(everyValue(arr)).toBe(true);
  });

  test('should return false if all arr values are false', () => {
    const arr = [false, false, false, false];

    expect(everyValue(arr)).toBe(false);
  });
});
