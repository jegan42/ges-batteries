import Modal from "../Modal/Modal";
import PropTypes from "prop-types";
import "../../App.css";

const BatteryEditModal = ({ isOpen, onClose, onUpdate, form, setForm }) => {
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        onUpdate();
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={"Modifier la batterie"}>
            <form className="flex-column" onSubmit={handleUpdate}>
                <input
                    name="serial_number"
                    placeholder="Serial number"
                    value={form.serial_number}
                    onChange={handleChange}
                />
                <input
                    name="capacity"
                    type="number"
                    placeholder="Capacity"
                    value={form.capacity}
                    onChange={handleChange}
                />
                <input
                    name="location"
                    placeholder="Location"
                    value={form.location}
                    onChange={handleChange}
                />
                <button type="submit" className="button">
                    Mettre à jour
                </button>
            </form>
        </Modal>
    );
};

BatteryEditModal.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onUpdate: PropTypes.func.isRequired,
    form: PropTypes.shape({
        serial_number: PropTypes.string.isRequired,
        capacity: PropTypes.number.isRequired,
        location: PropTypes.string.isRequired,
    }),
    setForm: PropTypes.func.isRequired,
};

export default BatteryEditModal;
