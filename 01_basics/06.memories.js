//Stack (primitive )

// Heap (Non-primitive)


//Example :

let myYoutubename = "HarshalPatil"

let anothername = myYoutubename
anothername = "Rahipatil"

console.log(myYoutubename);
console.log(anothername);

let userOne = {
    email: "patilharshal2509@gmail.com",
    upi: "harshprem@hr"

}

let userTwo = userOne

userTwo.email = "rahipatil@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);