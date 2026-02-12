import PropTypes from "prop-types";

const MeasurementHistory = ({ measurements }) => {
    return (
        <div>
            <h4>Historique</h4>
            <table border="1" cellPadding="5">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Charge (%)</th>
                        <th>Température (°C)</th>
                    </tr>
                </thead>
                <tbody>
                    {measurements.map((m) => (
                        <tr key={m.id}>
                            <td>{new Date(m.measured_at).toLocaleString()}</td>
                            <td>{m.charge_level}</td>
                            <td>{m.temperature}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

MeasurementHistory.PropTypes = {
    measurements: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
                .isRequired,
            measured_at: PropTypes.string.isRequired,
            charge_level: PropTypes.number.isRequired,
            temperature: PropTypes.number.isRequired,
        })
    ).isRequired,
};

export default MeasurementHistory;
