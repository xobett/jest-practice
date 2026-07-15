export const caesarCipher = function (str, shiftFactor) {
  const alphabet = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];

  const punctuations = [".", ",", "!"];

  str = str.split("");
  for (let i = 0; i < str.length; i++) {
    const char = str[i];

    if (punctuations.includes(char) || char === " ") {
      continue;
    }

    const isUpperCase = char.toUpperCase() === char;
    const index = alphabet.indexOf(char.toLowerCase());

    let targetIndex = index + shiftFactor;
    if (targetIndex > alphabet.length - 1)
      targetIndex = targetIndex - alphabet.length;

    str[i] = isUpperCase
      ? alphabet[targetIndex].toUpperCase()
      : alphabet[targetIndex];
  }
  str = str.join("");

  return str;
};
