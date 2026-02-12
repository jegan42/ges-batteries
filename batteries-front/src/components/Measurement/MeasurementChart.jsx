import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import PropTypes from "prop-types";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const getChargeColor = (chargeLevel) => {
    if (chargeLevel > 80) return "green";
    if (chargeLevel > 50) return "orange";
    return "red";
};

const getTemperatureColor = (temperatureLevel) => {
    if (temperatureLevel > 50) return "red";
    if (temperatureLevel >= 0) return "orange";
    return "blue";
};

const MeasurementChart = ({ measurements, serial }) => {
    const chartData = {
        labels: measurements.map((m) =>
            new Date(m.measured_at).toLocaleTimeString()
        ),
        datasets: [
            {
                label: "Charge (%)",
                data: measurements.map((m) => m.charge_level),
                borderColor: "rgb(75,192,192)",
                backgroundColor: "rgba(75,192,192,0.2)",
                pointBackgroundColor: measurements.map((m) =>
                    getChargeColor(m.charge_level)
                ),
                yAxisID: "y1",
            },
            {
                label: "Température (°C)",
                data: measurements.map((m) => m.temperature),
                borderColor: "rgb(255,99,132)",
                backgroundColor: "rgba(255,99,132,0.2)",
                pointBackgroundColor: measurements.map((m) =>
                    getTemperatureColor(m.temperature)
                ),
                yAxisID: "y2",
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        interaction: { mode: "index", intersect: false },
        stacked: false,
        plugins: {
            legend: { position: "top" },
            title: { display: true, text: `Batterie ${serial}` },
        },
        scales: {
            y1: { type: "linear", position: "left", min: 0, max: 100 },
            y2: {
                type: "linear",
                position: "right",
                min: -50,
                max: 100,
                grid: { drawOnChartArea: false },
            },
        },
    };
    return <Line data={chartData} options={chartOptions} />;
};

MeasurementChart.propTypes = {
    measurements: PropTypes.arrayOf(
        PropTypes.shape({
            measured_at: PropTypes.string.isRequired,
            charge_level: PropTypes.number.isRequired,
            temperature: PropTypes.number.isRequired,
        })
    ).isRequired,
    serial: PropTypes.string.isRequired,
};

export default MeasurementChart;
