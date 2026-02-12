import PropTypes from "prop-types";
import "../../App.css";

const BatteryItem = ({ battery, onDetail, onEdit, onDelete }) => {
    return (
        <li className="flex">
            {battery.serial_number} – {battery.capacity} mAh –{" "}
            {battery.location}
            <button className="button" onClick={() => onDetail(battery)}>
                Détails
            </button>
            <button className="button" onClick={() => onEdit(battery)}>
                Éditer
            </button>
            <button className="button" onClick={() => onDelete(battery)}>
                Supprimer
            </button>
        </li>
    );
};

BatteryItem.propTypes = {
    battery: PropTypes.shape({
        serial_number: PropTypes.string.isRequired,
        capacity: PropTypes.number.isRequired,
        location: PropTypes.string.isRequired,
    }).isRequired,
    onDetail: PropTypes.func.isRequired,
    onEdit: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
};

export default BatteryItem;
