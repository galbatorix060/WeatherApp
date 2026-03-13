"""Tests for WeatherApp API endpoints."""

import pytest
from fastapi.testclient import TestClient

from backend.main import app

client = TestClient(app)


# ---------------------------------------------------------------------------
# GET /forecast
# ---------------------------------------------------------------------------

class TestForecast:
    def test_forecast_returns_200(self):
        resp = client.get("/forecast", params={"location": "London"})
        assert resp.status_code == 200

    def test_forecast_json_shape(self):
        resp = client.get("/forecast", params={"location": "London"})
        data = resp.json()
        assert "location" in data
        assert "forecast" in data
        assert "confidence" in data
        assert data["location"] == "London"
        assert isinstance(data["forecast"], list)

    def test_forecast_missing_location_returns_422(self):
        resp = client.get("/forecast")
        assert resp.status_code == 422


# ---------------------------------------------------------------------------
# GET /providers
# ---------------------------------------------------------------------------

class TestProviders:
    def test_providers_returns_200(self):
        resp = client.get("/providers")
        assert resp.status_code == 200

    def test_providers_json_shape(self):
        resp = client.get("/providers")
        data = resp.json()
        assert "providers" in data
        assert isinstance(data["providers"], list)


# ---------------------------------------------------------------------------
# GET /confidence-score
# ---------------------------------------------------------------------------

class TestConfidenceScore:
    def test_confidence_score_returns_200(self):
        resp = client.get("/confidence-score", params={"location": "Tokyo"})
        assert resp.status_code == 200

    def test_confidence_score_json_shape(self):
        resp = client.get("/confidence-score", params={"location": "Tokyo"})
        data = resp.json()
        assert "location" in data
        assert "confidence_score" in data
        assert data["location"] == "Tokyo"

    def test_confidence_score_missing_location_returns_422(self):
        resp = client.get("/confidence-score")
        assert resp.status_code == 422


# ---------------------------------------------------------------------------
# GET /historical-accuracy
# ---------------------------------------------------------------------------

class TestHistoricalAccuracy:
    def test_historical_accuracy_returns_200(self):
        resp = client.get("/historical-accuracy")
        assert resp.status_code == 200

    def test_historical_accuracy_with_provider(self):
        resp = client.get("/historical-accuracy", params={"provider": "openweather"})
        assert resp.status_code == 200
        data = resp.json()
        assert data["provider"] == "openweather"

    def test_historical_accuracy_json_shape(self):
        resp = client.get("/historical-accuracy")
        data = resp.json()
        assert "provider" in data
        assert "accuracy" in data
        assert isinstance(data["accuracy"], list)

    def test_historical_accuracy_provider_defaults_to_none(self):
        resp = client.get("/historical-accuracy")
        data = resp.json()
        assert data["provider"] is None
