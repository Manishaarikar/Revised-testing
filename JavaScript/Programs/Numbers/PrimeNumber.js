//A prime number is a number that is divisible by only 2 numbers:
let num = 10;
let count = 0;
for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
        count++
    }
}
if (count === 2) {
    console.log("number is prime number")
}
else {
    console.log("number is not prime number")
}