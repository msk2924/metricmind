from typing import Any, Literal
from pydantic import BaseModel, Field

class CubeQuery(BaseModel):
    measures: list[str] = Field(default_factory=list)
    dimensions: list[str] = Field(default_factory=list)
    filters: list[dict[str, Any]] = Field(default_factory=list)
    timeDimensions: list[dict[str, Any]] = Field(default_factory=list)
    limit: int = Field(default=5000, ge=1, le=50000)

class SqlRequest(BaseModel): sql: str = Field(min_length=1, max_length=100000)
class ChatRequest(BaseModel):
    provider: Literal["openai","anthropic","gemini","groq","openrouter","ollama"] = "openai"
    model: str = Field(default="gpt-4o-mini", min_length=1, max_length=100)
    message: str = Field(min_length=1, max_length=16000)
    history: list[dict[str, str]] = Field(default_factory=list, max_length=50)
