let promis1 = new Promise((resolve, reject) => {
    let success = true;
    if (success) {
        resolve("promis fulfill");
    } else {
        reject("promis Rejected");
    }
});
promis1.then((message) => {
    console.log("the ka message is " + message);

}).catch((error) = > {
    console.log("error :" + error);
})