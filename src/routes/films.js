
const express = require('express');
const { read, write } = require('../utils/file');

const router = express.Router();

router.get('/', async (req, res) => {
    const films = await read();
    res.json(films);
});

router.post('/', async (req, res) => {
    const newFilm = {
        ...req.body,
        id: Date.now()
    };

    const films = await read();
    films.push(newFilm);

    await write(films);

    res.status(201).json({
        mesaj: 'Ürün eklendi',
        film: newFilm
    });
});

router.put('/:id', async (req, res) => {
    const filmId = Number(req.params.id);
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
    const filmId = Number(req.params.id);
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

    res.json({
        basarili: true,
        mesaj: 'Film silindi',
        silinen: deletedFilm
    });
});

module.exports = router;
