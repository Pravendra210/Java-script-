class CoffeMachine {
    start() {
        //call DB
        //filter value
        return `Starting the machine....`;
    }
    brewcoffee() {
        //coplex calculation
        return `Brewing coffee`;
    }
}
let myMachine = new CoffeMachine()
console.log(myMachine.start());
console.log(myMachine.brewcoffee());