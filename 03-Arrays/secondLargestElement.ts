const largestElementArray = (arr: number[], length: number):number =>{
    let secondLargest : number = Number.MIN_SAFE_INTEGER;
    // console.log(secondLargest);
    let largest: number = arr[0]!;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i]! > largest) {
            secondLargest = largest;
            largest = arr[i]!;
        }else if(arr[i]! < largest && arr[i]! > secondLargest){
            secondLargest = arr[i]!;
        }// else if condition is important as it is used because it might happen that there is no value greater than largest so it might be possible that we won't find our second largest because of the if condition and it stays a negative value but here it helps in finding a better runner up in that case.
    }
    return secondLargest;
}

const arr = [7, 2, 6, 4, 5, 8];
console.log(largestElementArray(arr, arr.length));