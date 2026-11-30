import { createContext, useCallback, useContext, useMemo, useState } from "react";

export type Role = "patient" | "doctor" | "hospital" | "driver" | "system";
export type Severity = "Low" | "Moderate" | "High" | "Critical";

export type Emergency = {
  id: string;
  patientName: string;
  symptoms: string[];
  severity: Severity;
  riskScore: number;
  confidence: number;
  eta: string;
  pickup: string;
  destination: string;
  ambulance: string;
  status: "new" | "acknowledged";
  createdAt: string;
  source: "demo" | "backend";
};

export type Prescription = {
  id: string;
  patientName: string;
  medication: string;
  dosage: string;
  frequency: string;
  doctor: string;
  date: string;
};

type LifeLinkContextValue = {
  emergencies: Emergency[];
  prescriptions: Prescription[];
  demoMode: boolean;
  createEmergency: (input: { symptoms: string[]; severity: Severity; riskScore: number; confidence: number; pickup?: string; patientName?: string; imageAttached?: boolean }) => Promise<Emergency>;
  acknowledgeEmergency: (id: string) => void;
  addPrescription: (input: Omit<Prescription, "id" | "date">) => void;
  login: (email: string, password: string) => Promise<{ ok: boolean; demo: boolean }>;
};

const API_BASE = "http://127.0.0.1:8000";
const seedEmergency: Emergency = { id: "LL-482901", patientName: "Meera S.", symptoms: ["Chest pain", "Breathing difficulty"], severity: "Critical", riskScore: 94, confidence: 94, eta: "04:12", pickup: "12 Harrington Road, Chennai", destination: "Apollo Hospitals, Greams Road", ambulance: "A-204", status: "new", createdAt: "14:25", source: "demo" };

async function request(path: string, init: RequestInit = {}, token?: string) {
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && init.body) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(`${API_BASE}${path}`, { ...init, headers });
  if (!response.ok) throw new Error(`Backend request failed: ${response.status}`);
  return response.json();
}

export function LifeLinkProvider({ children }: { children: React.ReactNode }) {
  const [emergencies, setEmergencies] = useState<Emergency[]>([seedEmergency]);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [demoMode, setDemoMode] = useState(true);

  const login = useCallback(async (email: string, password: string) => {
    try {
      const body = new URLSearchParams({ username: email || "demo@lifelink.ai", password: password || "demo" });
      const response = await fetch(`${API_BASE}/api/v1/auth/login`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
      if (!response.ok) throw new Error("login failed");
      const data = await response.json();
      if (data.access_token) localStorage.setItem("lifelink_access_token", data.access_token);
      setDemoMode(false);
      return { ok: true, demo: false };
    } catch {
      setDemoMode(true);
      return { ok: true, demo: true };
    }
  }, []);

  const createEmergency = useCallback(async (input: { symptoms: string[]; severity: Severity; riskScore: number; confidence: number; pickup?: string; patientName?: string; imageAttached?: boolean }) => {
    const token = localStorage.getItem("lifelink_access_token") || undefined;
    const id = `LL-${Math.floor(100000 + Math.random() * 899999)}`;
    const emergency: Emergency = { id, patientName: input.patientName || "Arjun M.", symptoms: input.symptoms.length ? input.symptoms : ["Unspecified emergency"], severity: input.severity, riskScore: input.riskScore, confidence: input.confidence, eta: "06:42", pickup: input.pickup || "12 Harrington Road, Chennai", destination: "Apollo Hospitals, Greams Road", ambulance: "A-204", status: "new", createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), source: "demo" };
    try {
      const backendEmergency = await request("/api/v1/emergency/emergency", { method: "POST", body: JSON.stringify({ caller_phone: "+919840022119", latitude: 13.0569, longitude: 80.2425, caller_name: emergency.patientName, description: emergency.symptoms.join(", "), address: emergency.pickup, severity: emergency.severity.toLowerCase() }) }, token);
      if (backendEmergency?.id) {
        try { await request("/api/v1/ai/ai", { method: "POST", body: JSON.stringify({ prediction_type: "severity_score", predicted_value: JSON.stringify({ severity: emergency.severity, risk_score: emergency.riskScore }), confidence_score: emergency.confidence, model_version: "lifelink-demo-rules-v1", emergency_call_id: backendEmergency.id }) }, token); } catch { /* AI persistence is best effort */ }
        emergency.id = String(backendEmergency.id);
        emergency.source = "backend";
        setDemoMode(false);
      }
    } catch { setDemoMode(true); }
    setEmergencies(current => [...current, emergency]);
    return emergency;
  }, []);

  const acknowledgeEmergency = useCallback((id: string) => setEmergencies(current => current.map(item => item.id === id ? { ...item, status: "acknowledged" } : item)), []);
  const addPrescription = useCallback((input: Omit<Prescription, "id" | "date">) => setPrescriptions(current => [...current, { ...input, id: `RX-${Date.now()}`, date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) }]), []);
  const value = useMemo(() => ({ emergencies, prescriptions, demoMode, createEmergency, acknowledgeEmergency, addPrescription, login }), [emergencies, prescriptions, demoMode, createEmergency, acknowledgeEmergency, addPrescription, login]);
  return <LifeLinkContext.Provider value={value}>{children}</LifeLinkContext.Provider>;
}

const LifeLinkContext = createContext<LifeLinkContextValue | null>(null);
export function useLifeLink() { const context = useContext(LifeLinkContext); if (!context) throw new Error("useLifeLink must be used inside LifeLinkProvider"); return context; }
