export const calculator = {
  add: (a, b) => {
    return a + b;
  },
  substract: (a, b) => {
    return a - b;
  },
  divide: (a, b) => {
    if (a === 0 && b === 0) return "Nice try";
    return a / b;
  },
  multiply: (a, b) => {
    return a * b;
  },
};
