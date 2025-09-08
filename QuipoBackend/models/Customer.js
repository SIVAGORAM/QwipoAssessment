const mongoose = require('mongoose');
const AddressSchema = require('./Address');

const CustomerSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  addresses: { type: [AddressSchema], default: [] },
  onlyOneAddress: { type: Boolean, default: false },
});

module.exports = mongoose.model('Customer', CustomerSchema);
