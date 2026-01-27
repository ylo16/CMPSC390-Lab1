const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(__dirname));

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'yairlopez1819!', // use your MySQL password if needed
  database: 'userDB'
});

const crypto = require('crypto');

app.post('/login', (req, res) => {
  const username = req.body.username;
  const hashedPassword = crypto
    .createHash('sha256')
    .update(req.body.password)
    .digest('hex');
  const sql = `
    SELECT * FROM user
    WHERE username = ? AND password = ?
  `;
  
  db.query(sql, [username, req.body.password], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Server error');
    }
    
    if (results.length > 0) {
      res.send(`Welcome back, ${results[0].first_name}!`);
    } else {
      res.send('Invalid username or password.');
    }
  });
});

app.post('/create-user', (req, res) => {

  const username = req.body.username;
  const firstName = req.body.firstName;
  const lastName = req.body.lastName;
  const birthday = req.body.birthday;

  const hashedPassword = crypto
  .createHash('sha256')
  .update(req.body.password)
  .digest('hex');

  const sql2 =
  `INSERT INTO user (username, password, first_name, last_name, birthday)
    VALUES (?, ?, ?, ?, ?)`;

  db.query(sql2, [username, req.body.password, firstName, lastName, birthday], (err, results) => {
    if (err) {
      console.error("SQL error:", err);
      return res.status(500).send('Error creating user');
    }

    res.send('User created successfully');
  });
});

app.use((req, res) => {
  res.status(404).send('Not Found');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
