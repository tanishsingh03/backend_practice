const express = require('express');

const app = express(); // Initialize Express app

app.use(express.json()); // Middleware to parse JSON bodies 

app.get('/health', (req,res)=>{ //used in load balancers & monitoring 
    res.send({ status: 'ok' });
})

app.use('/api/users', require('./routes/user.routes'));

module.exports = app; // Export the app for use in other files (like server.js)

