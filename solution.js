// 1st Solution;
function findMissingNumber(arr) {
    const n = arr.length + 1; // Since one number is missing
    const expectedSum = (n * (n + 1)) / 2;
    const actualSum = arr.reduce((acc, num) => acc + num, 0);
    return expectedSum - actualSum;
}
console.log(findMissingNumber([1, 2, 4, 5])); // Output: 3
console.log(findMissingNumber([3, 7, 1, 2, 8, 4, 5])); // Output: 6

// 2nd Solution;
function moveZerosToEnd(arr) {
    let pos = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] !== 0) {
            arr[pos] = arr[i];
            pos++;
        }
    }

    while(pos < arr.length) {
        arr[pos] = 0;
        pos++;
    }
    return arr;
}
console.log(moveZerosToEnd([0, 1, 0, 3, 12])); // Output: [1, 3, 12, 0, 0]
console.log(moveZerosToEnd([0, 0, 1])); // Output: [1, 0, 0]   


// 3rd Solution;
function getFirstRepeatingEl(arr) {
  const newArr = [];

  for (const el of arr) {
    if(newArr.includes(el)) return el;
    newArr.push(el);
  }
  return null;

}
console.log(getFirstRepeatingEl([1, 1, 0, 3, 12])); // Output: 1
console.log(getFirstRepeatingEl([0, 5, 3, 4, 5, 0])); // Output: 5

// 3rd Solution; Optimized
function getFirstRepeatingEl(arr) {
  const elementExists = {};

  for (const el of arr) {
    if(elementExists[el]) return el;
    elementExists[el] = true;
  }
  return null;

}
console.log(getFirstRepeatingEl([1, 1, 0, 3, 12])); // Output: 1
console.log(getFirstRepeatingEl([0, 5, 3, 4, 5, 0])); // Output: 5


// 4th Solution; Kadane’s Algorithm; Time Complexity: O(n)
function maxSubArrSum(arr) {
    let maxSum = -Infinity;
    let currentSum = 0;
    for (const n of arr) {
        currentSum += n;
        if (currentSum > maxSum) {
            maxSum = currentSum;
        }
        if (currentSum < 0) {
            currentSum = 0;
        }
    }
    return maxSum;
}
console.log(maxSubArrSum([-2,1,-3,4,-1,2,1,-5,4])); // Output: 6
console.log(maxSubArrSum([5,4,-1,7,8])); // Output: 23