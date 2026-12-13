const express = require('express');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Film API çalışıyor!');
});

module.exports = app;