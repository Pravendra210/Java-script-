class calculation {
    static add(a, b) {
        return a + b;
    }

}
let minical = new calculation();
console.log(minical.add(2, 3)); //this can not reach to the static if we remove static then it will run