package src;

const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/test_script', (req, res) => {
    res.type('text/html');
    res.status(200).sendFile(path.join(__dirname, 'test_script.html'), (err) => {
        if (err) {
            res.status(404).send('File not found');
        }
    });
});

module.exports = router;