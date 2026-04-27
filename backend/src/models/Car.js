import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  make: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  price: { type: Number, required: true },
  mileage: { type: Number, required: true },
  engineType: { type: String, enum: ['petrol', 'diesel', 'electric', 'hybrid'], required: true },
  transmission: { type: String, enum: ['manual', 'automatic'], required: true },
  condition: { type: String, enum: ['new', 'used'], required: true },
  color: { type: String },
  location: { type: String },
  description: { type: String },
  features: { type: [String], default: [] },
  vin: { type: String },
  fuelEconomy: { type: String },
  horsepower: { type: Number },
  ownerHistory: { type: Number },
  accidentHistory: { type: Boolean, default: false },
  serviceHistory: { type: Boolean, default: false },
  images: { type: [String], default: [] } // Array of file paths served locally
}, { timestamps: true });

const Car = mongoose.model('Car', carSchema);
export default Car;
