// let ar = [2, 2, 4, 5, 4, 5, 8, 99, 10, 0, 0];

// for (let i = 0; i < ar.length; i++) {
//     for (let j = i + 1; j < ar.length; j++) {
//         if (ar[i] === ar[j]) {
//             console.log("duplicate values in a array : " + ar[i])
//         }
//     }
// }

let arr = [1, 1, 2, 3, 3, 5, 5];

for (let i = 0; i < arr.length; i++) {

    for (j = i + 1; j <= arr.length; j++) {
        if (arr[i] === arr[j]) {
            console.log(arr[i])
        }
    }
}
