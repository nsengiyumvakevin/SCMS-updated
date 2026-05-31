const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const seedAdmin = require('./config/seedAdmin');
const apiRoutes = require('./routes/api');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));

connectDB();
seedAdmin();

app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'SCMS backend is running' });
});

app.listen(PORT, () => {
  console.log(`SCMS backend listening on port ${PORT}`);
});
