// const fetch = require('node-fetch'); // Built-in in Node 18+

const BASE_URL = 'http://localhost:5000/api';

async function test() {
    try {
        console.log('--- Starting API Test ---');

        // 1. Register
        const email = `doctor_${Date.now()}@test.com`;
        console.log(`Registering doctor: ${email}`);
        const registerRes = await fetch(`${BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Dr. Test', email, password: 'password123' })
        });
        const registerData = await registerRes.json();
        console.log('Register Response:', registerData);

        // 2. Login
        console.log('Logging in...');
        const loginRes = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password: 'password123' })
        });
        const loginData = await loginRes.json();
        console.log('Login Response:', loginData.token ? 'Token received' : loginData);
        const token = loginData.token;

        if (!token) throw new Error('Login failed');

        // 3. Create Patient
        console.log('Creating patient...');
        const patientRes = await fetch(`${BASE_URL}/patients`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ name: 'John Doe', age: 30, gender: 'Male', contact_info: '555-0123' })
        });
        const patientData = await patientRes.json();
        console.log('Create Patient Response:', patientData);
        const patientId = patientData.id;

        // 4. Create Case
        console.log('Creating case...');
        const caseRes = await fetch(`${BASE_URL}/cases`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ patient_id: patientId, title: 'Severe Headache', description: 'Patient complains of throbbing pain.' })
        });
        const caseData = await caseRes.json();
        console.log('Create Case Response:', caseData);
        const caseId = caseData.id;

        // 5. Chat (Diagnosis)
        console.log('Sending message to AI...');
        const chatRes = await fetch(`${BASE_URL}/cases/${caseId}/message`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ content: 'Patient has a severe headache and sensitivity to light.' })
        });
        const chatData = await chatRes.json();
        console.log('Chat Response:', chatData);

        console.log('--- Test Completed Successfully ---');

    } catch (error) {
        console.error('Test Failed:', error);
    }
}

test();
