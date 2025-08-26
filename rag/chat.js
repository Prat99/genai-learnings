import 'dotenv/config';
import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
})

async function chat() {
    const userQuery = 'explain nifty 50 ';

    const embeddings = new OpenAIEmbeddings({
        model: 'text-embedding-3-large',
        openai_api_key: process.env.OPENAI_API_KEY,
    });

    const queryEmbeddings = await embeddings.embedQuery(userQuery);

    const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
        url: 'http://localhost:6333',
        collectionName: 'nodejsPdf-collection',
    });

    const result = await vectorStore.asRetriever({
        k:3
    }).invoke(userQuery);

    const systemPrompt =  ` 
        You are an AI assistant, who helps in resolving the user query
     based on the context available to you from a PDF file with the content and page number.
     Only ans based on the available context from file only.
     Context : ${JSON.stringify(result)} `

     const response = await client.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
            {
                role: 'system',
                content: systemPrompt,
            },
            {
                role: 'user',
                content: userQuery,
            }
        ],
     })

     console.log(response.choices[0].message.content);
}

chat();
