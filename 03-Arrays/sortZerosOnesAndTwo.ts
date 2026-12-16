// we can suppoose this as brute force approach but it is still getting solved in O(2n) complexity with constant space.

// function sortZerosOnesAndTwo(nums: number[]): number[] {
//     let count0: number = 0;
//     let count1: number = 0;
//     let count2: number = 0;

//     for (let i = 0; i < nums.length; i++) {
//         if (nums[i] === 0) {
//             count0++;
//         }else if(nums[i] === 1){
//             count1++
//         }else{
//             count2++;
//         }
//     }

//     for (let i = 0; i < count0; i++) {
//         nums[i] = 0;
//     }
//     for (let i = count0; i < count0+count1; i++) {
//         nums[i] = 1;
//     }
//     for (let i = count0+count1; i < nums.length; i++) {
//         nums[i] = 2;        
//     }

//     return nums;
// }

const swap = (arr: number[], a: number, b: number): void => {
    const temp: number = arr[a]!;
    arr[a] = arr[b]!;
    arr[b] = temp;
}

// approach to solve in O(n) time complexity and in O(1) constant space complexity
function sortZerosOnesAndTwo(nums: number[]): void{
    let low: number = 0;
    let mid: number = 0;
    let high: number = nums.length-1;

    while (mid<=high) {
        if (nums[mid] === 0) {
            swap(nums, low, mid);
            low++;
            mid++;
        }else if(nums[mid] === 1){
            mid++
        }else{
            swap(nums, mid, high);
            high--;
        }
    }
}

const nums = [2,0,1]
sortZerosOnesAndTwo(nums);
console.log(nums);

