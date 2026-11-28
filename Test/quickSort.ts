const swap = (arr: number[], a: number, b: number): void => {
    const temp: number = arr[a]!;
    arr[a] = arr[b]!;
    arr[b] = temp;
}

const partition = (arr: number[], low: number, high: number): number => {
    let pivot: number = arr[low]!;
    let i = low;
    let j = high;

    while (i < j) {
        while (arr[i]! <= pivot && i < high) {
            i++
        }
        while (arr[j]! > pivot && j > low) {
            j--
        }
        if (i < j) swap(arr, i, j);
    }
    swap(arr, low, j);
    return j;
}


const quickSort = (arr: number[], low: number, high: number): void => {
    if (low >= high) return;
    let partitionIndex = partition(arr, low, high);
    quickSort(arr, low, partitionIndex-1);
    quickSort(arr, partitionIndex + 1, high);
}

const arr = [3, 1, 3, 6, 2, 1];
quickSort(arr, 0, arr.length - 1);
console.log(arr);