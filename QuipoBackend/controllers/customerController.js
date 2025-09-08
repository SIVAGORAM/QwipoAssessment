const Customer = require('../models/Customer');

// Create Customer
exports.createCustomer = async (req, res) => {
  const { firstName, lastName, phone, addresses } = req.body;

  const existing = await Customer.findOne({ phone });
  if (existing) return res.status(400).json({ message: 'Phone already exists' });

  const customer = new Customer({
    firstName,
    lastName,
    phone,
    addresses,
    onlyOneAddress: addresses.length === 1
  });

  await customer.save();
  res.json({ message: 'Customer created successfully', customer });
};

// Read Customer by ID
exports.getCustomer = async (req, res) => {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ message: 'Customer not found' });
  res.json(customer);
};

// Update Customer
exports.updateCustomer = async (req, res) => {
  const updates = req.body;
  const customer = await Customer.findByIdAndUpdate(req.params.id, updates, { new: true });
  if (!customer) return res.status(404).json({ message: 'Customer not found' });
  res.json({ message: 'Customer updated successfully', customer });
};

// Delete Customer
exports.deleteCustomer = async (req, res) => {
  const customer = await Customer.findById(req.params.id);
  if (!customer) return res.status(404).json({ message: 'Customer not found' });

  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: 'Customer deleted successfully' });
};

// View Multiple Addresses
exports.getAddresses = async (req, res) => {
  const customers = await Customer.find({ 'addresses.1': { $exists: true } });
  res.json(customers.map(c => ({ customerId: c._id, addresses: c.addresses })));
};

// Update Multiple Address
exports.updateAddress = async (req, res) => {
  const { customerId, addressIndex } = req.params;
  const updates = req.body;

  const customer = await Customer.findById(customerId);
  if (!customer) return res.status(404).json({ message: 'Customer not found' });

  customer.addresses[addressIndex] = { ...customer.addresses[addressIndex].toObject(), ...updates };
  customer.onlyOneAddress = customer.addresses.length === 1;

  await customer.save();
  res.json({ message: 'Address updated successfully', addresses: customer.addresses });
};

// Search by city, state, pinCode
exports.searchCustomers = async (req, res) => {
  const { city, state, pinCode } = req.query;
  const query = {};

  if (city) query['addresses.city'] = city;
  if (state) query['addresses.state'] = state;
  if (pinCode) query['addresses.pinCode'] = pinCode;

  const customers = await Customer.find(query);
  res.json(customers);
};


// Get all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find(); // Fetch all customers from MongoDB
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};



