const User = require('../model/UserModel');

const UserServices = {
    // Fetch all users
    async getAllUsers() {
        return await User.findAll();
    },

    // Fetch a user by ID
    async getUserById(id) {
        return await User.findByPk(id);
    },

    // Create a new user
    async createUser(userData) {
        return await User.create(userData);
    },
};

module.exports = UserServices;