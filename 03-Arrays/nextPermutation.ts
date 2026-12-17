const swap = (arr: number[], a: number, b: number): void => {
    const temp: number = arr[a]!;
    arr[a] = arr[b]!;
    arr[b] = temp;
}

const nextPermutation = (nums: number[]): number[] => {
    let ind = -1;
    const n = nums.length;
    for (let i = n-2; i >= 0; i--) {
        if (nums[i]! < nums[i+1]!) {
            ind = i;
            break;
        }
    }

    if (ind == -1) {
        nums.reverse();
        return nums;
    }

    for (let i = n-1; i > ind; i--) {
        if(nums[i]! > nums[ind]!){
            swap(nums, i, ind);
            break;
        }
    }

    let left = ind + 1;
    let right = n - 1;

    while (left < right) {
        swap(nums, left, right);
        left++;
        right--;
    }

    return nums;
};

const arr: number[] = [1,2,3];
nextPermutation(arr);
console.log(arr);