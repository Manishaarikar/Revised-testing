let name= "manisha";
/*
let rev = name.split("").reverse().join("");
console.log(rev)*/

//reverse program by using for loop
let surname = "arikar";
let rev = ""

for(let i=surname.length-1;i>=0;i--){
    rev=rev+surname.charAt(i);
}
console.log(rev);
