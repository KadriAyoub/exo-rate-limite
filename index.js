const express = require('express');
const app = express();
require('dotenv').config()
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');

const port = process.env.PORT
const DB_CONNECTION = process.env.DB_CONNECTION

const limiter = rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 100,
    message: 'Too many requests, please try again later.',
});
app.use(limiter);

app.get('/', (req, res) => {
    res.status(200).send('Hello !!!')
})

mongoose.connect(DB_CONNECTION)
    .then(() => console.log('Connected!'))
    .catch((error) => console.log(error))

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});