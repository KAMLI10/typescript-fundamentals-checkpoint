"use strict";
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// An object that follows the interface directly and logs the default message
const vehicle = {
    make: "Generic",
    model: "Vehicle",
    year: 2020,
    start() {
        console.log("Engine started");
    },
};
const myCar = new Car("Toyota", "Corolla", 2022);
vehicle.start(); // Engine started
myCar.start(); // Car engine started
