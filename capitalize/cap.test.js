import capitalize from "./cap";

test.skip("takes a string and capitalize it", () => {
  expect(capitalize("hey")).toBe("Hey");
});
