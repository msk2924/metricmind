import csv, io, json
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import StreamingResponse
from slowapi import Limiter
from slowapi.util import get_remote_address
from .config import settings
from .cube import CubeClient
from .llm import LlmGateway
from .schemas import ChatRequest, CubeQuery, SqlRequest

limiter=Limiter(key_func=get_remote_address)
@asynccontextmanager
async def lifespan(_:FastAPI): yield
app=FastAPI(title="MetricMind API",version="1.0.0",lifespan=lifespan)
app.state.limiter=limiter
app.add_middleware(CORSMiddleware,allow_origins=settings().origins,allow_credentials=True,allow_methods=["GET","POST"],allow_headers=["Authorization","Content-Type"])
app.add_middleware(TrustedHostMiddleware,allowed_hosts=["*"])
@app.middleware("http")
async def security_headers(request:Request, call_next):
    response=await call_next(request); response.headers["X-Content-Type-Options"]="nosniff"; response.headers["X-Frame-Options"]="DENY"; response.headers["Referrer-Policy"]="strict-origin-when-cross-origin"; return response
def cube_error(error:Exception): raise HTTPException(status_code=502,detail=str(error))
@app.get("/health")
async def health(): return {"status":"healthy","service":"metricmind-api"}
@app.get("/api/v1/cube/metadata")
@limiter.limit("60/minute")
async def metadata(request:Request):
    try: return await CubeClient().metadata()
    except Exception as e: cube_error(e)
@app.post("/api/v1/cube/query")
@limiter.limit("30/minute")
async def query(request:Request, body:CubeQuery):
    try: return await CubeClient().load(body.model_dump(by_alias=True,exclude_none=True))
    except Exception as e: cube_error(e)
@app.post("/api/v1/cube/sql")
@limiter.limit("30/minute")
async def sql(request:Request, body:SqlRequest):
    try: return await CubeClient().sql({"sql":body.sql})
    except Exception as e: cube_error(e)
@app.post("/api/v1/ai/chat")
@limiter.limit("20/minute")
async def chat(request:Request, body:ChatRequest):
    try: meta=await CubeClient().metadata(); context=json.dumps(meta)[:30000]
    except Exception: context="Semantic metadata is unavailable; ask the user to connect Cube Cloud."
    async def events():
        try:
            async for token in LlmGateway().stream(body.provider,body.model,body.message,body.history,context): yield f"data: {json.dumps({'token':token})}\n\n"
            yield "data: [DONE]\n\n"
        except Exception as e: yield f"data: {json.dumps({'error':str(e)})}\n\n"
    return StreamingResponse(events(),media_type="text/event-stream",headers={"Cache-Control":"no-cache","X-Accel-Buffering":"no"})
@app.post("/api/v1/export/csv")
async def export_csv(rows:list[dict[str,object]]):
    if not rows: raise HTTPException(400,"No data supplied")
    out=io.StringIO(); writer=csv.DictWriter(out,fieldnames=list(rows[0])); writer.writeheader(); writer.writerows(rows)
    return StreamingResponse(iter([out.getvalue()]),media_type="text/csv",headers={"Content-Disposition":"attachment; filename=metricmind-export.csv"})
