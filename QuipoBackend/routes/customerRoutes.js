const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validateRequest = require('../middlewares/validateRequest');
const ctrl = require('../controllers/customerController');

// Create Customer
router.post(
  '/',
  [
    body('firstName').notEmpty(),
    body('lastName').notEmpty(),
    body('phone').notEmpty(),
    body('addresses').isArray({ min: 1 }),
    body('addresses.*.street').notEmpty(),
    body('addresses.*.city').notEmpty(),
    body('addresses.*.state').notEmpty(),
    body('addresses.*.pinCode').notEmpty()
  ],
  validateRequest,
  ctrl.createCustomer
);

// View Multiple Addresses
router.get('/addresses/multiple', ctrl.getAddresses);

// Update Specific Address
router.put('/:customerId/addresses/:addressIndex', ctrl.updateAddress);

// Search Customers (must come BEFORE /:id)
router.get('/search', ctrl.searchCustomers);

// Read Customer
router.get('/:id', ctrl.getCustomer);

// Update Customer
router.put('/:id', ctrl.updateCustomer);

// Delete Customer
router.delete('/:id', ctrl.deleteCustomer);

// Get All Customers
router.get('/', ctrl.getAllCustomers);

module.exports = router;
