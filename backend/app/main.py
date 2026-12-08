"""PerfPilot API bootstrap; parsing and persistence arrive in Phase 2."""
from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: Literal["ok"] = "ok"
    service: Literal["perfpilot-api"] = "perfpilot-api"


app = FastAPI(title="PerfPilot API", version="0.1.0")


@app.get("/health", response_model=HealthResponse, tags=["system"])
def health() -> HealthResponse:
    """Report HTTP liveness only; this endpoint does not query Postgres."""
    return HealthResponse()
