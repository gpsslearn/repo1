// app/index.js
const express = require('express');
const os = require('os');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    message: "Hello from DevOps Advanced Project!",
    hostname: os.hostname(),
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => res.send('ok'));

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
