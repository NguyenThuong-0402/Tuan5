const express = require('express');
const mysql = require('mysql2');
const app = express();

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || 'password',
  database: process.env.DB_NAME || 'testdb'
});

connection.connect(err => {
  if (err) {
    console.error('Kết nối MySQL thất bại: ' + err.stack);
    return;
  }
  console.log('Đã kết nối MySQL thành công!');
});

app.get('/', (req, res) => {
  res.send('<h1>Node.js và MySQL đã kết nối thành công trong Docker!</h1>');
});

app.listen(3000, () => {
  console.log('App đang chạy tại cổng 3000');
});