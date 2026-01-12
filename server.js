const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = 3000;


app.use(cors()); 
app.use(bodyParser.json());
app.use(express.static('public')); 


app.use('/api', apiRoutes);


app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});