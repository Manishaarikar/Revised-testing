// let list = [90, 43, 56, 100.34, 1, 2, 3];

// for (let i = 0; i < list.length; i++) {
//     for (let j = i + 1; j < list.length; j++) {
//         if (list[i] < list[j]) {
//             let temp = list[i];
//             list[i] = list[j]
//             list[j] = temp
//         }
//     }
// }
// console.log(list)
let num = [2,3,4,88.100,121]

for(let i=0;i<num.length;i++)
{
    for(let j=i+1;j<num.length;j++){
        if(num[i]>num[j]){
let temp=num[i];
 num[i] = num[j]
 num[j]=temp

        }
    }
}
console.log(num)