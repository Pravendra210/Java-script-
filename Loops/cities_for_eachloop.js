let myWorldCities = ["Berlin", "Tokyo", "Sydney", "Paris"];
let traveledCities = [];

myWorldCities.forEach((city) => {
    if (city == "Sydney") {
        return;
    }
    traveledCities.push(city);
});
console.log(traveledCities);