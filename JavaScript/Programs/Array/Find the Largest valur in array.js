// const arra = [10, 20, 30, 40, 1, 2,]
// let largest = array[0];
// for (let i = 1; i < arr.length; i++) {
//     if (arra[i] > largest) {
//         largest = arra[i];
//     }
// }
// console.log("largest value in the array:"+ largest);

//finding smallets value from array
const arr = [2, 5, 66, 7, 789, 0];
largest = arr[0];
smallet=arr[0]

//looping the array for the largest value
for(let i=1;i<arr.length;i++){
    if(arr[i]>largest){
        largest=arr[i]
    }
}
console.log("largest number from teh array is as : "+ largest)

//loop

for(let j=1;j<arr.length;j++){
    if(arr[j]<smallet){
        smallet=arr[j]
    }
}
console.log("smallest value is as : "+smallet)