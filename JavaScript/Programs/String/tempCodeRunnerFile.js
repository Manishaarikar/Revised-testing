let str = "I am in mastercard in mastercard"

let word = str.split(" ");

for (let i = 0; i <word.length; i++) {

    for (let j = 1 + 1; j < word.length; j++) {
        if (word[i] === word[j]) {
            console.log(word[i])
        }
    }
}