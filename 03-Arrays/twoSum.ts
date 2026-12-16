// brute-force approach

// function twoSum(nums: number[], target: number): number[] {
//     for (let i = 0; i < nums.length; i++) {
//         for (let j = i+1; j < arr.length; j++) {
//             if (nums[i]! + nums[j]! == target) {
//                 return [i, j];
//             }
//         }
//     }
//     return [];
// }

// better appraoch using maps solving in 
// solving in O(n) time complexity and in O(n) space complexity
function twoSum(nums: number[], target: number): number[] {
    const map = new Map<number, number>();

    for (let i = 0; i < nums.length; i++) {
        let needed = target - nums[i]!;

        if(map.has(needed)) return [map.get(needed)!, i];

        map.set(nums[i]!, i);
    }
    return []
}

const arr: number[] = [2,7,11,15];

console.log(twoSum(arr, 22));