require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connect = require('./config/db');

const authRoutes = require('./routes/auth');
const reportRoutes = require('./routes/report');

const app = express();
app.use(express.json({ limit: '5mb' }));
app.use(morgan('dev'));
app.use(cors());

const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/vehicle_db';

connect(MONGODB_URI);

app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);

app.get('/', (req, res) => res.send('Smart Vehicle Diagnostic Backend'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
