const findMaxConsecutiveOnes = (arr: number[]): number => {
    let count = 0;
    let maxCount = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 1) {
            count++;
            maxCount = Math.max(maxCount, count);
        } else {
            count = 0;
        }
    }

    return maxCount;
};

const arr: number[] = [1, 1, 0, 1, 1, 1];

console.log(findMaxConsecutiveOnes(arr));