import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import carRoutes from './routes/carRoutes.js';
import User from './models/User.js';
import Car from './models/Car.js';

dotenv.config();

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);

// Make uploads folder static so images can be served by URL
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Seed a default admin user for testing
const seedAdmin = async () => {
  const adminExists = await User.findOne({ username: 'admin' });
  if (!adminExists) {
    await User.create({ username: 'admin', password: 'password123' });
    console.log('Default Admin Account Created: username: admin | password: password123');
  }
};

// Seed sample cars for testing
const seedCars = async () => {
  const count = await Car.countDocuments();
  if (count === 0) {
    await Car.insertMany([
      {
        make: 'Tesla', model: 'Model S Plaid', year: 2023, price: 105000, mileage: 1200,
        engineType: 'electric', transmission: 'automatic', condition: 'used',
        color: 'Midnight Silver Metallic', location: 'Los Angeles, CA',
        description: 'Blazing fast electric sedan with tri-motor setup and yoke steering wheel.',
        features: ['Autopilot', 'Premium Audio', 'Yoke Steering', 'Cold Weather Package'],
        horsepower: 1020, ownerHistory: 1
      },
      {
        make: 'Porsche', model: '911 GT3', year: 2024, price: 185000, mileage: 50,
        engineType: 'petrol', transmission: 'automatic', condition: 'new',
        color: 'Shark Blue', location: 'Miami, FL',
        description: 'Track-ready street legal sports car. Naturally aspirated flat-six screams to 9k RPM.',
        features: ['Carbon Ceramic Brakes', 'Bucket Seats', 'Sport Chrono', 'PDK'],
        horsepower: 502, ownerHistory: 0
      },
      {
        make: 'BMW', model: 'M5 Competition', year: 2022, price: 95000, mileage: 15600,
        engineType: 'petrol', transmission: 'automatic', condition: 'used',
        color: 'Marina Bay Blue', location: 'Chicago, IL',
        description: 'Luxury super sedan combining daily drivability with incredible twin-turbo V8 performance.',
        features: ['Bowers & Wilkins', 'Executive Package', 'xDrive All-Wheel Drive'],
        horsepower: 617, ownerHistory: 1
      }
    ]);
    console.log('Sample cars injected into the database.');
  }
};

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  // Connect to DB and then seed
  await connectDB();
  await seedAdmin();
  await seedCars();
});
