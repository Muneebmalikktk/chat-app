const express = require('express');
const app = express();
require('dotenv').config({ path: '../.env' });
const { connectDB } = require('./config/db.js');
const { register } = require('./controllers/auth.controller.js')
const corsMiddleware = require('./middleware/cors.js')
const bcrypt = require('bcrypt');
const port = process.env.PORT;

// establish mongodb connnection 
connectDB();

app.use(express.json())
app.use(corsMiddleware)

app.post('/api/register', register)

app.listen(port, () => {
    console.log('server is running on port', port);
})

module.exports = app;