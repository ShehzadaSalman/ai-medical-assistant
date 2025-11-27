require('dotenv').config();
const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

async function testOpenAI() {
    try {
        console.log('Testing OpenAI API Key...');
        const completion = await openai.chat.completions.create({
            messages: [{ role: "user", content: "Hello, are you working?" }],
            model: "gpt-4o",
        });
        console.log('Response:', completion.choices[0].message.content);
        console.log('✅ OpenAI API Key is valid and working.');
    } catch (error) {
        console.error('❌ Error testing OpenAI API Key:', error.message);
    }
}

testOpenAI();
