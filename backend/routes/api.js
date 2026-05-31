const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authenticate = require('../middleware/auth');
const Supplier = require('../models/Supplier');
const Shipment = require('../models/Shipment');
const Delivery = require('../models/Delivery');
const User = require('../models/User');

const router = express.Router();

router.post('/auth/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET || 'scms-secret', {
      expiresIn: '12h',
    });

    res.json({ token, username: user.username });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/suppliers', authenticate, async (req, res) => {
  const suppliers = await Supplier.find().sort({ createdAt: -1 });
  res.json(suppliers);
});

router.post('/suppliers', authenticate, async (req, res) => {
  const { supplierCode, supplierName, telephone, address, email } = req.body;
  try {
    const supplier = await Supplier.create({ supplierCode, supplierName, telephone, address, email });
    res.status(201).json(supplier);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/shipments', authenticate, async (req, res) => {
  const shipments = await Shipment.find().populate('supplier').sort({ shipmentDate: -1 });
  res.json(shipments);
});

router.post('/shipments', authenticate, async (req, res) => {
  const { shipmentCode, shipmentName, shipmentDate, shipmentStatus, destination, supplierId } = req.body;
  try {
    const shipment = await Shipment.create({ shipmentCode, shipmentName, shipmentDate, shipmentStatus, destination, supplier: supplierId });
    res.status(201).json(shipment);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/deliveries', authenticate, async (req, res) => {
  const deliveries = await Delivery.find().populate({ path: 'shipment', populate: { path: 'supplier' } }).sort({ deliveryDate: -1 });
  res.json(deliveries);
});

router.post('/deliveries', authenticate, async (req, res) => {
  const { deliveryCode, shipmentId, deliveryDate, quantityDelivered, deliveryStatus } = req.body;
  try {
    const delivery = await Delivery.create({ deliveryCode, shipment: shipmentId, deliveryDate, quantityDelivered, deliveryStatus });
    res.status(201).json(delivery);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

const rangeToDate = (range) => {
  const now = new Date();
  if (range === 'weekly') {
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
  }
  if (range === 'monthly') {
    return new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
  }
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
};

router.get('/reports', authenticate, async (req, res) => {
  const range = req.query.range || 'daily';
  const since = rangeToDate(range);

  const supplierCount = await Supplier.countDocuments({ createdAt: { $gte: since } });
  const shipmentCount = await Shipment.countDocuments({ createdAt: { $gte: since } });
  const deliveryCount = await Delivery.countDocuments({ createdAt: { $gte: since } });

  const shipments = await Shipment.find({ createdAt: { $gte: since } }).populate('supplier');
  const deliveries = await Delivery.find({ createdAt: { $gte: since } }).populate({ path: 'shipment', populate: { path: 'supplier' } });

  res.json({ range, supplierCount, shipmentCount, deliveryCount, shipments, deliveries });
});

module.exports = router;
