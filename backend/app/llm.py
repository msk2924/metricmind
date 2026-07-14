from collections.abc import AsyncIterator
import json, httpx
from .config import settings

class LlmGateway:
    def __init__(self) -> None: self.s=settings()
    def _target(self, provider:str, model:str) -> tuple[str,dict[str,str],str]:
        targets={"openai":("https://api.openai.com/v1/chat/completions",self.s.openai_api_key),"groq":("https://api.groq.com/openai/v1/chat/completions",self.s.groq_api_key),"openrouter":("https://openrouter.ai/api/v1/chat/completions",self.s.openrouter_api_key),"ollama":(f"{self.s.ollama_base_url.rstrip('/')}/v1/chat/completions","")}
        if provider not in targets: raise ValueError(f"{provider} requires its native adapter; select OpenAI-compatible provider or configure an adapter.")
        url,key=targets[provider]; headers={"Content-Type":"application/json"}
        if key: headers["Authorization"]=f"Bearer {key}"
        return url,headers,model
    async def stream(self,provider:str,model:str,message:str,history:list[dict[str,str]],context:str) -> AsyncIterator[str]:
        url,headers,model=self._target(provider,model)
        system="You are MetricMind, a precise business intelligence analyst. Use the semantic context below. Explain assumptions and never invent data.\n\n"+context
        payload={"model":model,"stream":True,"messages":[{"role":"system","content":system},*history,{"role":"user","content":message}]}
        async with httpx.AsyncClient(timeout=90) as client:
            async with client.stream("POST",url,headers=headers,json=payload) as r:
                r.raise_for_status()
                async for line in r.aiter_lines():
                    if line.startswith("data: "):
                        raw=line[6:]
                        if raw=="[DONE]": return
                        delta=json.loads(raw).get("choices",[{}])[0].get("delta",{}).get("content")
                        if delta: yield delta
