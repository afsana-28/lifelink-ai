# LifeLink AI: Every Second Counts, Every Life Matters

An AI-powered **Emergency Medical Response & Smart Ambulance Dispatch System**. LifeLink AI connects patients, ambulances, hospitals and doctors in one emergency response network, built as a working prototype for a college project.

**Live demo:** https://lifelink-ai-puce.vercel.app

> The deployed version runs in **DEMO MODE** with simulated data (including simulated "DEMO GPS" ambulance movement), so every dashboard and the full emergency workflow can be explored without a backend.

---

## Problem

In a medical emergency, delays in reporting, choosing the right ambulance, finding a hospital with free ICU beds, and alerting the doctor cost lives. LifeLink AI puts the whole chain, from the first report to the digital emergency record, into a single connected system.

## Emergency Workflow

1. Emergency reported (patient / family / bystander)
2. Symptoms + GPS location + optional photo
3. AI severity prediction (Low / Moderate / High / Critical)
4. Smart ambulance recommendation
5. Hospital and ICU bed recommendation
6. ETA prediction
7. Doctor pre-alert
8. Live ambulance tracking
9. Hospital arrival
10. Digital emergency report, medical history and e-prescription

## Key Features

- **AI emergency triage:** severity level with a risk / confidence score (a decision-support aid, not a final diagnosis)
- **Smart ambulance and hospital recommendation**, including ICU / bed availability
- **ETA prediction** for the dispatched ambulance
- **Live tracking map** built with Leaflet and OpenStreetMap
- **Guest emergency reporting:** a bystander can report without creating an account
- **Voice input** for the report form (English and Tamil)
- **Tamil + English language toggle**
- **Doctor pre-alerts** for critical and high-severity cases
- **Digital emergency report, medical history and e-prescription**

## Five Role-Based Dashboards

| Role | What they do |
|------|--------------|
| **Patient** | Report an emergency, track the ambulance, view medical history and prescriptions |
| **Doctor** | Receive and acknowledge pre-alerts, review patient details, issue e-prescriptions |
| **Hospital Admin** | Monitor incoming patients, bed / ICU / ventilator availability, ER doctors |
| **Ambulance Driver** | See the assigned emergency, navigate to the patient, update trip status |
| **System Admin** | Platform-wide counters, monitoring and management |

Emergency data flows live between dashboards. For example, a patient's report appears in the doctor's pre-alerts, the hospital's incoming list and the driver's assignment.

## Tech Stack

**Frontend (this repository):** React, TypeScript, Tailwind CSS, Vite, Framer Motion, Leaflet / OpenStreetMap, Radix UI, Lucide icons, Wouter

**Backend (developed separately):** FastAPI, PostgreSQL, SQLAlchemy, Pydantic, JWT authentication, REST APIs

**AI / Data Science:** Python, scikit-learn, pandas, NumPy

**Deployment:** Vercel (frontend)

## Run Locally

    git clone https://github.com/afsana-28/lifelink-ai.git
    cd lifelink-ai
    npm install
    npm run dev

The app opens at http://localhost:3000. If the FastAPI backend is not reachable, the app falls back to DEMO MODE automatically.

## Disclaimer

LifeLink AI is an academic prototype. AI predictions are decision-support estimates with confidence scores and are **not** a medical diagnosis. Ambulance locations in the demo are simulated.

## Author

**Afsanaa**, B.Tech Artificial Intelligence and Data Science, Indra Ganesan College of Engineering
GitHub: [@afsana-28](https://github.com/afsana-28)