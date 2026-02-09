const express= require('express')
const router = express.Router();
// Creates a mini Express app
// Helps keep routes modular
// Industry standard for scaling APIs

const userController = require('../controllers/user.controller');
// Imports controller
// ❌ We do NOT write logic here
// Route only maps URL → controller

router.get('/:id', userController.getUser);


router.post('/', userController.createUser);
// HTTP method = POST (create resource)
// /api/users (because /api/users is mounted in app.js)
// Calls createUser controll

module.exports = router;




//Notes

// Why routes should be thin?
// Because changing business logic should not require touching routing.

