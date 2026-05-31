const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema(
  {
    deliveryCode: { type: String, required: true, unique: true },
    shipment: { type: mongoose.Schema.Types.ObjectId, ref: 'Shipment', required: true },
    deliveryDate: { type: Date, required: true },
    quantityDelivered: { type: Number, required: true },
    deliveryStatus: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Delivery', deliverySchema);
