const express = require('express');
const router = express.Router();

const UserController = require('../controller/UserController');

// Get all users
router.get('/', UserController.getAllUsers);

// Get single user by id
router.get('/:id', UserController.getUserById);

// Create a new user
router.post('/', UserController.createUser);

// Update an existing user
router.put('/:id', UserController.updateUser);

module.exports = router;