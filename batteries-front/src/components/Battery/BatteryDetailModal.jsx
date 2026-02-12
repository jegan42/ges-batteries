import Modal from "../Modal/Modal";
import BatteryMeasurements from "../Measurement/BatteryMeasurements";
import PropTypes from "prop-types";

const BatteryDetailModal = ({ battery, isOpen, onClose }) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Détails de ${battery?.serial_number}`}
        >
            {battery && <BatteryMeasurements battery={battery} />}
        </Modal>
    );
};

BatteryDetailModal.propTypes = {
    battery: PropTypes.shape({
        serial_number: PropTypes.string.isRequired,
    }),
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
};

export default BatteryDetailModal;
