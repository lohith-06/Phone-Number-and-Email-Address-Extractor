// server.js
console.log('Starting server...');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Extract emails and phones using regex
function extractContacts(text) {
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/gi;
  const phoneRegex = /(\+?\d{1,3}[-.\s]?|)\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/g;

  const emails = text.match(emailRegex) || [];
  const phones = text.match(phoneRegex) || [];

  // Simple heuristic: Assume name is the first capitalized word(s) before email or phone
  let name = '';
  const nameMatch = text.match(/[A-Z][a-z]+(?: [A-Z][a-z]+)*/);
  if (nameMatch) name = nameMatch[0];

  return { name, emails, phones };
}

app.post('/extract', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text is required' });

  const result = extractContacts(text);
  res.json(result);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Extraction API running on port ${PORT}`);
});
