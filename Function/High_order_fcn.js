function createTeaMaker() {
    return function(teaType) {
        return `making ${teaType}`;

    };
}

let teaMaker = createTeaMaker();
console.log(teaMaker("green tea"));