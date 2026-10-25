//using inbuilt function
// let array = [1, 2, 2, 3, 4, 4, 5, 6, 6]
// let result = [];

// for (let i = 0; i < array.length; i++) {
//     if (!result.includes(array[i])) {
//         result.push(array[i])
//     }
// }
// console.log(result);








//without using inbuilt function
let arr = [1, 1, 2, 3, 3, 5, 5];

for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j]) {
            arr[j] = -1;
        }
    }
}

for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== -1) {
        console.log(arr[i]);
    }
}