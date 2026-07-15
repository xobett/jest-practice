export const reverseString = function (str) {
  if (!str) return "";
  str = str.split("");
  const reversed = [];
  for (let i = str.length - 1; i >= 0; i--) {
    reversed.push(str[i]);
  }
  return reversed.join("");
};
