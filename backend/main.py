from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="WeatherApp API", version="0.1.0")

# Allow requests from the frontend dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"status": "ok", "message": "WeatherApp API is running"}


@app.get("/forecast")
def get_forecast(location: str):
    # TODO: implement aggregation engine
    return {"location": location, "forecast": [], "confidence": None}


@app.get("/providers")
def get_providers():
    # TODO: return registered provider list
    return {"providers": []}


@app.get("/confidence-score")
def get_confidence_score(location: str):
    # TODO: compute confidence from aggregated forecasts
    return {"location": location, "confidence_score": None}


@app.get("/historical-accuracy")
def get_historical_accuracy(provider: str | None = None):
    # TODO: query provider_accuracy table
    return {"provider": provider, "accuracy": []}
