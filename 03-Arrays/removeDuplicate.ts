// leetcode 26. Remove Duplicates from Sorted Array

const removeDuplicate = (arr: number[], length: number):number =>{
    let i: number = 0;
    for (let j = 1; j < length; j++) {
        if (arr[j] !== arr[i]) {
            i++;
            arr[i] = arr[j]!;
        }
    }
    return (i+1);
}

const arr = [2, 2, 4, 4, 5, 5, 6, 6, 6];
console.log(removeDuplicate(arr, arr.length));