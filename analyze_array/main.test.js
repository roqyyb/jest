import analyzeArray from "./main";

test("takes an array of nums and returns an object", () => {
  let actual = analyzeArray([1, 8, 3, 4, 2, 6]);
  let expected = {
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  };

  expect(actual).toEqual(expected);
});
