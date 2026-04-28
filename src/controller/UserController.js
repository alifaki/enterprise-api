const UserServices = require('../servies/UserServices');

const UserController = {
    // Get all users
    async getAllUsers(req, res) {
        try {
            res.status(200).json({ message: 'Hello World' });
            // const users = await UserServices.getAllUsers();
            // res.status(200).json(users);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // Get single user by id
    async getUserById(req, res) {
        try {
            const user = await UserServices.getUserById(req.params.id);
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.status(200).json(user);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // Create a new user
    async createUser(req, res) {
        try {
            const createdUser = await UserServices.createUser(req.body);
            res.status(201).json(createdUser);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    // Update an existing user
    async updateUser(req, res) {
        try {
            const updatedUser = await UserServices.updateUser(req.params.id, req.body);
            if (!updatedUser) {
                return res.status(404).json({ error: 'User not found or not updated' });
            }
            res.status(200).json(updatedUser);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
};

module.exports = UserController;