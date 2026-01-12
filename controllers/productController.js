const db = require('../models/database');

exports.getAllProducts = (req, res) => {
   
    const apiKey = req.headers['x-api-key'] || req.query.key || req.body.ownerKey;

    if (!apiKey) {
        return res.status(401).json({ message: 'Akses ditolak! API Key tidak ditemukan di Header.' });
    }

    db.query('SELECT id FROM users WHERE api_key = ?', [apiKey], (err, users) => {
        if (err) return res.status(500).json({ error: err.message });
        if (users.length === 0) return res.status(401).json({ message: 'API Key tidak valid!' });

        const userId = users[0].id;

        db.query('SELECT * FROM products WHERE user_id = ?', [userId], (err, products) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(products);
        });
    });
};


exports.createProduct = (req, res) => {
    const apiKey = req.headers['x-api-key'] || req.body.ownerKey;
    const { name, price } = req.body;

    if (!apiKey) return res.status(401).json({ message: 'API Key wajib ada!' });

    db.query('SELECT id FROM users WHERE api_key = ?', [apiKey], (err, users) => {
        if (err || users.length === 0) return res.status(401).json({ message: 'API Key salah!' });

        const userId = users[0].id;
        
        db.query('INSERT INTO products (product_name, price, user_id) VALUES (?, ?, ?)', 
        [name, price, userId], (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ message: 'Produk berhasil ditambahkan!', id: result.insertId });
        });
    });
};

exports.updateProduct = (req, res) => {
    const apiKey = req.headers['x-api-key'] || req.body.ownerKey;
    const { id, name, price } = req.body;

    if (!apiKey) return res.status(401).json({ message: 'API Key wajib ada!' });

    db.query('SELECT id FROM users WHERE api_key = ?', [apiKey], (err, users) => {
        if (err || users.length === 0) return res.status(401).json({ message: 'API Key salah!' });

        const userId = users[0].id;

        db.query('UPDATE products SET product_name = ?, price = ? WHERE id = ? AND user_id = ?', 
        [name, price, id, userId], (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ message: 'Produk tidak ditemukan atau bukan milik Anda' });
            
            res.json({ message: 'Produk berhasil diupdate!' });
        });
    });
};


exports.deleteProduct = (req, res) => {
    const apiKey = req.headers['x-api-key'] || req.body.ownerKey;
    const { id } = req.body;

    if (!apiKey) return res.status(401).json({ message: 'API Key wajib ada!' });

    db.query('SELECT id FROM users WHERE api_key = ?', [apiKey], (err, users) => {
        if (err || users.length === 0) return res.status(401).json({ message: 'API Key salah!' });

        const userId = users[0].id;

        db.query('DELETE FROM products WHERE id = ? AND user_id = ?', [id, userId], (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            if (result.affectedRows === 0) return res.status(404).json({ message: 'Gagal menghapus (Produk tidak ditemukan)' });
            
            res.json({ message: 'Produk berhasil dihapus!' });
        });
    });
};