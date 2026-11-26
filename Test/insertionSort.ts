const insertionSort = (arr: number[], n: number): void => {
    for (let i = 0; i < n; i++) {
        let j = i;
        while (arr[j] < arr[j - 1] && j > 0) {
            let temp = arr[j-1];
            arr[j-1] = arr[j];
            arr[j] = temp;  
            j--;
        }
    }
}

const arr = [3, 1, 3, 2, 1];
insertionSort(arr, arr.length)
console.log(arr);