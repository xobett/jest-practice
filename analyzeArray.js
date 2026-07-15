export const analyzeArray = function (arr) {
  return {
    average:
      arr.length === 0
        ? 0
        : arr.reduce((sum, val) => sum + val, 0) / arr.length,
    min: arr.length === 0 ? 0 : Math.min(...arr),
    max: arr.length === 0 ? 0 : Math.max(...arr),
    length: arr.length,
  };
};
