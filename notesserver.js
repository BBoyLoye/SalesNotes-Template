const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const DATA_FILE = './notes.json';

app.use(cors());
app.use(express.json());

// Load notes from the local JSON file
app.get('/api/notes', (req, res) => {
    if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');
    const data = fs.readFileSync(DATA_FILE);
    res.json(JSON.parse(data));
});

// Save notes to the local JSON file
app.post('/api/notes', (req, res) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(req.body, null, 2));
    res.json({ status: 'success' });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));