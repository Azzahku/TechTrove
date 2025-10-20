const db = require('./db');

function run(sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err){
      if(err) reject(err);
      else resolve(this);
    });
  });
}

async function seed() {
  try {
    await run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT,
      role TEXT DEFAULT 'user'
    );`);

    await run(`CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      price REAL,
      image TEXT,
      stock INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`);

    await run(`CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      total REAL,
      items TEXT,
      status TEXT DEFAULT 'created',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`);

    // seed admin user (password: admin123)
    const bcrypt = require('bcrypt');
    const pw = await bcrypt.hash('admin123', 10);
    await run(`INSERT OR IGNORE INTO users (id, name, email, password, role) VALUES (1, 'Admin', 'admin@demo.local', ?, 'admin')`, [pw]);

    // seed products
    const products = [
      ['UI Templates Pack','Bundle of Figma templates',9.99,'https://picsum.photos/seed/ui/800/600',25],
      ['CapCut Preset Pack','10 cinematic presets',7.5,'https://picsum.photos/seed/cap/800/600',40],
      ['Canva Marketing Pack','100+ Canva templates',12.0,'https://picsum.photos/seed/canva/800/600',18],
      ['E-book: Growth Hacking','Growth marketing techniques',4.99,'https://picsum.photos/seed/ebook/800/600',100]
    ];
    for(const p of products){
      await run(`INSERT OR IGNORE INTO products (title, description, price, image, stock) VALUES (?,?,?,?,?)`, p);
    }

    console.log('Seeding completed.');
    process.exit(0);
  } catch (err) {
    console.error('Seed error', err);
    process.exit(1);
  }
}

seed();