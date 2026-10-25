let name = "arikarkk";
for (let i = 0; i < name.length; i++) {

    for (let j = i + 1; j< name.length; j++) {
        if (name[i] === name[j]) {
            console.log("the duplicate character in string is : " + name[i]);
        }
    }
}


