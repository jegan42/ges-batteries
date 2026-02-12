import PropTypes from "prop-types";
import "../../App.css";

const BatteryForm = ({ form, onChange, onSubmit, buttonLabel }) => {
    return (
        <form onSubmit={onSubmit} className="flex-column">
            <input
                name="serial_number"
                placeholder="Serial number"
                value={form.serial_number}
                onChange={onChange}
            />
            <input
                name="capacity"
                type="number"
                placeholder="Capacity"
                value={form.capacity}
                onChange={onChange}
            />
            <input
                name="location"
                placeholder="Location"
                value={form.location}
                onChange={onChange}
            />
            <button type="submit" className="button">
                {buttonLabel}
            </button>
        </form>
    );
};

BatteryForm.propTypes = {
    form: PropTypes.object.isRequired,
    onChange: PropTypes.func.isRequired,
    onSubmit: PropTypes.func.isRequired,
    buttonLabel: PropTypes.string.isRequired,
};

export default BatteryForm;
