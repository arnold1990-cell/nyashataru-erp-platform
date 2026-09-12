from fastapi import FastAPI

app = FastAPI(title="QualiSure AI Service")


@app.get("/health")
def health() -> dict[str, str]:
    return {"application": "QualiSure AI Service", "status": "UP"}
