
import 'dotenv/config'
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";

async function int() {
    console.log('key', process.env.OPENAI_API_KEY)
    // get the file path
    const pdfPath = "./rag/nodejs.pdf";
    const loader = new PDFLoader(pdfPath);
    // load the pdf file page by page
    const docs = await loader.load();
    // Ready the client openAI embeddings model
    const embeddings = new OpenAIEmbeddings({
        model: 'text-embedding-3-large',
        openai_api_key: process.env.OPENAI_API_KEY,
    });
    // create the vector store
    const vectorStore = await QdrantVectorStore.fromDocuments(docs, embeddings, {
        url: 'http://localhost:6333',
        collectionName: 'nodejsPdf-collection',
    });
    console.log('indexing of docs completed successfully');
}

int();
