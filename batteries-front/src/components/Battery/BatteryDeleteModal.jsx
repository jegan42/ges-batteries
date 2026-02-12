import Modal from "../Modal/Modal";
import PropTypes from "prop-types";
import "../../App.css";

const BatteryDeleteModal = ({ battery, isOpen, onClose, onConfirm }) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title="Confirmer la suppression"
        >
            <p>Voulez-vous vraiment supprimer {battery?.serial_number} ?</p>

            <div className="flex">
                <button className="button" onClick={onConfirm}>
                    Supprimer
                </button>
                <button className="button" onClick={onClose}>
                    Annuler
                </button>
            </div>
        </Modal>
    );
};

BatteryDeleteModal.propTypes = {
    battery: PropTypes.shape({
        serial_number: PropTypes.string.isRequired,
    }),
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onConfirm: PropTypes.func.isRequired,
};

export default BatteryDeleteModal;
