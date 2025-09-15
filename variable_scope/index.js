var age = 18 //global scope
console.log(age); {
    console.log(age);
}

if (true) {
    console.log(age)
}

for (let i = 0; i < 3; i++) {
    console.log(age);
}

function sayhello() {
    console.log("hii", age);
}
sayhello();

//it means global variable can be used everywhere