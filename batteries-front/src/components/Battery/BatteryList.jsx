import BatteryItem from "./BatteryItem";
import PropTypes from "prop-types";
import "../../App.css";

const BatteryList = ({ batteries, onDetail, onEdit, onDelete }) => {
    return (
        <ul className="flex-column">
            {batteries.map((b) => (
                <BatteryItem
                    key={b.id}
                    battery={b}
                    onDetail={onDetail}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    );
};

BatteryList.propTypes = {
    batteries: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
                .isRequired,
        })
    ).isRequired,
    onDetail: PropTypes.func.isRequired,
    onEdit: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
};

export default BatteryList;
