require('dotenv').config();
const connect = require('../config/db');
const User = require('../models/user');
const bcrypt = require('bcrypt');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/vehicle_db';

async function seed() {
  await connect(MONGODB_URI);
  await User.deleteMany({});
  const adminPass = await bcrypt.hash('adminpass', 10);
  await User.create({ name: 'Admin', email: 'admin@demo.com', password: adminPass, role: 'admin' });
  console.log('Seeded admin user: admin@demo.com / adminpass');
  process.exit();
}

seed();
