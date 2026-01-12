const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: 'Msi15153',     
    database: 'tech_db',
    port: 3307
});

db.connect((err) => {
    if (err) {
        console.error('Gagal koneksi ke MySQL:', err);
    } else {
        console.log('Berhasil konek ke MySQL Workbench!');
    }
});

module.exports = db;