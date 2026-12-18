const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, '../../data/films.json');

const read = async () => {
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading data:', error);
        throw error;
    }
};

const write = async (data) => {
    try {
        const content = JSON.stringify(data, null, 2);
        await fs.writeFile(filePath, content, 'utf-8');
    } catch (error) {
        console.error('Error writing data:', error);
        throw error;
    }
};

module.exports = {
    read,
    write,
};

//test için
{if (require.main === module) {

    async function test() {

        console.log('Mevcut filmler:', await read());

        const yeniListe = [
            ...(await read()),
            {
                id: Date.now(),
                title: 'Yeni Film',
                year: 2024
            }
        ];

        await write(yeniListe);

        console.log('Yeni film listeye eklendi!');
    }

    test();
}}