const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors({ origin: 'http://localhost:4200' }));
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // default XAMPP
  database: 'contactformdb'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
  } else {
    console.log('✅ Connected to MySQL');
  }
});

// ✅ Correct POST API for form submission
app.post('/api/contact', (req, res) => {
  const { firstName, lastName, email, notes, gender, agree } = req.body;

  if (!firstName || !lastName || !email || !gender || !agree) {
    return res.status(400).send({ error: 'Missing required fields' });
  }

  const sql = `INSERT INTO contacts1 (firstName, lastName, email, notes, gender, agree) VALUES (?, ?, ?, ?, ?, ?)`;
  db.query(sql, [firstName, lastName, email, notes, gender, agree], (err, result) => {
    if (err) {
      console.error('Error inserting data:', err);
      return res.status(500).send({ error: 'Database insert failed' });
    }
    res.send({ message: '✅ Data inserted successfully', id: result.insertId });
  });
});

// ✅ GET API for displaying all users
// Node.js (Express)
app.get('/api/check-email', (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).send({ error: 'Email is required' });
  }

  const sql = 'SELECT id FROM contacts1 WHERE email = ?';
  db.query(sql, [email], (err, results) => {
    if (err) {
      console.error('Error checking email:', err);
      return res.status(500).send({ error: 'Database error' });
    }

    if (results.length > 0) {
      res.json({ exists: true, id: results[0].id }); // 👈 Return user ID
    } else {
      res.json({ exists: false });
    }
  });
});





// PUT (Update)
app.put('/api/contact/:id', (req, res) => {
  const { firstName, lastName, email, notes, gender, agree } = req.body;
  const { id } = req.params;

  const sql = `UPDATE contacts1 SET firstName=?, lastName=?, email=?, notes=?, gender=?, agree=? WHERE id=?`;
  db.query(sql, [firstName, lastName, email, notes, gender, agree, id], (err, result) => {
    if (err) {
      console.error('Error updating data:', err);
      return res.status(500).send({ error: 'Update failed' });
    }
    res.send({ message: '✅ User updated' });
  });
});

// DELETE
app.delete('/api/contact/:id', (req, res) => {
  const { id } = req.params;
  db.query('DELETE FROM contacts1 WHERE id = ?', [id], (err, result) => {
    if (err) {
      console.error('Error deleting data:', err);
      return res.status(500).send({ error: 'Delete failed' });
    }
    res.send({ message: '🗑️ User deleted' });
  });
});



// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
