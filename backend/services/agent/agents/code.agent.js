export const codingAgent = async (state)=>{
    console.log("codingAgent state",state)
    return {
        ...state,
        aiResponse: "Coding agent coming soon"
    }
}