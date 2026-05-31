const mongoose = require('mongoose');

const shipmentSchema = new mongoose.Schema(
  {
    shipmentCode: { type: String, required: true, unique: true },
    shipmentName: { type: String, required: true },
    shipmentDate: { type: Date, required: true },
    shipmentStatus: { type: String, required: true },
    destination: { type: String },
    supplier: { type: mongoose.Schema.Types.ObjectId, ref: 'Supplier', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Shipment', shipmentSchema);
