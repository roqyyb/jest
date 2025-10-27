import reverseString from "./rs";

test.skip("takes a string and returns it reversed", () => {
  const actual = reverseString("12345");
  const expected = "54321";

  expect(actual).toBe(expected);
});
