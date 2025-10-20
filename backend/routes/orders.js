const express = require('express');
const router = express.Router();
const db = require('../db');

// helpers
function run(sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err){
      if(err) reject(err);
      else resolve(this);
    });
  });
}
function all(sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows));
  });
}

// create order (mock payment)
router.post('/', async (req, res) => {
  try {
    const { user_id, items, total } = req.body;
    const itemsJSON = JSON.stringify(items);
    const r = await run('INSERT INTO orders (user_id, total, items, status) VALUES (?,?,?,?)', [user_id || null, total, itemsJSON, 'paid']);
    const id = r.lastID;
    res.json({ id, status: 'paid' });
  } catch (err) {
    res.status(500).json({ error: 'Order failed' });
  }
});

router.get('/', async (req, res) => {
  try {
    const rows = await all('SELECT * FROM orders ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

module.exports = router;
