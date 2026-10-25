let str = "I am in mastercard in mastercard"

let word = str.split(" ");

for (let i = 0; i <word.length; i++) {

    for (let j = i + 1; j < word.length; j++) {
        if (word[i] === word[j]) {
            console.log(word[i])
        }
    }
}

/*let name = "mannissha";
for (let i = 0; i <= name.length; i++) {
    for (let j = i + 1; j <= name.length; j++) {
        if (name[i] === name[j]) {
            console.log(name[i])
        }

    }

}*/

