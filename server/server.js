const express = require('express');
const path = require('path');

const app = express();

const pathToFrontend = path.join(__dirname, '../frontend/dist');
const serveStatic = express.static(pathToFrontend);

app.use(serveStatic);

const port = 8080;
app.listen(port, () => console.log(`Listening at http://localhost:${port}`));