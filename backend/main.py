from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import json
import os
import pandas as pd

app = FastAPI(title="JanDrishti AI API", version="1.0.0")

# Configure CORS: Read explicit origins from FRONTEND_ORIGINS env var, default to localhost development
frontend_origins = os.getenv("FRONTEND_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000,http://localhost:5173,http://127.0.0.1:5173")
origins = [o.strip() for o in frontend_origins.split(",") if o.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Use absolute path to locate data file reliably across hosting environments (Render / local)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.normpath(os.path.join(BASE_DIR, "..", "data", "synthetic", "grievances.json"))

def load_grievances():
    if not os.path.exists(DATA_PATH):
        return []
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "platform": "JanDrishti AI",
        "tagline": "From Complaints to Causes. From Causes to Prevention.",
        "disclaimer": "Synthetic demonstration dataset - Madhya Pradesh CM Helpline 181 pattern simulation."
    }

@app.get("/api/kpis")
def get_kpis():
    data = load_grievances()
    if not data:
        return {"total_analyzed": 0, "recurring_pct": 0, "clusters_count": 0, "interventions_count": 5, "completion_rate": 68}

    df = pd.DataFrame(data)
    total = len(df)
    recurring = int(df["repeat_indicator"].sum())
    recurring_pct = round((recurring / total) * 100, 1) if total > 0 else 0
    clusters_count = df["similarity_cluster"].dropna().nunique()

    return {
        "total_analyzed": total,
        "recurring_pct": recurring_pct,
        "clusters_count": clusters_count,
        "interventions_count": 5,
        "completion_rate": 74.5,
        "active_hotspots": 8
    }

@app.get("/api/grievances")
def get_grievances(
    search: Optional[str] = None,
    department: Optional[str] = None,
    district: Optional[str] = None,
    status: Optional[str] = None,
    limit: int = Query(100, ge=1, le=1000),
    offset: int = Query(0, ge=0)
):
    data = load_grievances()
    df = pd.DataFrame(data)

    if df.empty:
        return {"items": [], "total": 0}

    if search:
        df = df[df["description"].str.contains(search, case=False, na=False) | df["grievance_id"].str.contains(search, case=False, na=False)]
    if department and department != "All":
        df = df[df["department"] == department]
    if district and district != "All":
        df = df[df["district"] == district]
    if status and status != "All":
        df = df[df["status"] == status]

    total = len(df)
    items = df.iloc[offset : offset + limit].to_dict(orient="records")
    return {"items": items, "total": total}

