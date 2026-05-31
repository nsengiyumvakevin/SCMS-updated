const User = require('../models/User');
const bcrypt = require('bcryptjs');

const seedAdmin = async () => {
  try {
    const existing = await User.findOne({ username: 'admin' });
    if (existing) return;

    const hashed = await bcrypt.hash('password123', 10);
    await User.create({ username: 'admin', password: hashed });
    console.log('Default admin user created: admin / password123');
  } catch (error) {
    console.error('seedAdmin error:', error.message);
  }
};

module.exports = seedAdmin;
