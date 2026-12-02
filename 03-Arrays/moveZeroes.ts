// 283. Move Zeroes

const swap = (arr: number[], a: number, b: number): void => {
    const temp: number = arr[a]!;
    arr[a] = arr[b]!;
    arr[b] = temp;
}

// optimal approach
const moveZeroes = (arr: number[]): void => {
    let j = -1;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 0) {
            j = i;
            break;
        }
    }

    if (j === -1) return;

    for (let i = j + 1; i < arr.length; i++) {
        if (arr[i] !== 0) {
            swap(arr, i, j);
            j++;
        }
    }
};

const arr: number[] = [1, 0, 2, 3, 2, 0, 0, 3, 4, 1];
moveZeroes(arr);
console.log(arr);

// brute-force approach
// const moveZeroes = (arr: number[]): void => {
//     const temp: number[] = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] !== 0) {
//             temp.push(arr[i]!);
//         }
//     }

//     const nz = temp.length;

//     for (let i = 0; i < nz; i++) {
//         arr[i] = temp[i]!;
//     }

//     for (let i = nz; i < arr.length; i++) {
//         arr[i] = 0;        
//     }
// };

