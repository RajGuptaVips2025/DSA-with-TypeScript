// brute force approach with time compexity of O(n^3) and space complexity O(1).

// function longestSubarrayWithSumK(nums: number[], target: number): number {
//     let len: number = 0;

//     for (let i = 0; i < nums.length; i++) {
//         for (let j = i; j < nums.length; j++) {
//             let s: number = 0;
//             for (let k = i; k <= j; k++) {
//                 s += nums[k]!;
//             }
//             if (s === target) {
//                 len = Math.max(len, j - i + 1);
//             }
//         }
//     }

//     return len;
// }


// optimized brute force approach with time compexity of O(n^2) and space complexity O(1).

// function longestSubarrayWithSumK(nums: number[], target: number): number {
//     let len: number = 0;

//     for (let i = 0; i < nums.length; i++) {
//         let s: number = 0;
//         for (let j = i; j < nums.length; j++) {
//             s += nums[j]!;

//             if (s === target) len = Math.max(len, j-i+1);
//         }
//     }

//     return len;
// }


function longestSubarrayWithSumK(nums: number[], target: number): number {
    let len: number = 0;
    let sum: number = 0;
    let map = new Map<number, number>();
    map.set(0, -1);

    for (let i = 0; i < nums.length; i++) {
        sum += nums[i]!;

        if (map.has(sum - target)) {
            len = Math.max(len, i - map.get(sum - target)!);
        }

        if (!map.has(sum)) {
            map.set(sum, i);
        }
    }

    return len;
}

const arr: number[] = [1, 2, 3, 1, 1, 1, 1, 4, 2, 3];

console.log(longestSubarrayWithSumK(arr, 3));