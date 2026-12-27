import { getModel } from "../config/llm.models.js"
import {agent} from "../controllers/agent.controller.js"

export const router = async (state)=>{

    if(state.agent && state.agent !== "auto"){
        return {
            ...state,
            agent:state.agent
        }
    }





    const llm = await getModel ("router")
    const prompt = `You are a router agent.
    The available agents are: 
    - chat
    - search
    - coding
    - pdf
    - ppt
    - vision 
    
    Rules:

chat:
General conversation,
explanations,
learning,
questions.

search:
Current events,
latest information,
news,
recent developments,
internet lookup.

coding:
Generate code,
debug code,
build projects,
architecture,
API design.

pdf:
Questions about generate PDFs
or document context.

ppt:
Questions about generate ppts
or ppt context.

vision:
  Generate image,
  create image

Return ONLY one word:

chat
search
coding
pdf
ppt
vision

User Query: ${state.prompt}`

    const response = await llm.invoke(prompt)
    console.log("Router response:", response.content)
    const chosen = response.content.trim().toLowerCase()
    // return {
    //     ...state,
    //     agent: validAgents.includes(chosen) ? chosen : "chat"
    // }

    return {
        ...state,
        agent:response.content.trim().toLowerCase()
    }
}