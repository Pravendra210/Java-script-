let mynumbers = [2, 5, 7, 9];
let doubledNumbers = []
for (let i = 0; i < mynumbers.length; i++) {
    if (mynumbers[i] == 7) {
        continue;
    }
    doubledNumbers.push(mynumbers[i] * 2);
}
console.log(doubledNumbers);