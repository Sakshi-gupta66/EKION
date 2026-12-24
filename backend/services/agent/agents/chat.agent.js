import { getModel } from "../config/llm.models.js"

export const chatAgent = async (state)=>{
    const llm = await getModel("chat")
    const systemPrompt = "You are a chat agent. You are helpful, creative, clever, and very friendly. You will answer the user's questions in a conversational manner. You will also provide explanations of concepts and help the user learn new things. You will also provide code examples if the user asks for them. You will also provide links to relevant resources if the user asks for them."
    const response = await llm.invoke([
        {
            "role": "system",
            "content": systemPrompt
        },
        {
            "role": "user",
            "content": state.prompt
        }
    ])
    return {
        ...state,
        aiResponse: response.content 
    }
}