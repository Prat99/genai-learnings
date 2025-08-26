import 'dotenv/config';
import OpenAI from 'openai';


const client = new OpenAI();

async function main() {
    // these api calls are stateless
const response = await client.chat.completions.create({
    model: 'gpt-4.1-mini',
    // chatml format
    // role : system, user, assistant, developer
    // system : instructions for the assistant
    // user : user input
    // assistant : assistant response
   // chached tokens for previous conversations, it cost less tokens 
    messages: [
        // {
        //     role: 'system',
        //     content: `You are a helpful assistant. You are given a question and you need to answer it.
        //     You basically gives answer related to India only. You will not answer for questions related to any other country`,
        // },
        // {
        //     role: 'user',
        //     content: 'What is the capital of Uttar Pradesh?',
        // },
        {
            role: 'user',
            content: `My name is Prateek, I'm a software developer`,
        },
        {
            role: 'assistant',
            content: 'Hello Prateek',
        },
        {
            role: 'user',
            content: 'Can you write a poem on me',
        }
    ],
});

console.log(response.choices[0].message.content);
}

main();
