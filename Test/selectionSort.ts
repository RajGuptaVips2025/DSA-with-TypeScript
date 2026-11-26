const selectionSort = (arr: number[], n: number): void => {
    for (let i = 0; i <= n - 2; i++) {
        let mini:number = i;
        for (let j = i; j <= n - 1; j++) {
            if (arr[j]! < arr[mini]!) {
                mini = j;
            }
        }
        let temp = arr[mini];
        arr[mini] = arr[i]!;
        arr[i] = temp!;
    }
}

const arr = [5, 2, 4, 1, 3];
selectionSort(arr, arr.length)
console.log(arr);
