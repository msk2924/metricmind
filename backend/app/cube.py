import time
from typing import Any
import httpx
from jose import jwt
from .config import settings

class CubeClient:
    def __init__(self) -> None: self.config = settings()
    def _token(self) -> str:
        if self.config.cube_api_token: return self.config.cube_api_token
        if self.config.cube_api_secret:
            return jwt.encode({"iat":int(time.time()),"exp":int(time.time())+3600}, self.config.cube_api_secret, algorithm="HS256")
        raise ValueError("Configure CUBE_API_TOKEN or CUBE_API_SECRET")
    def _headers(self) -> dict[str,str]: return {"Authorization":self._token()}
    def _url(self, suffix:str) -> str: return f"{self.config.cube_api_url.rstrip('/')}/{suffix.lstrip('/')}"
    async def metadata(self) -> dict[str,Any]:
        async with httpx.AsyncClient(timeout=30) as c:
            r=await c.get(self._url("meta"),headers=self._headers()); r.raise_for_status(); return r.json()
    async def load(self, query:dict[str,Any]) -> dict[str,Any]:
        async with httpx.AsyncClient(timeout=60) as c:
            r=await c.post(self._url("load"),headers=self._headers(),json={"query":query}); r.raise_for_status(); return r.json()
    async def sql(self, query:dict[str,Any]) -> dict[str,Any]:
        async with httpx.AsyncClient(timeout=60) as c:
            r=await c.post(self._url("sql"),headers=self._headers(),json={"query":query}); r.raise_for_status(); return r.json()
