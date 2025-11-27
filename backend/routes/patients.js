const express = require('express');
const db = require('../database');
const authenticateToken = require('../middleware/authMiddleware');

const router = express.Router();

// Get all patients for the logged-in doctor
router.get('/', authenticateToken, (req, res) => {
    db.all(`SELECT * FROM patients WHERE created_by = ? ORDER BY created_at DESC`, [req.user.id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Create a new patient
router.post('/', authenticateToken, (req, res) => {
    const { name, age, gender, contact_info } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });

    db.run(`INSERT INTO patients (name, age, gender, contact_info, created_by) VALUES (?, ?, ?, ?, ?)`,
        [name, age, gender, contact_info, req.user.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: this.lastID, name, age, gender, contact_info });
        }
    );
});

// Get cases for a specific patient
router.get('/:id/cases', authenticateToken, (req, res) => {
    const patientId = req.params.id;
    db.all(`SELECT * FROM cases WHERE patient_id = ? ORDER BY created_at DESC`, [patientId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

module.exports = router;
