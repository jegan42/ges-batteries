import Modal from "../Modal/Modal";
import PropTypes from "prop-types";
import BatteryForm from "./BatteryForm";

const BatteryAddModal = ({ isOpen, onClose, onSubmit, form, setForm }) => {
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={"Ajouter une batterie"}>
            <BatteryForm
                form={form}
                onChange={handleChange}
                onSubmit={onSubmit}
                buttonLabel={"Ajouter"}
            />
        </Modal>
    );
};

BatteryAddModal.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSubmit: PropTypes.func.isRequired,
    form: PropTypes.shape({
        serial_number: PropTypes.string.isRequired,
        capacity: PropTypes.number.isRequired,
        location: PropTypes.string.isRequired,
    }),
    setForm: PropTypes.func.isRequired,
};

export default BatteryAddModal;
