import express from 'express';
import { MongoClient, ObjectId } from 'mongodb';

const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017');
await client.connect();
const proposals = client.db('ip2_lab').collection('proposals');
const app = express();
app.use(express.json({ limit: '8kb' }));

app.get('/api/proposals', async (_req, res) => {
  res.json(await proposals.find().sort({ _id: -1 }).limit(50).toArray());
});

app.post('/api/proposals', async (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  if (!title || title.length > 120) {
    return res.status(400).json({ error: 'Enter a title of 1–120 characters.' });
  }
  const result = await proposals.insertOne({ title });
  res.status(201).json({ _id: result.insertedId, title });
});

app.delete('/api/proposals/:id', async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(400).json({ error: 'Invalid proposal ID.' });
  const result = await proposals.deleteOne({ _id: new ObjectId(req.params.id) });
  if (!result.deletedCount) return res.status(404).json({ error: 'Proposal not found.' });
  res.status(204).end();
});

app.listen(3000, '127.0.0.1', () => console.log('Listening on http://127.0.0.1:3000'));
