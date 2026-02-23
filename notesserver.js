const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const DATA_FILE = './notes.json';

app.use(cors());
app.use(express.json());

function sortNotes(notes) {
    return notes.sort((a, b) => {
        const oppA = (a.opportunity || '').toString();
        const oppB = (b.opportunity || '').toString();
        const catA = (a.category || '').toString();
        const catB = (b.category || '').toString();

        const opportunityComparison = oppA.localeCompare(oppB, undefined, { sensitivity: 'base' });
        if (opportunityComparison !== 0) return opportunityComparison;

        return catA.localeCompare(catB, undefined, { sensitivity: 'base' });
    });
}

// Load notes from the local JSON file
app.get('/api/notes', (req, res) => {
    if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');
    const data = fs.readFileSync(DATA_FILE);
    const notes = JSON.parse(data);
    res.json(sortNotes(notes));
});

// Save notes to the local JSON file
app.post('/api/notes', (req, res) => {
    const sortedNotes = sortNotes(Array.isArray(req.body) ? req.body : []);
    fs.writeFileSync(DATA_FILE, JSON.stringify(sortedNotes, null, 2));
    res.json({ status: 'success' });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));