let array = [2, 1, 3, 5, 68]

for (let i = 0; i < array.length; i++) {
    for (let j = i + 1; j < array.length; j++) {

        if (array[i] > array[j]) {
            let temp = array[i]
            array[i] = array[j]
            array[j] = temp
        }
    }
}
console.log(array)

//by using sort inbuild method 
let tem = array.sort();
tem.sort((a, b) => a - b);
console.log(tem)


//sorting array in descending order
tem.sort((a, b) => b-a);
console.log(tem)

