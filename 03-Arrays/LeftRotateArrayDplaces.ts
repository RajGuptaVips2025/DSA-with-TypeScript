// Left Rotate Array by K Places
// Given an integer array nums and a non-negative integer k, rotate the array to the left by k steps.


// Brute force approach
// const leftRotateArray = (arr: number[], d: number): void => {
//     const n = arr.length;
//     d = d % n;
//     let temp: number[] = new Array(d);

//     for (let i = 0; i < d; i++) {
//         temp[i] = arr[i]!;        
//     }

//     for (let i = d; i < n; i++) {
//         arr[i-d] = arr[i]!;
//     }

//     for (let i = n-d; i < n; i++) {
//         arr[i] = temp[i-(n-d)]!;
//     }
// }


// optimal approach 

const reverse = (arr: number[], start: number, end: number): void => {
    while (start < end) {
        const temp = arr[start]!;
        arr[start] = arr[end]!;
        arr[end] = temp;

        start++;
        end--;
    }
};

const leftRotateArray = (arr: number[], d: number): void => {
    const n = arr.length;

    if (n === 0) return;

    d = d % n;

    // Reverse first d elements
    reverse(arr, 0, d - 1);

    // Reverse remaining elements
    reverse(arr, d, n - 1);

    // Reverse entire array
    reverse(arr, 0, n - 1);
};
// [24, 52, 20, 9, 13, 46]


const arr: number[] = [13, 46, 24, 52, 20, 9];
leftRotateArray(arr, 2);
console.log(arr); 