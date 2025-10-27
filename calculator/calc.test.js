import calculator from "./calc";

test.skip("takes two nums a & b and returns a op b", () => {
  let actual = calculator.mul(1, 2);
  let expected = 2;

  expect(actual).toBe(expected);
});
