const largestElementArray = (arr: number[], length: number) =>{
    let largest = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]! > largest!) {
            largest = arr[i];
        }
    }
    return largest;
}

const arr = [7, 2, 6, 4, 5, 8];
console.log(largestElementArray(arr, arr.length));