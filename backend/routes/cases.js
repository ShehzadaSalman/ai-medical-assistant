const express = require('express');
const db = require('../database');
const authenticateToken = require('../middleware/authMiddleware');
const OpenAI = require('openai');

const router = express.Router();

// Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock-key',
});

// Create a new case
router.post('/', authenticateToken, (req, res) => {
    const { patient_id, title, description } = req.body;
    if (!patient_id || !title) return res.status(400).json({ error: 'Patient ID and Title are required' });

    db.run(`INSERT INTO cases (patient_id, title, description) VALUES (?, ?, ?)`,
        [patient_id, title, description],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: this.lastID, patient_id, title, description, status: 'Open' });
        }
    );
});

// Get case details and messages
router.get('/:id', authenticateToken, (req, res) => {
    const caseId = req.params.id;

    db.get(`SELECT * FROM cases WHERE id = ?`, [caseId], (err, caseData) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!caseData) return res.status(404).json({ error: 'Case not found' });

        db.all(`SELECT * FROM messages WHERE case_id = ? ORDER BY created_at ASC`, [caseId], (err, messages) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({ case: caseData, messages });
        });
    });
});

// Send message (Diagnosis Session)
router.post('/:id/message', authenticateToken, async (req, res) => {
    const caseId = req.params.id;
    const { content } = req.body;

    if (!content) return res.status(400).json({ error: 'Message content is required' });

    // Save User Message
    db.run(`INSERT INTO messages (case_id, sender, content) VALUES (?, 'doctor', ?)`, [caseId, content], async function(err) {
        if (err) return res.status(500).json({ error: err.message });

        // Generate AI Response
        let aiResponseText = '';
        let isTreatmentPlan = false;

        try {
            if (process.env.OPENAI_API_KEY) {
                const completion = await openai.chat.completions.create({
                    messages: [
                        { role: "system", content: "You are a helpful medical assistant. If you provide a treatment plan, start the message with 'TREATMENT PLAN:'." },
                        { role: "user", content }
                    ],
                    model: "gpt-4o",
                });
                aiResponseText = completion.choices[0].message.content;
            } else {
                // Mock Response
                await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay
                if (content.toLowerCase().includes('headache')) {
                    aiResponseText = "TREATMENT PLAN: Recommend rest, hydration, and over-the-counter pain relievers like acetaminophen or ibuprofen.";
                } else if (content.toLowerCase().includes('fever')) {
                    aiResponseText = "TREATMENT PLAN: Monitor temperature, stay hydrated, and take antipyretics if necessary.";
                } else {
                    aiResponseText = "Could you provide more details about the symptoms?";
                }
            }

            if (aiResponseText.includes('TREATMENT PLAN:')) {
                isTreatmentPlan = true;
            }

            // Save AI Response
            db.run(`INSERT INTO messages (case_id, sender, content, is_treatment_plan) VALUES (?, 'ai', ?, ?)`, 
                [caseId, aiResponseText, isTreatmentPlan ? 1 : 0], 
                function(err) {
                    if (err) console.error('Error saving AI response:', err);
                }
            );

            res.json({ 
                userMessage: { sender: 'doctor', content }, 
                aiMessage: { sender: 'ai', content: aiResponseText, is_treatment_plan: isTreatmentPlan } 
            });

        } catch (error) {
            console.error('AI Error:', error);
            res.status(500).json({ error: 'Failed to generate AI response' });
        }
    });
});

module.exports = router;
