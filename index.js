import express from 'express';

const app = express();
app.use(express.json());

app.use(express.urlencoded());
app.set('view engine', 'pug');
app.set('views', './views');

const bbdd =
    [
        { id: 1, name: 'Cloud Strife', job: 'Soldier', weapon: 'Buster sword', level: 25 },
        { id: 2, name: 'Tifa Lockhart', job: 'Fighter', weapon: 'Leather gloves', level: 22 },
        { id: 3, name: 'Aerith Gainsborough', job: 'Mage', weapon: 'Magic staff', level: 20 }
    ];

app.get('/characters', (req, res) => {
    res.json(bbdd);
})

app.get('/characters/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const character = bbdd.find(ch => ch.id === id);
    if (character) {
        res.json(character);
    } else {
        return res.status(404).json({ err: 'Character not found' });
    }
})

app.post('/characters', (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: 'Request body is empty' });
    }
    const { id, name, job, weapon, level } = req.body;

    const idExist = bbdd.find(ch => ch.id === id);
    if (idExist) {
        return res.status(400).json({ error: 'Id already exists' });
    }
    const nameExist = bbdd.find(nm => nm.name === name);
    if (nameExist) {
        return res.status(400).json({ error: 'Name already exists' });
    }
    if (level < 1 || level > 99) {
        return res.status(400).json({ error: 'Level must be between 1 and 99' });
    }
    const newCh = { id, name, job, weapon, level };
    bbdd.push(newCh);
    res.status(201).json(newCh);
});

app.put('/characters/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ err: 'The body is empty' });
    }
    const { id: newId, name, job, weapon, level } = req.body;
    const index = bbdd.findIndex(ch1 => ch1.id === id);
    const idExists = bbdd.find(ch3 => ch3.id === newId);
    const nameExists = bbdd.find(ch2 => ch2.name === name);
    if (index === -1) {
        return res.status(404).json({ err: 'Character does not exist' });
    }
    if (idExists || nameExists) {
        return res.status(400).json({ err: 'The id or name alredy exists' });
    }
    if (level < 1 || level > 99) {
        return res.status(400).json({ err: 'Level must be between 1 and 99' });
    }
    bbdd[index] = { id: newId, name, job, weapon, level };
    res.status(204).send('Character modified right');
})

app.delete('/characters/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = bbdd.findIndex(ch1 => ch1.id === id);
    if (index === -1) {
        return res.status(404).json({ err: 'Character does not exist' });
    }
    bbdd.splice(index, 1);
    res.status(204).send('Character removed right');
})

app.get('/', (req, res) => {
    res.render('index', { title: 'Welcome!' });
})

app.get('/index', (req, res) => {
    res.render('index', { title: 'Welcome!' });
})

app.get('/list', (req, res) => {
    res.render('list', { title: 'Character List', characters: bbdd });
})

app.get('/new', (req, res) => {
    res.render('new', { title: 'New Character' });
})

app.post('/new', (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: 'Request body is empty' });
    }
    const { id, name, job, weapon, level } = req.body;
    const idNum = parseInt(id);
    const levelNum = parseInt(level);

    const idExist = bbdd.find(ch => ch.id === idNum);
    if (idExist) {
        return res.status(400).render('new', { title: 'New Character', error: 'Id already exists' });
    }
    const nameExist = bbdd.find(nm => nm.name === name);
    if (nameExist) {
        return res.status(400).render('new', { title: 'New Character', error: 'Name already exists' });
    }
    if (levelNum < 1 || levelNum > 99) {
        return res.status(400).render('new', { title: 'New Character', error: 'Level must be between 1 and 99' });
    }
    const newCh = {
        id: idNum,
        name: name,
        job: job,
        weapon: weapon,
        level: levelNum
    };
    bbdd.push(newCh);
    res.redirect('/list');
})

app.listen(8080, () => {
    console.log('Server listen in 8080');
});