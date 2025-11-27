const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./database');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth');
const patientRoutes = require('./routes/patients');
const caseRoutes = require('./routes/cases');

app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/cases', caseRoutes);

app.get('/', (req, res) => {
    res.send('AI Medical Assistant API is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
