const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../database');

const router = express.Router();
const SECRET_KEY = process.env.JWT_SECRET || 'supersecretkey';

// Register
router.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    db.run(`INSERT INTO doctors (name, email, password) VALUES (?, ?, ?)`, 
        [name, email, hashedPassword], 
        function(err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(400).json({ error: 'Email already exists' });
                }
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({ message: 'Doctor registered successfully', id: this.lastID });
        }
    );
});

// Login
router.post('/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    db.get(`SELECT * FROM doctors WHERE email = ?`, [email], (err, doctor) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!doctor) return res.status(400).json({ error: 'Invalid credentials' });

        const validPassword = bcrypt.compareSync(password, doctor.password);
        if (!validPassword) return res.status(400).json({ error: 'Invalid credentials' });

        const token = jwt.sign({ id: doctor.id, name: doctor.name }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token, doctor: { id: doctor.id, name: doctor.name, email: doctor.email } });
    });
});

module.exports = router;
