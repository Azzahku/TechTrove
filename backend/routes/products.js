const express = require('express');
const router = express.Router();
const db = require('../db');

// helpers
function all(sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows));
  });
}
function get(sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => err ? reject(err) : resolve(row));
  });
}
function run(sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err){
      if(err) reject(err);
      else resolve(this);
    });
  });
}

// list products
router.get('/', async (req, res) => {
  try {
    const rows = await all('SELECT * FROM products ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// get single
router.get('/:id', async (req, res) => {
  try {
    const row = await get('SELECT * FROM products WHERE id = ?', [req.params.id]);
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// admin create/update/delete (basic — should protect in prod)
router.post('/', async (req, res) => {
  const { title, description, price, image, stock } = req.body;
  try {
    const r = await run('INSERT INTO products (title,description,price,image,stock) VALUES (?,?,?,?,?)', [title,description,price,image,stock]);
    const p = await get('SELECT * FROM products WHERE id = ?', [r.lastID]);
    res.json(p);
  } catch (err) {
    res.status(500).json({ error: 'Create failed' });
  }
});

router.put('/:id', async (req, res) => {
  const { title, description, price, image, stock } = req.body;
  try {
    await run('UPDATE products SET title=?,description=?,price=?,image=?,stock=? WHERE id=?', [title,description,price,image,stock,req.params.id]);
    const p = await get('SELECT * FROM products WHERE id = ?', [req.params.id]);
    res.json(p);
  } catch (err) {
    res.status(500).json({ error: 'Update failed' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await run('DELETE FROM products WHERE id = ?', [req.params.id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Delete failed' });
  }
});

module.exports = router;
