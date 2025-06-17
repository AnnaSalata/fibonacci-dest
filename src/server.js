package

const express = require('express');
const TestScriptController = require('./TestScriptController');

const app = express();
const PORT = 3000;

app.use(express.static('public'));

app.use('/test', (req, res, next) => {
    try {
        TestScriptController(req, res, next);
    } catch (error) {
        res.status(500).send('Internal Server Error');
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});