// brute-force approach
// function majorityElement(nums: number[]): number {
//     for (let i = 0; i < nums.length; i++) {
//         let el = nums[i]!;
//         let count = 0;
//         for (let j = 0; j < nums.length; j++) {
//             if (nums[j] === el) {
//                 count++
//             }
//         }
//         if (count > nums.length / 2) return nums[i]!;
//     }
//     return -1;
// }

// better approach take O(NlogN) + O(N) Time complexity if ordered map is used but in typescript we only have unordered map so the time complexity is O(N) + O(N)
// function majorityElement(nums: number[]): number {
//     const map = new Map<number, number>();

//     for (let i = 0; i < nums.length; i++) {
//         if (map.has(nums[i]!)) {
//             map.set(nums[i]!, map.get(nums[i]!)! + 1);
//         } else {
//             map.set(nums[i]!, 1);
//         }
//     }

//     for (const [key, value] of map) {
//         if (value > nums.length / 2) {
//             return key;
//         }
//     }
//     return -1;
// }

// function majorityElement(nums: number[]): number {
//     const map = new Map<number, number>();

//     for (let i = 0; i < nums.length; i++) {
//         if (map.has(nums[i]!)) {
//             map.set(nums[i]!, map.get(nums[i]!)! + 1);
//         } else {
//             map.set(nums[i]!, 1);
//         }
//     }

//     for (const [key, value] of map) {
//         if (value > nums.length / 2) {
//             return key;
//         }
//     }
//     return -1;
// }

function majorityElement(nums: number[]): number {
    let count = 0;
    let el:number;
    for (let i = 0; i < nums.length; i++) {
        if (count === 0) {
            el = nums[i]!;
            count++
        } else if(nums[i] === el!) {
            count++
        }else{
            count--
        }
    }

    count = 0;

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === el!) {
            count++
        }
    }

    if (count > nums.length/2) {
        return el!;
    }

    return -1;
}


const nums = [2, 2, 1, 1, 1, 2, 2, 1, 2]
console.log(majorityElement(nums));
// console.log(nums);
