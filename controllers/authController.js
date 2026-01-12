const db = require('../models/database');
const crypto = require('crypto'); 

exports.register = (req, res) => {
    const { dev, toko, email, password } = req.body;
    const sql = "INSERT INTO users (full_name, shop_name, email, password) VALUES (?, ?, ?, ?)";
    
    db.query(sql, [dev, toko, email, password], (err, result) => {
        if (err) {
            if(err.code === 'ER_DUP_ENTRY') return res.status(400).json({message: "Email sudah terdaftar!"});
            return res.status(500).json({message: "Gagal daftar", error: err});
        }
        res.json({ message: "Register Berhasil!", userId: result.insertId });
    });
};

exports.login = (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, results) => {
        if (err) return res.status(500).json({error: err});
        
        if (results.length > 0) {
            const user = results[0];
            res.json({
                status: "success",
                user: {
                    id: user.id,
                    dev: user.full_name,
                    toko: user.shop_name,
                    email: user.email,
                    apiKey: user.api_key 
                }
            });
        } else {
            res.status(401).json({ message: "Email atau Password Salah!" });
        }
    });
};


exports.generateKey = (req, res) => {
    const { email } = req.body; 

    
    const randomStr = crypto.randomBytes(8).toString('hex').toUpperCase();
    
   
    const serverKey = "KEY-TECH-" + randomStr; 

    const sql = "UPDATE users SET api_key = ? WHERE email = ?";

    db.query(sql, [serverKey, email], (err, result) => {
        if (err) return res.status(500).json({error: err});
        
        res.json({ 
            message: "API Key berhasil dibuat!", 
            apiKey: serverKey 
        });
    });
};

exports.getAllStores = (req, res) => {
    const sql = "SELECT full_name as dev, shop_name as toko, api_key as keyData FROM users";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({error: err});
        res.json(results);
    });
};


exports.adminGetAllProducts = (req, res) => {
    
    const sql = `
        SELECT products.id, products.product_name, products.price, users.shop_name 
        FROM products 
        JOIN users ON products.user_id = users.id
    `;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};