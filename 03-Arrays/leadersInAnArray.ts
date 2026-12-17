// time complexity of brute-force approach is O(n^2) and O(n) in the worst case scenario.
const leadersInAnArray = (a: number[]): number[] => {
    const ans: number[] = [];
    const n = a.length;

    for (let i = 0; i < n; i++) {
        let isLeader = true;

        for (let j = i + 1; j < n; j++) {
            if (a[j]! > a[i]!) {
                isLeader = false;
                break;
            }
        }

        if (isLeader) {
            ans.push(a[i]!);
        }
    }

    return ans;
};


// time complexity of optimal approach is O(n) and O(n) in the worst case scenario.
// const leadersInAnArray = (nums: number[]): number[] => {
//         let ans: number[] = [];
//         let maxi = -Infinity;
//         let n = nums.length;
        
//         for(let i = n-1; i>=0; i--){
//             if(nums[i]!>=maxi){
//                 ans.push(nums[i]!);
//             }
//             maxi = Math.max(maxi, nums[i]!);
//         }
        
//         ans.sort((a,b) => b-a);
//         return ans;
// };

const nums = [16, 17, 4, 3, 5, 2];
console.log(leadersInAnArray(nums));