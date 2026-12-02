// optimal approach


function findUnion(arr1: number[], arr2: number[]): number[] {
    const n = arr1.length;
    const m = arr2.length;

    let i = 0;
    let j = 0;

    const union: number[] = [];

    while (i < n && j < m) {

        // Case 1: Element from arr1 is smaller
        if (arr1[i]! < arr2[j]!) {
            if (union.length === 0 || union[union.length - 1] !== arr1[i]) {
                union.push(arr1[i]!);
            }
            i++;
        }

        // Case 2: Element from arr2 is smaller
        else if (arr2[j]! < arr1[i]!) {
            if (union.length === 0 || union[union.length - 1] !== arr2[j]) {
                union.push(arr2[j]!);
            }
            j++;
        }

        // Case 3: Both elements are equal
        else {
            if (union.length === 0 || union[union.length - 1] !== arr1[i]) {
                union.push(arr1[i]!);
            }
            i++;
            j++;
        }
    }

    // Process remaining elements of arr1
    while (i < n) {
        if (union.length === 0 || union[union.length - 1] !== arr1[i]) {
            union.push(arr1[i]!);
        }
        i++;
    }

    // Process remaining elements of arr2
    while (j < m) {
        if (union.length === 0 || union[union.length - 1] !== arr2[j]) {
            union.push(arr2[j]!);
        }
        j++;
    }

    return union;
}

const arr1 = [1, 2, 3, 4, 5];
const arr2 = [2, 3, 4, 4, 5, 6];

console.log(findUnion(arr1, arr2));
// [1, 2, 3, 4, 5, 6]



// brute-force approach
// function findUnion(arr1: number[], arr2: number[]): number[] {
//     const unionSet = new Set<number>();

//     // Insert elements of first array
//     for (let i = 0; i < arr1.length; i++) {
//         unionSet.add(arr1[i]!);
//     }

//     // Insert elements of second array
//     for (let i = 0; i < arr2.length; i++) {
//         unionSet.add(arr2[i]!);
//     }

//     // Convert Set into array
//     return Array.from(unionSet).sort((a, b) => a - b);
// }

// const arr1 = [1, 2, 3, 4, 5];
// const arr2 = [2, 3, 4, 4, 5, 6];

// console.log(findUnion(arr1, arr2));
// [1, 2, 3, 4, 5, 6]
