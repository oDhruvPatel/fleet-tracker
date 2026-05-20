/**
 * Seed script — run with `node seed.js` to populate the database
 * with a sample admin user and demo shipments.
 */
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Shipment = require('./models/Shipment');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding');

    // Clear existing data
    await User.deleteMany({});
    await Shipment.deleteMany({});

    // Create admin user
    const admin = await User.create({
      username: 'admin',
      email: 'admin@shiptrack.com',
      password: 'admin123',
      role: 'admin',
    });

    // Create viewer user
    await User.create({
      username: 'viewer',
      email: 'viewer@shiptrack.com',
      password: 'viewer123',
      role: 'viewer',
    });

    // Create sample shipments
    const shipments = [
      {
        trackingNumber: 'SHP-001',
        origin: 'New York, NY',
        destination: 'Los Angeles, CA',
        status: 'in-transit',
        currentLocation: { lat: 39.8283, lng: -98.5795 },
        estimatedDelivery: new Date('2026-06-01'),
        carrier: 'Fleet Alpha',
        weight: 250,
        notes: 'Fragile electronics',
        createdBy: admin._id,
      },
      {
        trackingNumber: 'SHP-002',
        origin: 'Chicago, IL',
        destination: 'Houston, TX',
        status: 'pending',
        currentLocation: { lat: 41.8781, lng: -87.6298 },
        estimatedDelivery: new Date('2026-06-05'),
        carrier: 'Fleet Beta',
        weight: 500,
        notes: 'Heavy machinery parts',
        createdBy: admin._id,
      },
      {
        trackingNumber: 'SHP-003',
        origin: 'Miami, FL',
        destination: 'Seattle, WA',
        status: 'delivered',
        currentLocation: { lat: 47.6062, lng: -122.3321 },
        estimatedDelivery: new Date('2026-05-15'),
        carrier: 'Fleet Gamma',
        weight: 120,
        notes: 'Medical supplies',
        createdBy: admin._id,
      },
      {
        trackingNumber: 'SHP-004',
        origin: 'Boston, MA',
        destination: 'Denver, CO',
        status: 'delayed',
        currentLocation: { lat: 38.6270, lng: -90.1994 },
        estimatedDelivery: new Date('2026-06-10'),
        carrier: 'Fleet Alpha',
        weight: 340,
        notes: 'Weather delay — rerouting',
        createdBy: admin._id,
      },
      {
        trackingNumber: 'SHP-005',
        origin: 'San Francisco, CA',
        destination: 'Atlanta, GA',
        status: 'in-transit',
        currentLocation: { lat: 35.2271, lng: -80.8431 },
        estimatedDelivery: new Date('2026-06-03'),
        carrier: 'Fleet Beta',
        weight: 180,
        notes: 'Consumer goods',
        createdBy: admin._id,
      },
    ];

    await Shipment.insertMany(shipments);
    console.log('Seed data inserted successfully!');
    console.log('Admin login: admin@shiptrack.com / admin123');
    console.log('Viewer login: viewer@shiptrack.com / viewer123');

    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedData();
