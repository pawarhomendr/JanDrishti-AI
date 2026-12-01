import pytest
from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["status"] == "online"

def test_get_kpis():
    response = client.get("/api/kpis")
    assert response.status_code == 200
    data = response.json()
    assert "total_analyzed" in data
    assert "recurring_pct" in data

def test_get_grievances():
    response = client.get("/api/grievances?limit=10")
    assert response.status_code == 200
    data = response.json()
    assert "items" in data
    assert "total" in data

def test_get_clusters():
    response = client.get("/api/clusters")
    assert response.status_code == 200
    data = response.json()
    assert len(data) > 0
    assert "probable_root_cause" in data[0]

def test_get_interventions():
    response = client.get("/api/interventions")
    assert response.status_code == 200
    data = response.json()
    assert len(data) > 0
    assert "suggested_intervention" in data[0]

def test_assistant_query():
    response = client.post("/api/assistant", json={"query": "water"})
    assert response.status_code == 200
    data = response.json()
    assert "answer" in data
