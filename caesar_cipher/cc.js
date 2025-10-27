export default function caesarEncrypt(text, shiftFactor) {
  const plainTextAlphaArr = "abcdefghijklmnopqrstuvwxyz".split("");

  //   compute cipher arr
  const cipherTextAlphaArr = (() => {
    const cipherTextAlpha = [];

    shiftFactor = shiftFactor % 26;
    let fix = -1;

    for (let i = 0; i < 26; i++) {
      const sum = i + shiftFactor;
      // const diff = i - 27;
      const formattedIndex = sum < 26 ? sum : ++fix;
      cipherTextAlpha.push(plainTextAlphaArr[formattedIndex]);
    }

    return cipherTextAlpha;
  })();

  let encryptedText = "";

  for (let char of text) {
    if (plainTextAlphaArr.includes(char.toLowerCase())) {
      const isUpper = char === char.toUpperCase();

      const index = plainTextAlphaArr.indexOf(char.toLowerCase());
      encryptedText += isUpper
        ? cipherTextAlphaArr[index].toUpperCase()
        : cipherTextAlphaArr[index];
    } else {
      encryptedText += char;
    }

    // if()

    // console.log("char:", char);
  }

  return encryptedText;
}
