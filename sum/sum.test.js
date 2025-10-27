const sum = require("./sum");

test.skip("adds 4 + 6 to equal 10", () => {
  expect(sum(4, 6)).toBe(10);
});
