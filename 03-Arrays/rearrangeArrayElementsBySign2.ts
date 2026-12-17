const rearrangeArrayElementsBySign2 = (nums: number[]): number[] => {
    const pos: number[] = [];
    const neg: number[] = [];

    for (let i = 0; i < nums.length; i++) {
        if (nums[i]! < 0) {
            neg.push(nums[i]!);
        } else {
            pos.push(nums[i]!);
        }
    }

    if (pos.length > neg.length) {
        for (let i = 0; i < neg.length; i++) {
            nums[2*i] = pos[i]!;
            nums[2*i+1] = neg[i]!;
        }
        let index = neg.length*2;
        for (let i = neg.length; i < pos.length; i++) {
            nums[index] = pos[i]!;
            index++;
        }
    } else {
        for (let i = 0; i < pos.length; i++) {
            nums[2*i] = pos[i]!;
            nums[2*i+1] = neg[i]!;
        }
        let index = pos.length*2;
        for (let i = neg.length; i < neg.length; i++) {
            nums[index] = neg[i]!;
            index++;
        }
    }

    return nums;
};

const nums = [-1,1, 2, -3, -4, -5];
console.log(rearrangeArrayElementsBySign2(nums));