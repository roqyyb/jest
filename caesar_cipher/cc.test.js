import caesarEncrypt from "./cc";

test.skip("takes in a string and a shift factor and returs a caesar cipher encrytpted string", () => {
  let actual = caesarEncrypt("Hello, World!", 3);
  let expected = "Khoor, Zruog!";

  expect(actual).toBe(expected);
});
