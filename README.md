# JanDrishti AI
### AI-Powered Public Grievance Intelligence & Preventive Governance Platform

**Tagline:** *"From Complaints to Causes. From Causes to Prevention."*

---

## 🏛️ Project Overview

**JanDrishti AI** is a production-grade hackathon-ready public-sector governance intelligence platform built for the **Public Service Management Department & CM Helpline 181, Madhya Pradesh**. 

While traditional grievance redressal systems focus solely on receiving, routing, and closing individual complaints, **JanDrishti AI** transforms raw CM Helpline data into systemic intelligence. It automatically detects recurring public grievance patterns across departments and districts, discovers probable service-delivery root causes using NLP clustering, and recommends actionable preventive interventions for District Collectors and senior government officers.

---

## 🚀 Key Features & Application Modules

1. **Executive Intelligence Dashboard:** Real-time analytics tracking total grievances analyzed, recurring grievance percentage (31.8%), active root-cause clusters, geographic hotspots, and intervention success rates.
2. **CM Helpline Grievance Explorer:** Searchable, filterable table of 550 synthetic grievances supporting Hindi, English, and Hindi-English queries with PII protection.
3. **Root-Cause Intelligence Engine:** Aggregates recurring complaints (e.g., 47 water-supply reports in Arera Colony Ward 12) into explainable probable root-cause hypotheses with supporting evidence and officer caveats.
4. **Madhya Pradesh Geographic Intelligence:** District and ward-level heatmap and hotspot analysis across major MP districts (Bhopal, Indore, Gwalior, Jabalpur, Ujjain).
5. **Preventive Action Center:** Maps root-cause clusters to recommended preventive interventions allowing officers to manually review, approve, modify, or reject actions.
6. **Intervention Tracker & Outcome Measurement:** Tracks implementation progress and measures repeat complaint percentage drops before and after interventions.
7. **AI Governance Assistant:** Natural-language conversational intelligence engine allowing officers to query grievance trends and generate district executive summaries.
8. **Reports & Insights Center:** CSV and PDF-ready official government intelligence reporting.

---

## 🛠️ Technology Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Recharts, Lucide React
- **Backend:** Python, FastAPI, Pydantic, Scikit-learn (TF-IDF & Cosine Similarity)
- **Data Layer:** Synthetic demonstration dataset (550 records with multi-lingual support and pre-seeded recurrence patterns)

---

## 🏃 Local Installation & Running Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+

### 1. Start the Backend API
```powershell
cd backend
python generate_data.py
python -m uvicorn main:app --reload --port 8000
```
*API docs available at:* `http://127.0.0.1:8000/docs`

### 2. Start the Frontend Dashboard
```powershell
cd frontend
npm install
npm run dev
```
*Frontend available at:* `http://localhost:3000`

---

## 🌐 Deployment Instructions

### Render (Backend FastAPI)
1. Push your repository to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) connected to your repository.
3. Render will automatically detect `render.yaml`.
4. Set environment variable `FRONTEND_ORIGINS` to your Vercel frontend URL.

### Vercel (Frontend React + Vite)
1. Import your repository into [Vercel](https://vercel.com).
2. Set Build Command: `npm run build`
3. Set Output Directory: `dist`
4. Set Environment Variable: `VITE_API_BASE_URL = https://your-render-backend-url.onrender.com/api`

---

## 🧪 Running Automated Tests
```powershell
python -m pytest backend/tests/test_api.py -v
```

---

## 🛡️ Security & Governance Disclaimers
- **Synthetic Data Disclaimer:** The platform operates on realistic synthetic demonstration data mimicking CM Helpline 181 patterns. **There is no live connection or integration with actual Madhya Pradesh government databases.**
- **Human-in-the-Loop:** AI-generated root-cause hypotheses and preventive recommendations require manual departmental officer verification and approval before official government action. No automated punitive measures are executed.
- **Known Limitations:** Geographical maps use simulated coordinate nodes rather than live GIS vector layers.
