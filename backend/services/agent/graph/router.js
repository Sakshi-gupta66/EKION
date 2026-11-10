import { getModel } from "../config/llm.models.js"

export const router = async (state)=>{
    const llm = await getModel ("router")
    const prompt = `You are a router agent.
    The available agents are: 
    chatAgent,
    codeAgent, 
    searchAgent, 
    pdfAgent, 
    pptAgent, 
    visionAgent
    
    Rules:
    chat:
    General conversation
    explanation of concepts
    questions
    learning

    code:
    code generation
    debug code
    build project
    architecture design
    API design

    search:
    search for information
    news,
    recent developments,
    research papers,
    internet lookup

    pdf:
    question about generate pdf
    or document context

    ppt:
    question about generate ppts
    or presentation context

    vision:
    image generation
    image analysis

    Return ONLY one word:
    chat, code, search, pdf, ppt, vision

    
    The user query is: ${state.query}. Please respond with the name of the agent that is best suited to handle this query.`
    const response = await llm.invoke(prompt)
    console.log("Router response:", response.content)
    return {
        ...state,
        agent:response.content.trim().toLowerCase()
    }
}