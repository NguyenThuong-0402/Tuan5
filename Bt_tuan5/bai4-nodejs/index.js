const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Chào Thương! Ứng dụng Node.js đang chạy trong Docker nè!');
});

app.listen(port, () => {
  console.log(`App đang chạy tại http://localhost:${port}`);
});