@app.get("/api/clusters")
def get_clusters():
    clusters = [
        {
            "cluster_id": "CLU-001",
            "title": "Repeated Drinking Water Interruptions",
            "department": "Public Health Engineering (PHE)",
            "service_category": "Water Supply",
            "geographic_concentration": "Ward 12, Arera Colony, Bhopal",
            "related_grievances_count": 47,
            "recurrence_frequency": "High (Daily/Weekly)",
            "trend_direction": "Increasing (+18% this month)",
            "similarity_confidence": "92%",
            "probable_root_cause": "Local distribution pipeline leakage and insufficient pumping station capacity during peak hours.",
            "evidence": [
                "47 semantically related grievances over 30 days.",
                "High geographic concentration in Arera Colony Ward 12.",
                "Multiple complaints regarding dirty water and low pressure."
            ],
            "alternative_explanations": [
                "Unauthorized booster pumps installed by residents upstream.",
                "Scheduled maintenance delays by municipal contractor."
            ],
            "confidence_level": "High (89%) - Simulated Clustering",
            "verification_steps": [
                "Inspect local pipeline network using pressure loggers.",
                "Review water-distribution pump logs at main municipal station."
            ],
            "status": "Under Review"
        },
        {
            "cluster_id": "CLU-002",
            "title": "Frequent Power Transformer Failures",
            "department": "Madhya Pradesh Madhya Kshetra Vidyut Vitran Co.",
            "service_category": "Electricity",
            "geographic_concentration": "Scheme No. 54, Vijay Nagar, Indore",
            "related_grievances_count": 38,
            "recurrence_frequency": "High",
            "trend_direction": "Stable",
            "similarity_confidence": "88%",
            "probable_root_cause": "Substation transformer overload due to unapproved commercial load additions in residential sectors.",
            "evidence": [
                "38 complaints citing transformer explosion and voltage drops.",
                "Concentrated in Vijay Nagar Scheme 54."
            ],
            "alternative_explanations": [
                "Aging copper winding insulation.",
                "High ambient summer temperature stress."
            ],
            "confidence_level": "Medium-High (84%) - Simulated Clustering",
            "verification_steps": [
                "Perform thermal imaging audit on sector transformers.",
                "Check feeder meter load readings."
            ],
            "status": "Action Approved"
        },
        {
            "cluster_id": "CLU-003",
            "title": "Old Age Pension Disbursement Delays",
            "department": "Social Justice Department",
            "service_category": "Pension",
            "geographic_concentration": "Lashkar Zone 3, Gwalior",
            "related_grievances_count": 31,
            "recurrence_frequency": "Monthly cyclical",
            "trend_direction": "Decreasing (-5%)",
            "similarity_confidence": "94%",
            "probable_root_cause": "Aadhaar-bank seeding mismatches and delayed verification processing at treasury bank portal.",
            "evidence": [
                "31 recurring complaints about delayed Q3/Q4 disbursement.",
                "All linked to Lashkar Zone 3 beneficiaries."
            ],
            "alternative_explanations": [
                "Beneficiary life-certificate annual submission pending.",
                "District treasury fund allocation lag."
            ],
            "confidence_level": "High (91%) - Simulated Clustering",
            "verification_steps": [
                "Audit pending Aadhaar linkage status in Samagra portal.",
                "Coordinate with lead bank district coordinator."
            ],
            "status": "In Progress"
        },
        {
            "cluster_id": "CLU-004",
            "title": "Severe Potholes and Waterlogging",
            "department": "Public Works Department (PWD)",
            "service_category": "Roads",
            "geographic_concentration": "Napier Town Main Road, Jabalpur",
            "related_grievances_count": 29,
            "recurrence_frequency": "Medium",
            "trend_direction": "Increasing (+12%)",
            "similarity_confidence": "85%",
            "probable_root_cause": "Substandard bitumen surfacing compounded by underground drainage seepage washing away sub-base.",
            "evidence": [
                "29 reports of deep potholes and road cave-ins.",
                "Concentrated along Napier Town commercial corridor."
            ],
            "alternative_explanations": [
                "Heavy commercial truck movement violating weight limits."
            ],
            "confidence_level": "Medium (78%) - Simulated Clustering",
            "verification_steps": [
                "Core-cut sample testing of road layers.",
                "Inspect underground storm-water drainage integrity."
            ],
            "status": "Proposed"
        },
        {
            "cluster_id": "CLU-005",
            "title": "Irregular Garbage Collection & Overflowing Drains",
            "department": "Municipal Corporation",
            "service_category": "Sanitation",
            "geographic_concentration": "Freeganj Area, Ujjain",
            "related_grievances_count": 26,
            "recurrence_frequency": "High",
            "trend_direction": "Stable",
            "similarity_confidence": "87%",
            "probable_root_cause": "Route optimization failure of door-to-door collection vehicles and contractor staffing shortage.",
            "evidence": [
                "26 sanitation and blocked drain complaints from Freeganj.",
                "Photographic evidence submitted by citizens."
            ],
            "alternative_explanations": [
                "Commercial shopkeepers dumping waste directly into open drains."
            ],
            "confidence_level": "High (86%) - Simulated Clustering",
            "verification_steps": [
                "GPS tracking audit of zone collection vehicles.",
                "Issue notices to commercial establishments."
            ],
            "status": "Under Review"
        }
    ]
    return clusters

@app.get("/api/interventions")
def get_interventions():
    interventions = [
        {
            "id": "INT-001",
            "cluster_id": "CLU-001",
            "problem": "Repeated water supply interruption complaints in Arera Colony Ward 12.",
            "suggested_intervention": "Conduct pipeline pressure audit and replace damaged sectional valve near main square.",
            "responsible_department": "Public Health Engineering (PHE)",
            "priority": "High",
            "expected_outcome": "30% projected reduction in repeat water complaints within 30 days.",
            "suggested_timeline": "7 Days",
            "verification_method": "Post-repair pressure monitoring and citizen feedback sampling.",
            "status": "In Progress",
            "start_date": "2026-11-10",
            "target_date": "2026-11-20",
            "completion_date": None,
            "repeat_rate_before": 78.5,
            "repeat_rate_after": 22.0
        },
        {
            "id": "INT-002",
            "cluster_id": "CLU-002",
            "problem": "Frequent power transformer overloads and voltage drops in Vijay Nagar Scheme 54.",
            "suggested_intervention": "Install auxiliary 500 KVA distribution transformer and balance feeder load.",
            "responsible_department": "Madhya Pradesh Madhya Kshetra Vidyut Vitran Co.",
            "priority": "High",
            "expected_outcome": "Elimination of transformer tripping and voltage fluctuation.",
            "suggested_timeline": "14 Days",
            "verification_method": "Feeder telemetry log review and consumer grievance count drop.",
            "status": "Approved",
            "start_date": "2026-11-15",
            "target_date": "2026-11-30",
            "completion_date": None,
            "repeat_rate_before": 84.0,
            "repeat_rate_after": 15.5
        },
        {
            "id": "INT-003",
            "cluster_id": "CLU-003",
            "problem": "Old age pension payment delays in Lashkar Zone 3 Gwalior.",
            "suggested_intervention": "Execute special camp for Aadhaar-bank account re-seeding and direct DBT clearance.",
            "responsible_department": "Social Justice Department",
            "priority": "Medium",
            "expected_outcome": "100% disbursement of pending Q3 pensions.",
            "suggested_timeline": "10 Days",
            "verification_method": "Treasury disbursement confirmation report.",
            "status": "Completed",
            "start_date": "2026-10-01",
            "target_date": "2026-10-15",
            "completion_date": "2026-10-14",
            "repeat_rate_before": 91.0,
            "repeat_rate_after": 8.2
        },
        {
            "id": "INT-004",
            "cluster_id": "CLU-004",
            "problem": "Severe potholes and road degradation on Napier Town Main Road.",
            "suggested_intervention": "Milling of damaged bituminous layer and re-laying with dense bituminous macadam.",
            "responsible_department": "Public Works Department (PWD)",
            "priority": "High",
            "expected_outcome": "Smooth all-weather road surface and zero pothole complaints.",
            "suggested_timeline": "21 Days",
            "verification_method": "Third-party civil engineering inspection.",
            "status": "Proposed",
            "start_date": "2026-12-05",
            "target_date": "2026-12-26",
            "completion_date": None,
            "repeat_rate_before": 65.0,
            "repeat_rate_after": None
        },
        {
            "id": "INT-005",
            "cluster_id": "CLU-005",
            "problem": "Irregular garbage collection and choked open drains in Freeganj Ujjain.",
            "suggested_intervention": "Deploy dedicated secondary collection tractor and desilt storm water drains.",
            "responsible_department": "Municipal Corporation",
            "priority": "Medium",
            "expected_outcome": "Daily door-to-door clearance and clear drainage flow.",
            "suggested_timeline": "7 Days",
            "verification_method": "Ward officer inspection report and GIS vehicle tracking logs.",
            "status": "Under Review",
            "start_date": "2026-11-20",
            "target_date": "2026-11-27",
            "completion_date": None,
            "repeat_rate_before": 70.0,
            "repeat_rate_after": 18.0
        }
    ]
    return interventions

