const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema(
  {
    supplierCode: { type: String, required: true, unique: true },
    supplierName: { type: String, required: true },
    telephone: { type: String },
    address: { type: String },
    email: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Supplier', supplierSchema);
