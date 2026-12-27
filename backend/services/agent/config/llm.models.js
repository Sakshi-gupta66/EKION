import dotenv from "dotenv"
dotenv.config()
import { ChatGroq } from "@langchain/groq"
// import { ChatGoogleGenerativeAI } from "@langchain/google-generative-ai"
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"

const groq = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY
})

const gemini = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
})

export const getModel = async (agent)=>{
    switch(agent){
        case "chat":
            return groq;
        case "search":
            return groq;
        case "code":
            return gemini;
        default:
            return groq;

    }
}
