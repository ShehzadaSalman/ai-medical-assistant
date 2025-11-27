const API_URL = 'http://localhost:5000/api';

async function runTest() {
    try {
        const email = `test_doc_${Date.now()}@example.com`;
        const password = 'password123';

        // 1. Register
        console.log('Registering doctor...');
        let res = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Test Doctor', email, password })
        });
        if (!res.ok) throw new Error(await res.text());
        console.log('Doctor registered.');

        // 2. Login
        console.log('Logging in...');
        res = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        if (!res.ok) throw new Error(await res.text());
        const loginData = await res.json();
        const token = loginData.token;
        console.log('Logged in. Token received.');

        // 3. Create Patient
        console.log('Creating patient...');
        res = await fetch(`${API_URL}/patients`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify({
                name: 'Test Patient',
                age: 30,
                gender: 'Male',
                contact_info: '1234567890'
            })
        });
        if (!res.ok) throw new Error(await res.text());
        const patientData = await res.json();
        const patientId = patientData.id;
        console.log(`Patient created with ID: ${patientId}`);

        // 4. Create Case
        console.log('Creating case...');
        res = await fetch(`${API_URL}/cases`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify({
                patient_id: patientId,
                title: 'Test Case',
                description: 'Test Description'
            })
        });
        if (!res.ok) throw new Error(await res.text());
        const caseData = await res.json();
        console.log('Case created:', caseData);

        // 5. Verify Case Creation
        console.log('Verifying case creation...');
        res = await fetch(`${API_URL}/patients/${patientId}/cases`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error(await res.text());
        const casesData = await res.json();
        console.log('Cases for patient:', casesData);

        if (casesData.length > 0 && casesData[0].title === 'Test Case') {
            console.log('SUCCESS: Case creation verified.');
        } else {
            console.error('FAILURE: Case not found in list.');
        }

    } catch (error) {
        console.error('Error:', error);
    }
}

runTest();
