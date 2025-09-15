let src = {
    age: 12,
    wt: 66,
    ht: 188
};
let dest = {...src };
console.log("src : ", src);
console.log("dest :", dest); //first cloning is done with the help of spread operator  {...src}