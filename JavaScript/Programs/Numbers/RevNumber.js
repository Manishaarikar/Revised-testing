// //revserse number
// let number = 123456;
// let rev = 0;

// while (number > 0)
// {
//     let num = number % 10;
//     rev = rev * 10 + num;
//     number = Math.floor(number / 10);
// }

// console.log(rev);

let num=1234;
let  revnumber= 0;
while( num>=0){
let num1 = num%10;
let revnumber=revnumber*10+num1;
num = Math.floor(num/10);
}
console.log(revnumber)