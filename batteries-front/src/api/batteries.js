import { API_URL, HEADERS as headers } from "./config";

export const getBatteries = async () => {
    const res = await fetch(`${API_URL}/batteries`, { headers });
    if (!res.ok) throw new Error("Erreur chargement batteries");
    return res.json();
};

export const createBattery = async (data) => {
    const res = await fetch(`${API_URL}/batteries`, {
        method: "POST",
        headers,
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Erreur création batterie");
    return res.json();
};

export const deleteBattery = async (id) => {
    const res = await fetch(`${API_URL}/batteries/${id}`, {
        method: "DELETE",
        headers,
    });
    if (!res.ok) throw new Error("Erreur suppression batterie");
};

export const updateBattery = async (id, data) => {
    const res = await fetch(`${API_URL}/batteries/${id}`, {
        method: "PUT",
        headers,
        body: JSON.stringify(data),
    });

    if (!res.ok) throw new Error("Erreur mise à jour batterie");
    return res.json();
};

export const getAnalytics = async (batteryId) => {
    const res = await fetch(`${API_URL}/batteries/${batteryId}/analytics`, {
        headers,
    });

    if (!res.ok) throw new Error("Erreur récupération analytics");
    return res.json();
};
