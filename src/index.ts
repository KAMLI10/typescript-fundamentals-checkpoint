// The contract that every vehicle must follow.
// An interface has no code: the class writes the body of start().
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// An object that follows the interface directly and logs the default message
const vehicle: Vehicle = {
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
