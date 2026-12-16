// brute-force approach with O(n^3) time complexity and O(1) space complexity
// const maximumSubarraySum = (nums: number[]): number => {
//     let maxi = -Number.MAX_VALUE;

//     for (let i = 0; i < nums.length; i++) {
//         for (let j = i; j < nums.length; j++) {
//             let sum = 0;
//             for (let k = i; k <= j; k++) {
//                 sum += nums[k]!;
//                 maxi = Math.max(maxi, sum);
//             }
//         }
//     }

//     return maxi;
// };

// brute-force approach with O(n^2) time complexity and O(1) space complexity
// const maximumSubarraySum = (nums: number[]): number => {
//     let maxi = -Number.MAX_VALUE;

//     for (let i = 0; i < nums.length; i++) {
//         let sum = 0;
//         for (let j = i; j < nums.length; j++) {
//                 sum += nums[j]!;
//                 maxi = Math.max(maxi, sum);
//         }
//     }

//     return maxi;
// };

const maximumSubarraySum = (nums: number[]): number => {
    let maxi = -Number.MAX_VALUE;
    let sum = 0;

    for (let i = 0; i < nums.length; i++) {
        sum += nums[i]!;

        if (sum > maxi) {
            maxi = sum;
        }
        
        if (sum < 0) {
            sum = 0;
        }
    }
    return maxi;
};

const nums = [5,4,-1,7,8];
console.log(maximumSubarraySum(nums));

