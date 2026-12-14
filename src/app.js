const express = require('express');

const app = express();

const filmsRouter = require('./routes/films');
app.use(express.json());

app.use('/films', filmsRouter);

app.get('/', (req, res) => {
  res.send('Film API çalışıyor!');
});

module.exports = app;