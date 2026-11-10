import { ChatGroq } from "@langchain/groq"
import { ChatGoogleGenerativeAI } from "@langchain/google-generative-ai"

const groq = new ChatGroq({
    model: "openai/gpt-oss-120b",
})

const gemini = new ChatGoogleGenerativeAI({
    model: "gemini-2.5-flash",
})

export const llmModels = (agent)=>{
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