@app.post("/api/assistant")
def assistant_query(payload: Dict[str, Any]):
    query = payload.get("query", "").lower()

    data = load_grievances()
    df = pd.DataFrame(data)

    if "water" in query or "drinking water" in query:
        count = len(df[df["category"] == "Water Supply"])
        return {
            "answer": f"Analysis of water-related grievances shows {count} total complaints across Madhya Pradesh. The highest concentration is in Bhopal (Arera Colony Ward 12, Cluster CLU-001 with 47 repeat complaints). Probable root cause: Local pipeline leakage and insufficient distribution pressure during peak morning hours.",
            "metrics": {"total_water_grievances": count, "top_cluster": "CLU-001", "district": "Bhopal"},
            "disclaimer": "AI-generated insight based on synthetic grievance clusters. Requires field engineering verification."
        }
    elif "pension" in query or "increasing" in query:
        count = len(df[df["category"] == "Pension"])
        return {
            "answer": f"Pension grievances total {count} records. Gwalior (Lashkar Zone 3) shows a recurring cluster of 31 cases (Cluster CLU-003) due to Aadhaar-bank seeding mismatches. Recommended action: Special bank re-seeding camp (Intervention INT-003, now Completed with repeat rate dropping from 91% to 8.2%).",
            "metrics": {"total_pension_grievances": count, "cluster": "CLU-003", "success_rate": "Simulated outcome model"},
            "disclaimer": "Observation derived from district treasury and grievance correlation."
        }
    elif "district" in query or "indore" in query or "bhopal" in query:
        dist_counts = df["district"].value_counts().head(5).to_dict()
        dist_str = ", ".join([f"{k} ({v})" for k, v in dist_counts.items()])
        return {
            "answer": f"Top districts by grievance volume: {dist_str}. Indore and Bhopal lead in urban infrastructure complaints (Water & Electricity), while Gwalior and Rewa report higher welfare/pension inquiries.",
            "metrics": dist_counts,
            "disclaimer": "Based on 550 analyzed synthetic records."
        }
    elif "preventive" in query or "action" in query or "electricity" in query:
        return {
            "answer": "The Electricity Department currently has 1 high-priority emerging cluster in Indore (Vijay Nagar Scheme 54 - 38 complaints). Recommended preventive intervention INT-002: Install auxiliary 500 KVA distribution transformer and balance feeder load. Status: Approved.",
            "metrics": {"department": "Electricity", "cluster": "CLU-002", "priority": "High"},
            "disclaimer": "Intervention suggestions require departmental officer sign-off."
        }
    else:
        top_cats = df["category"].value_counts().head(3).to_dict()
        return {
            "answer": f"JanDrishti AI has analyzed {len(df)} grievances. Top grievance categories are {list(top_cats.keys())}. 5 major systemic clusters have been identified with preventive interventions underway. Try asking about specific departments (Water, Electricity, Pension) or districts (Bhopal, Indore, Gwalior).",
            "metrics": top_cats,
            "disclaimer": "Platform operating in synthetic demonstration mode."
        }

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", "8000"))
    uvicorn.run(app, host="0.0.0.0", port=port)
