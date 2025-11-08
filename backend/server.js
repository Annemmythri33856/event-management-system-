const express = require('express');
const app = express();
const port = process.env.PORT || 4000;

app.use(express.json());

app.get('/healthz', (req, res) => res.status(200).send('OK'));
app.get('/api/events', (req, res) => {
  res.json([{ id: 1, name: 'Sample Event', date: '2025-12-01' }]);
});

app.post('/api/book', (req, res) => {
  const body = req.body || {};
  res.json({ status: 'booked', payload: body });
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
