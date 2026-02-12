import { API_URL, HEADERS as headers } from "./config";

export const addMeasurement = async (batteryId, data) => {
    const res = await fetch(`${API_URL}/batteries/${batteryId}/measurements`, {
        method: "POST",
        headers,
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Erreur ajout mesure");
    return res.json();
};

export const getMeasurements = async (batteryId) => {
    const res = await fetch(`${API_URL}/batteries/${batteryId}/measurements`, {
        headers,
    });
    if (!res.ok) throw new Error("Erreur récupération mesures");
    return res.json();
};
