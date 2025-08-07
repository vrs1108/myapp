const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const os = require('os');

const app = express();
const port = 3000;

require('dotenv').config();

mongoose.connect(process.env.MongoUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connected to MongoDB');
}).catch(err => { 
    console.error('MongoDB connection error:', err);
});

app.use(express.json());

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});


