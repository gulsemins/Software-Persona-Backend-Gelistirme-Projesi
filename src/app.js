const express = require('express');
const app = express();

const filmsRouter = require('./routes/films');
const logger = require('./middleware/logger');

app.use(express.json());

app.use(logger); 

app.use('/films', filmsRouter);


app.get('/', (req, res) => {
  res.send('Film API çalışıyor!');
});

app.use((req, res) => {
  res.status(404).json({
    basarili: false,
    mesaj: 'Sayfa bulunamadı'
  });
});

module.exports = app;