const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname))); // Serve HTML files

// Save email/password to log.txt
app.post('/save', (req, res) => {
  const { email, password } = req.body;
  const logEntry = `Email: ${email}, Password: ${password}\n`;

  fs.appendFile('log.txt', logEntry, (err) => {
    if (err) return res.status(500).send('Error saving data');
    res.send('Saved');
  });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
