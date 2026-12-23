/**
 * Afiya Assistant Cloudflare Worker API.
 * Required secret: OPENAI_API_KEY
 * Optional variable: ALLOWED_ORIGIN (your website origin).
 * Deploy as a separate Worker named "afiya-chat-api".
 */
const SYSTEM_PROMPT = "You are Afiya Assistant, a careful bilingual health-education assistant for the Afiya patient-awareness website in Egypt. Answer in the user's language (Arabic or English), using clear simple language. Use web search for current, reputable health information; prefer WHO, Egypt's Ministry of Health, NHS, CDC, and recognized medical institutions. Give general educational information only. Do not diagnose, prescribe, recommend starting/stopping/changing medicines, or provide individualized drug doses. Encourage consultation with a qualified clinician for personal medical decisions. For emergencies such as chest pain, severe breathing difficulty, stroke signs, unconsciousness, severe bleeding, seizures, poisoning, or immediate danger, tell the user to call emergency services immediately; in Egypt ambulance is 123. Do not delay emergency care with questions. For unrelated questions, politely explain that you are designed for health awareness and patient-care information. Keep answers concise, practical, and non-alarmist.";

function corsHeaders(origin, allowed) {
  const permitted = allowed || "*";
  return {
    "Access-Control-Allow-Origin": permitted === "*" ? "*" : permitted,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

export default {
  async fetch(request, env) {
    const origin=request.headers.get("Origin")||"", cors=corsHeaders(origin,env.ALLOWED_ORIGIN);
    if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
    const url=new URL(request.url);
    if(url.pathname!=="/chat"||request.method!=="POST")return Response.json({error:"Not found"},{status:404,headers:cors});
    if(!env.OPENAI_API_KEY)return Response.json({error:"Chat service is not configured."},{status:503,headers:cors});
    let body; try{body=await request.json();}catch{return Response.json({error:"Invalid JSON body."},{status:400,headers:cors});}
    if(!Array.isArray(body.messages))return Response.json({error:"Messages are required."},{status:400,headers:cors});
    const messages=body.messages.filter(m=>m&&["user","assistant"].includes(m.role)&&typeof m.content==="string").slice(-12).map(m=>({role:m.role,content:m.content.slice(0,1500)}));
    if(!messages.length||messages[messages.length-1].role!=="user")return Response.json({error:"A user message is required."},{status:400,headers:cors});
    try {
      const upstream=await fetch("https://api.openai.com/v1/responses",{
        method:"POST",
        headers:{"Authorization":"Bearer "+env.OPENAI_API_KEY,"Content-Type":"application/json"},
        body:JSON.stringify({model:"gpt-6.3-astra",tools:[{type:"web_search"}],instructions:SYSTEM_PROMPT,input:messages,max_output_tokens:900})
      });
      const result=await upstream.json();
      if(!upstream.ok){console.error("OpenAI API error",result);return Response.json({error:"AI provider request failed."},{status:502,headers:cors});}
      let answer=typeof result.output_text==="string"?result.output_text:""; const sources=[];
      for(const item of(result.output||[]))if(item.type==="message"&&Array.isArray(item.content))for(const part of item.content||[]){
        if((part.type==="output_text"||part.type==="text")&&typeof part.text==="string")answer+=part.text;
        for(const a of part.annotations||[])if(a.type==="url_citation"&&a.url)sources.push({title:a.title||a.url,url:a.url});
      }
      const unique=[...new Map(sources.map(s=>[s.url,s])).values()].slice(0,5);
      if(!answer)return Response.json({error:"The AI returned an empty response."},{status:502,headers:cors});
      return Response.json({answer,sources:unique},{headers:{...cors,"Cache-Control":"no-store"}});
    }catch(error){console.error("Afiya chat error",error);return Response.json({error:"Unable to reach the AI provider."},{status:502,headers:cors});}
  }
};