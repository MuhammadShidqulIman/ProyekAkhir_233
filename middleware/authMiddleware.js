const { users } = require('../models/database');

const apiKeyGuard = (req, res, next) => {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
        return res.status(401).json({ error: "Akses Ditolak: API Key tidak ditemukan!" });
    }

    const validUser = users.find(user => user.apiKey === apiKey);

    if (!validUser) {
        return res.status(403).json({ error: "API Key Tidak Valid!" });
    }

    req.user = validUser; 
    next();
};

module.exports = apiKeyGuard;