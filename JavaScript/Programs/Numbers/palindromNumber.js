let number = 121;
let originalnumber = number;
rev = 0;

while (number > 0) {
    num1 = number % 10; 1
    rev = rev * 10 + num1; //1*10+2
    number = Math.floor(number / 10)
}
console.log(rev);

if (originalnumber === rev) {
    console.log("number is palindrom");
}
else {
    console.log("number is not palidrom");

}

let num = 1677;
let rev = 0
while (num > 0) {
    num1 = num % 10;
    rev = rev * 10 + num1;
    num = math.floor(num1 % 10);
}
console.log(num)

let n = 30393;
let rev1 = 0;
while (n > 0) {
    const digit = n % 10;
    rev1 = rev1 * 10 + digit;
    n = Math.floor(n / 10);
}
console.log(rev1);
