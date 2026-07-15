import { analyzeArray } from "./analyzeArray";
import { caesarCipher } from "./caesarCipher";
import { calculator } from "./calculator";
import { capitalize } from "./capitalize";
import { reverseString } from "./reverseString";

describe("Capitalize tests", () => {
  test("Capitalize", () => {
    expect(capitalize("capitalize")).toBe("Capitalize");
  });
  test("Capitalize with no params", () => {
    expect(capitalize("")).toBe("");
  });
});

describe("Reverse string tests", () => {
  test("Reverse a simple string", () => {
    expect(reverseString("hello")).toBe("olleh");
  });
  test("Reverse a simple string", () => {
    expect(reverseString("cesar")).toBe("rasec");
  });
});

describe("Calculator tests", () => {
  test("Adds even with both params as 0", () => {
    expect(calculator.add(0, 0)).toBe(0);
  });
  test("Adds with positive", () => {
    expect(calculator.add(1, 1)).toBe(2);
  });
  test("Adds with negative and positive values", () => {
    expect(calculator.add(-1, 3)).toBe(2);
  });
  test("Substract even with both params set to 0", () => {
    expect(calculator.substract(0, 0)).toBe(0);
  });
  test("Substracts with positive", () => {
    expect(calculator.substract(2, 1)).toBe(1);
  });
  test("Substracts with negative and positive", () => {
    expect(calculator.substract(-2, 1)).toBe(-3);
  });
  test("Prevents dividing even with both params set to 0", () => {
    expect(calculator.divide(0, 0)).toBe("Nice try");
  });
  test("Divides correctly", () => {
    expect(calculator.divide(14, 7)).toBe(2);
  });
  test("Divides with decimals", () => {
    expect(calculator.divide(1.6, 2)).toBe(0.8);
  });
  test("Multiplies even with both params set to 0", () => {
    expect(calculator.multiply(0, 0)).toBe(0);
  });
  test("Multiplies with positive", () => {
    expect(calculator.multiply(2, 5)).toBe(10);
  });
  test("Multiplies with negative and positive", () => {
    expect(calculator.multiply(-2, 8)).toBe(-16);
  });
});

describe("Caesar cipher tests", () => {
  test("Works with normal string", () => {
    expect(caesarCipher("xyz", 3)).toBe("abc");
  });
  test("Supports capitalized params", () => {
    expect(caesarCipher("XyZ", 3)).toBe("AbC");
  });
  test("Supports Odin's mighty test!", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });
});

describe("Analyze array tests", () => {
  test("Works with empty array", () => {
    expect(analyzeArray([])).toEqual({ average: 0, min: 0, max: 0, length: 0 });
  });
  test("Works with normal array", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });
});
