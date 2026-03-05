const express = require('express');
const path = require('path');
const app = express();
const tvShows = [
    { title: "Chowder", releaseDate: 2010},
    { title: "Adventure Time", releaseDate: 2011},
    { title: "Regular Show", releaseDate: 2011},
]

const logRoutes = (req, res, next) => {
    const time = new Date().toLocaleString();
    console.log(`${req.method}: ${time}`);
    next();
}
app.use(logRoutes);

const serveTitles = (req, res, next) => {
    res.send(tvShows);
}

const serveRelease = (req, res, next) => {
    const title = req.query.title || "NaN";
    const year = req.query.releaseDate || "NaN";
    res.send({ message: `${title} was released in ${year}`})
}
app.get('/titles', serveTitles);
app.get('/release', serveRelease);

const pathToFrontend = path.join(__dirname, '../frontend/dist');
const serveStatic = express.static(pathToFrontend);

app.use(serveStatic);

const port = 8080;
app.listen(port, () => console.log(`Listening at http://localhost:${port}`));