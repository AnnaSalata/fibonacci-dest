package src;

const fs = require('fs');
const http = require('http');

const handleIndexRequest = (req, res) => {
    if (req.method === 'GET' && req.url === '/index') {
        fs.access('index.html', fs.constants.F_OK, (err) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('index.html not found');
                return;
            }
            fs.readFile('index.html', 'utf8', (err, data) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end('Error reading the file');
                    return;
                }
                const modifiedContent = data.replace('{{ title }}', 'Fibonacci Application');
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(modifiedContent);
            });
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
};

const server = http.createServer(handleIndexRequest);

server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});