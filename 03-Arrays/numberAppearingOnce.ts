// const numberAppearingOnce = (arr: number[]): number => {
//     for (let i = 0; i < arr.length; i++) {
//         let num: number = arr[i]!;
//         let count: number = 0
//         for (let j = 0; j < arr.length; j++) {
//             if(arr[j] === num){
//                 count++
//             }
//         }
//         if (count === 1) return num;
//     }
//     return -1;
// };

// function numberAppearingOnce(nums: number[]): number {
//     const map = new Map<number, number>();

//     // Count how many times each number appears.
//     for (const num of nums) {
//         map.set(num, (map.get(num) ?? 0) + 1);
//     }

//     // Find the number that appears exactly once.
//     for (const [num, count] of map) {
//         if (count === 1) {
//             return num;
//         }
//     }

//     return -1;
// }

function numberAppearingOnce(nums: number[]): number {
    let result = 0;

    for (let i = 0; i < nums.length; i++) {
        result = result ^ nums[i]!;
    }

    return result;
}

const arr: number[] = [4,1,2,1,2];

console.log(numberAppearingOnce(arr));