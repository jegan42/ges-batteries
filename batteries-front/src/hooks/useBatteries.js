import { useEffect, useState, useCallback } from "react";
import {
    getBatteries,
    createBattery,
    updateBattery,
    deleteBattery,
} from "../api/batteries";

const useBatteries = () => {
    const [batteries, setBatteries] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const loadBatteries = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getBatteries();
            setBatteries(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadBatteries();
    }, [loadBatteries]);

    const addBattery = async (batteryData) => {
        setError(null);
        try {
            await createBattery(batteryData);
            await loadBatteries();
        } catch (err) {
            setError(err.message);
        }
    };

    const editBattery = async (id, batteryData) => {
        setError(null);
        try {
            await updateBattery(id, batteryData);
            await loadBatteries();
        } catch (err) {
            setError(err.message);
        }
    };

    const removeBattery = async (id) => {
        setError(null);
        try {
            await deleteBattery(id);
            await loadBatteries();
        } catch (err) {
            setError(err.message);
        }
    };

    return {
        batteries,
        loading,
        error,
        addBattery,
        editBattery,
        removeBattery,
        reload: loadBatteries,
    };
};

export default useBatteries;
