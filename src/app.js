const express = require('express');
const config = require('./config/env.js');
const bodyParser = require('body-parser');
const cors = require('cors');

const UserRoutes = require('./routes/index.js');

const app = express();

app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());


app.get('/', (req, res) => {
    res.send({
        message: 'API is running',
        environment: config.environment
    });
});

app.use('/api/v1', UserRoutes);


module.exports = app;
