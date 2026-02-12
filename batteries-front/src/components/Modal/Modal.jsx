import PropTypes from "prop-types";
import "../../App.css";
import "./Modal.css";
import { useEffect } from "react";

const Modal = ({ isOpen, onClose, title, children }) => {
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleEsc);
        return () => document.removeEventListener("keydown", handleEsc);
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <button onClick={onClose} className="modal-backdrop" />
            <div className="modal-container">
                <button onClick={onClose} className="modal-close">
                    ✖
                </button>
                <h3 id="modal-title">{title}</h3>
                <div>{children}</div>
                <div className="modal-footer">
                    <button onClick={onClose} className="button">
                        Fermer
                    </button>
                </div>
            </div>
        </div>
    );
};

Modal.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    title: PropTypes.string.isRequired,
    children: PropTypes.node,
};

export default Modal;
