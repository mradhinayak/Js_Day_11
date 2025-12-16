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