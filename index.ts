// Describes the properties and method that every vehicle must provide.
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Car implements the Vehicle contract with its own start behavior.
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

// Create a Car object and start it.
const car = new Car("Toyota", "Camry", 2022);
car.start();
