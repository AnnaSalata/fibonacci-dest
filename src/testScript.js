package src;

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

app.get('/test_script.html', (req, res) => {
    const filePath = path.resolve(__dirname, 'testScript.html');
    fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
            res.status(404).send('File not found');
            return;
        }
        res.sendFile(filePath);
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;