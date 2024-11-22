package src;

import express from 'express';
import promptSync from 'prompt-sync';
import UsageInstructions from './UsageInstructions';
import path from 'path';

const app = express();
const prompt = promptSync();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

export function fibUsage(req, res) {
    let msg = '';
    console.log("Welcome to the Fibonacci Calculator!");
    const instructions = UsageInstructions.getInstructions();
    
    if (req.query.feedback) {
        msg = req.query.feedback;
    }

    res.render('usage', {
        msg: msg,
        instructions: instructions,
        exampleUrl: "/fibonacci?number=10",
        exampleLinks: [
            "/fibonacci?number=5",
            "/fibonacci?number=15",
            "/fibonacci?number=20"
        ]
    });

    const userInput = prompt("Do you have any feedback? ");
    if (userInput) {
        msg = userInput;
    }
}

app.get('/usage', fibUsage);
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});