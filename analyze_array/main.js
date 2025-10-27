const analyzeArray = (array) => {
  const sum = array.reduce((prev, curr) => prev + curr, 0);

  const length = array.length;
  const average = sum / length;

  const min = (() => {
    let currMin = Infinity;

    for (let num of array) {
      if (num < currMin) {
        currMin = num;
      }
    }
    return currMin;
  })();

  const max = (() => {
    let currMax = -Infinity;

    for (let num of array) {
      if (num > currMax) {
        currMax = num;
      }
    }
    return currMax;
  })();

  return { average, min, max, length };
};

export default analyzeArray;
