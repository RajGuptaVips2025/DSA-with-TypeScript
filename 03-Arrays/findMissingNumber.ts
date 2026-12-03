const findMissingNumber = (arr: number[]): number => {
    let xor1 = 0;
    let xor2 = 0;

    // XOR of all numbers from 0 to arr.length
    for (let i = 0; i <= arr.length; i++) {
        xor1 = xor1 ^ i;
    }

    // XOR of all array elements
    for (let i = 0; i < arr.length; i++) {
        xor2 = xor2 ^ arr[i]!;
    }

    return xor1 ^ xor2;
};

// const arr: number[] = [9,6,4,2,3,5,7,0,1];

// console.log(findMissingNumber(arr));

// optimal approach
// const findMissingNumber = (arr: number[]): number => {
    // const n = arr.length;
    // const expectedSum = (n * (n + 1)) / 2;

    // let actualSum = 0;

    // for (let i = 0; i < arr.length; i++) {
    //     actualSum += arr[i];
    // }

    // return expectedSum - actualSum;
// };

// const arr: number[] = [9,6,4,2,3,5,7,0,1];

// console.log(findMissingNumber(arr));

// better approach
// const findMissingNumber = (arr: number[], N: number): number => {
//     const map = new Map<number, number>();

//     // Store all elements in HashMap
//     for (let i = 0; i < arr.length; i++) {
//         map.set(arr[i], 1);
//     }

//     // Find the missing number
//     for (let i = 0; i <= N; i++) {
//         if (!map.has(i)) {
//             return i;
//         }
//     }

//     return -1;
// };

// const arr: number[] = [3, 0, 1];

// console.log(findMissingNumber(arr, arr.length));

// brute-force approach
// const findMissingNumber = (arr: number[]): number => {
//     for (let i = 0; i <= arr.length; i++) {
//         let flag = 0;
//         for (let j = 0; j < arr.length; j++) {
//             if (arr[j] == i) {
//                 flag = 1;
//                 break;
//             }           
//         }
//         if (flag === 0) return i;
//     }
//     return -1;
// };

// const arr: number[] = [1,2,3,4]
const arr: number[] = [3, 0, 1];

console.log(findMissingNumber(arr));
