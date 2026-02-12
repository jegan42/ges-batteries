import PropTypes from "prop-types";
import "../../App.css";
import useBatteryMeasurements from "../../hooks/useBatteryMeasurements";
import { MeasurementForm, MeasurementChart, MeasurementHistory } from "./index";

const BatteryMeasurements = ({ battery }) => {
    const { measurements, analytics, errors, successMessage, add } =
        useBatteryMeasurements(battery.id);

    return (
        <div>
            {analytics?.indicators && (
                <div>
                    <h4>Indicateurs</h4>
                    <p>
                        Charge — Moy: {analytics.indicators.charge.avg}% | Min:{" "}
                        {analytics.indicators.charge.min}% | Max:{" "}
                        {analytics.indicators.charge.max}%
                    </p>
                    <p>
                        Température — Moy:{" "}
                        {analytics.indicators.temperature.avg}°C | Min:{" "}
                        {analytics.indicators.temperature.min}°C | Max:{" "}
                        {analytics.indicators.temperature.max}°C
                    </p>
                </div>
            )}

            {analytics && analytics.state_of_health !== null && (
                <div>
                    <h4>État de santé (SOH)</h4>
                    <p>{analytics.state_of_health}%</p>
                </div>
            )}
            <h3>Ajouter une mesure</h3>
            <MeasurementForm
                add={add}
                errors={errors}
                successMessage={successMessage}
            />

            {errors.charge && <p className="error">{errors.charge}</p>}
            {errors.temperature && (
                <p className="error">{errors.temperature}</p>
            )}
            {errors.api && <p className="error">{errors.api}</p>}
            {successMessage && <p className="success">{successMessage}</p>}

            {measurements.length > 0 && (
                <>
                    <MeasurementChart
                        measurements={measurements}
                        serial={battery.serial_number}
                    />

                    <MeasurementHistory measurements={measurements} />
                </>
            )}
        </div>
    );
};

BatteryMeasurements.propTypes = {
    battery: PropTypes.shape({
        id: PropTypes.number.isRequired,
        serial_number: PropTypes.string.isRequired,
    }).isRequired,
};

export default BatteryMeasurements;
