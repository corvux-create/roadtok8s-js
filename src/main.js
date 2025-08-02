const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

const appPid = path.resolve(__dirname, 'app.pid');

// Define routes
app.get('/', (req, res) => {
    res.send("<h1>Hello Express World!</h1>");
});

app.get('/api/v2/rocket-man1/', (req, res) => {
    const myObject = {who: "rocket man", where: "mars"};
    const jsonString = JSON.stringify(myObject);
    res.json(jsonString);
})

// Start server on 0.0.0.0 to allow external access (e.g., from browser on host machine)
const server = app.listen(port, '0.0.0.0', () => {
    fs.writeFileSync(appPid, `${process.pid}`);
    console.log(`Server running at http://0.0.0.0:${port}`);
});

