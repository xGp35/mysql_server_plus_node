import express from 'express'
import {getNotes, getNote, createNote} from './database.js'

const app = express()

app.use(express.json())

app.get('/notes', async (req, res) => {
    const notes = await getNotes();
    res.send(notes)
})

app.get('/notes/:id', async (req, res) => {
    const note = await getNote(req.params.id);
    res.send(note)
})

app.post('/notes', express.json(), async (req, res) => {
    const {title, contents} = req.body;
    const newNote = await createNote(title, contents);
    res.status(201).send(newNote)
})

// Error handling middleware

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})

app.listen(8080, () => {
    console.log('Server is running on http://localhost:8080')
})
