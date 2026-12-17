// brute force approach solved using O(2n) time complexity and the space complexity of O(n)
// const rearrangeArrayElementsBySign = (nums: number[]): number[] => {
//     const pos: number[] = [];
//     const neg: number[] = [];

//     for (let i = 0; i < nums.length; i++) {
//         if (nums[i]! < 0) {
//             neg.push(nums[i]!);
//         } else {
//             pos.push(nums[i]!);
//         }
//     }

//     for (let i = 0; i < nums.length / 2; i++) {
//         nums[2 * i] = pos[i]!;
//         nums[2 * i + 1] = neg[i]!;
//     }

//     return nums;
// };

const rearrangeArrayElementsBySign = (nums: number[]): number[] => {
    const ans: number[] = [];
    let posIndex = 0;
    let negIndex = 1;

    for (let i = 0; i < nums.length; i++) {
        if (nums[i]! < 0) {
            ans[negIndex] = nums[i]!;
            negIndex += 2;
        } else {
            ans[posIndex] = nums[i]!;
            posIndex += 2;
        }
    }

    return ans;
};

const nums = [-1,1];
console.log(rearrangeArrayElementsBySign(nums));