import { useState, useEffect } from "react";
import { getMeasurements, addMeasurement } from "../api/measurements";
import { getAnalytics } from "../api/batteries";

const useBatteryMeasurements = (batteryId) => {
    const [measurements, setMeasurements] = useState([]);
    const [analytics, setAnalytics] = useState(null);
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");

    const loadMeasurements = async () => {
        try {
            const data = await getMeasurements(batteryId);
            setMeasurements(data.data.reverse());
        } catch (err) {
            setErrors((prev) => ({ ...prev, api: err.message }));
        }

        try {
            const analyticsData = await getAnalytics(batteryId);
            setAnalytics(analyticsData);
        } catch (err) {
            setErrors((prev) => ({ ...prev, api: err.message }));
        }
    };

    const validate = (charge, temp) => {
        const newErrors = {};
        if (charge < 0 || charge > 100) newErrors.charge = "Charge 0-100%";
        if (temp < -50 || temp > 100)
            newErrors.temperature = "Température -50 à 100°C";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const add = async (charge, temperature) => {
        if (!validate(charge, temperature)) return false;
        try {
            await addMeasurement(batteryId, {
                charge_level: charge,
                temperature,
            });
            setSuccessMessage("Mesure ajoutée ✅");
            await loadMeasurements();
            return true;
        } catch (err) {
            setErrors({ api: `Erreur API: ${err.message}` });
            return false;
        }
    };

    useEffect(() => {
        if (batteryId) loadMeasurements();
    }, [batteryId]);

    return {
        measurements,
        analytics,
        errors,
        successMessage,
        add,
        loadMeasurements,
        setSuccessMessage,
        setErrors,
    };
};

export default useBatteryMeasurements;
