function Tea(type) {
    this.type = type;
    this.describe = function() {
        return `this is a cup of ${this.type};`
    };

}
let lemonTea = new Tea("lemon tea");
console.log(lemonTea);