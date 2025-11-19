const express = require('express');
const app = express();
app.use(express.json());

let cars = [
 { id: 1, brand: "Toyota", model: "Corolla", year: 2020, available: true, pricePerDay: 25000 },
 { id: 2, brand: "Peugeot", model: "308", year: 2019, available: false, pricePerDay: 20000 }
];

// GET all cars + filters
app.get('/cars', (req, res) => {
  let result = cars;

  const { brand, minPrice, maxPrice, available } = req.query;

  if (brand) {
    result = result.filter(c => c.brand.toLowerCase() === brand.toLowerCase());
  }
  if (minPrice) {
    result = result.filter(c => c.pricePerDay >= Number(minPrice));
  }
  if (maxPrice) {
    result = result.filter(c => c.pricePerDay <= Number(maxPrice));
  }
  if (available) {
    result = result.filter(c => c.available == (available === "true"));
  }

  res.json(result);
});

// GET by id
app.get('/cars/:id', (req, res) => {
  const id = Number(req.params.id);
  const car = cars.find(c => c.id === id);
  if (!car) return res.status(404).json({ message: "Car not found" });
  res.json(car);
});

// POST create
app.post('/cars', (req, res) => {
  const newCar = { id: Date.now(), ...req.body };
  cars.push(newCar);
  res.status(201).json(newCar);
});

// PUT update
app.put('/cars/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = cars.findIndex(c => c.id === id);
  if (index === -1) return res.status(404).json({ message: "Car not found" });

  cars[index] = { ...cars[index], ...req.body };
  res.json(cars[index]);
});

// DELETE
app.delete('/cars/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = cars.findIndex(c => c.id === id);
  if (index === -1) return res.status(404).json({ message: "Car not found" });

  const removed = cars.splice(index, 1);
  res.json(removed[0]);
});

app.listen(3000, () => console.log("API running on port 3000"));

