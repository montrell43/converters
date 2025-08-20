const express = require('express');
const app = express();
const convertHandler = require('./controllers/convertHandler');

// Basic JSON API route
app.get('/api/convert', (req, res) => {
  const input = req.query.input;
  const result = convertHandler.convert(input);
  res.json(result);
});

if (require.main === module) {
  const PORT = 3000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// Only export app for tests
module.exports = app;

// If you want to run the server manually:
// app.listen(3000, () => console.log('Server running on port 3000'));
