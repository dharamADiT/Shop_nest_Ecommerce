const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
dotenv.config();
connectDB();
// const bodyParser = require('body-parser');
const app = express();
app.use(cors());
app.get('/', (req, res) => {
    res.send('Shopnest backend is running!');
});
app.use('/api/auth', require('./routes/authRoutes'));
const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
