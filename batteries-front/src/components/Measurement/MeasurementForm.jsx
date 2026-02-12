import { useState } from "react";
import PropTypes from "prop-types";
import "../../App.css";

const MeasurementForm = ({ add, errors, successMessage }) => {
    const [charge, setCharge] = useState("");
    const [temperature, setTemperature] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await add(Number(charge), Number(temperature));
        if (success) {
            setCharge("");
        }
    };

    return (
        <form
            className="flex-column"
            onSubmit={handleSubmit}
            style={{ marginBottom: "20px" }}
        >
            <input
                type="number"
                placeholder="Charge (%)"
                value={charge}
                onChange={(e) => setCharge(e.target.value)}
                required
            />
            <input
                type="number"
                placeholder="Température (°C)"
                value={temperature}
                onChange={(e) => setTemperature(e.target.value)}
                required
            />
            <button className="button" type="submit">
                Ajouter mesure
            </button>

            {errors.charge && <p className="error">{errors.charge}</p>}
            {errors.temperature && (
                <p className="error">{errors.temperature}</p>
            )}
            {errors.api && <p className="error">{errors.api}</p>}
            {successMessage && <p className="success">{successMessage}</p>}
        </form>
    );
};

MeasurementForm.propTypes = {
    add: PropTypes.func.isRequired,
    errors: PropTypes.shape({
        charge: PropTypes.string,
        temperature: PropTypes.string,
        api: PropTypes.string,
    }).isRequired,
    successMessage: PropTypes.string,
};

export default MeasurementForm;
