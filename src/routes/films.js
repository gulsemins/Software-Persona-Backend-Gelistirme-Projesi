const express = require('express');
const validation = require('../middleware/validations');
const { read, write } = require('../utils/file');
const { randomUUID } = require('crypto');

const router = express.Router();

router.get('/', async (req, res) => {
    let films = await read();

    const filters = ["ad", "yonetmen", "yil", "tur", "puan"];

    for (const field of filters) {
        const value = req.query[field];
        if (value) {
            films = films.filter((film) => 
            film[field] && film[field].toString().toLowerCase().includes(value.toLowerCase()));
        }
    }
    res.status(200).json(films);
});

router.get('/:id', async (req, res) => {
    const films = await read();
    const film = films.find(film => film.id === req.params.id);

    if (!film) {
        return res.status(404).json({
            basarili: false,
            mesaj: 'Film bulunamadı'
        });
    }

    res.status(200).json(film);
});

router.post('/', validation(true), async (req, res) => {
    const newFilm = {
        ...req.body,
        id: randomUUID()
    };

    const films = await read();
    films.push(newFilm);

    await write(films);

    res.status(201).json({
        mesaj: 'Film eklendi',
        film: newFilm
    });
});

router.put('/:id', validation(false), async (req, res) => {
    const filmId = req.params.id;
    const films = await read();

    const filmIndex = films.findIndex(
        film => film.id === filmId
    );

    if (filmIndex === -1) {
        return res.status(404).json({
            basarili: false,
            mesaj: 'Film bulunamadı'
        });
    }

    const oldFilm = films[filmIndex];
    const updatedFilm = req.body;

    films[filmIndex] = {
        ...oldFilm,
        ...updatedFilm,
        id: oldFilm.id
    };

    await write(films);

    res.json({
        basarili: true,
        mesaj: 'Film güncellendi',
        onceki: oldFilm,
        guncel: films[filmIndex]
    });
});

router.delete('/:id', async (req, res) => {
    const filmId = req.params.id;
    const films = await read();

    const filmIndex = films.findIndex(
        film => film.id === filmId
    );

    if (filmIndex === -1) {
        return res.status(404).json({
            basarili: false,
            mesaj: 'Film bulunamadı'
        });
    }

    const deletedFilm = films.splice(filmIndex, 1)[0];

    await write(films);

    res.status(200).json({
        basarili: true,
        mesaj: 'Film silindi',
        silinen: deletedFilm
    });
});

module.exports = router;
