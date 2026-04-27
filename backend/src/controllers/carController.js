import Car from '../models/Car.js';

// @desc    Get all cars with filtering
// @route   GET /api/cars
// @access  Public
export const getCars = async (req, res) => {
  try {
    const keyword = req.query.keyword
      ? {
          make: {
            $regex: req.query.keyword,
            $options: 'i',
          },
        }
      : {};

    const filters = { ...keyword };

    if (req.query.make) filters.make = new RegExp(req.query.make, 'i');
    if (req.query.minPrice || req.query.maxPrice) {
      filters.price = {};
      if (req.query.minPrice) filters.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) filters.price.$lte = Number(req.query.maxPrice);
    }
    if (req.query.year) filters.year = Number(req.query.year);
    if (req.query.maxMileage) filters.mileage = { $lte: Number(req.query.maxMileage) };

    const cars = await Car.find(filters).sort({ createdAt: -1 });
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch cars' });
  }
};

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
export const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (car) {
      res.json(car);
    } else {
      res.status(404).json({ message: 'Car not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a car
// @route   POST /api/cars
// @access  Private/Admin
export const createCar = async (req, res) => {
  try {
    const {
      make, model, year, price, mileage, engineType, transmission,
      condition, color, location, description, features, vin,
      fuelEconomy, horsepower, ownerHistory, accidentHistory, serviceHistory
    } = req.body;

    const parsedFeatures = features ? (typeof features === 'string' ? JSON.parse(features) : features) : [];

    const images = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    const car = new Car({
      make, model, year, price, mileage, engineType, transmission,
      condition, color, location, description, features: parsedFeatures, vin,
      fuelEconomy, horsepower, ownerHistory, accidentHistory, serviceHistory,
      images
    });

    const createdCar = await car.save();
    res.status(201).json(createdCar);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid car data', error: error.message });
  }
};

// @desc    Update a car
// @route   PUT /api/cars/:id
// @access  Private/Admin
export const updateCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (car) {
      car.make = req.body.make || car.make;
      car.model = req.body.model || car.model;
      car.year = req.body.year || car.year;
      car.price = req.body.price || car.price;
      car.mileage = req.body.mileage || car.mileage;
      car.engineType = req.body.engineType || car.engineType;
      car.transmission = req.body.transmission || car.transmission;
      car.condition = req.body.condition || car.condition;
      car.color = req.body.color || car.color;
      car.location = req.body.location || car.location;
      car.description = req.body.description || car.description;
      
      if (req.body.features) {
         car.features = typeof req.body.features === 'string' ? JSON.parse(req.body.features) : req.body.features;
      }
      
      car.vin = req.body.vin || car.vin;
      car.fuelEconomy = req.body.fuelEconomy || car.fuelEconomy;
      car.horsepower = req.body.horsepower || car.horsepower;
      car.ownerHistory = req.body.ownerHistory || car.ownerHistory;
      car.accidentHistory = req.body.accidentHistory !== undefined ? req.body.accidentHistory : car.accidentHistory;
      car.serviceHistory = req.body.serviceHistory !== undefined ? req.body.serviceHistory : car.serviceHistory;

      // Handle new images if any are uploaded. We'll simply append them.
      if (req.files && req.files.length > 0) {
        const newImages = req.files.map(file => `/uploads/${file.filename}`);
        car.images = [...car.images, ...newImages];
      }

      const updatedCar = await car.save();
      res.json(updatedCar);
    } else {
      res.status(404).json({ message: 'Car not found' });
    }
  } catch (error) {
    res.status(400).json({ message: 'Invalid data updates' });
  }
};

// @desc    Delete a car
// @route   DELETE /api/cars/:id
// @access  Private/Admin
export const deleteCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (car) {
      await car.deleteOne();
      res.json({ message: 'Car removed successfully' });
    } else {
      res.status(404).json({ message: 'Car not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error on deletion' });
  }
};
