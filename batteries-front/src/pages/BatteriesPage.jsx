import { useState } from "react";
import "../App.css";
import {
    BatteryList,
    BatteryDetailModal,
    BatteryEditModal,
    BatteryDeleteModal,
    BatteryAddModal,
} from "../components/Battery";
import useBatteries from "../hooks/useBatteries";

const emptyForm = {
    serial_number: "",
    capacity: "",
    location: "",
};

const BatteriesPage = () => {
    const [selectedBattery, setSelectedBattery] = useState(null);

    const [modal, setModal] = useState(null);

    const [form, setForm] = useState(emptyForm);

    const {
        batteries,
        loading,
        error,
        addBattery,
        editBattery,
        removeBattery,
    } = useBatteries();

    if (loading) {
        return <p>Loading...</p>;
    }

    function closeModal() {
        openModal(null);
        setForm(emptyForm);
    }

    function openModal(type, battery = null) {
        setSelectedBattery(battery);
        setModal(type);
        if (type === "edit" && battery) {
            setForm({
                serial_number: battery.serial_number,
                capacity: battery.capacity,
                location: battery.location,
            });
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        await addBattery({
            serial_number: form.serial_number,
            capacity: Number(form.capacity),
            location: form.location,
        });

        closeModal();
    }

    async function handleUpdate() {
        if (!selectedBattery) return;

        await editBattery(selectedBattery.id, {
            serial_number: form.serial_number,
            capacity: Number(form.capacity),
            location: form.location,
        });

        closeModal();
    }

    return (
        <div>
            {error && <p>❌ {error}</p>}
            <div className="flex">
                <h2>Liste des batteries </h2>
                <button className="button" onClick={() => openModal("add")}>
                    Ajouter une batterie
                </button>
            </div>
            <BatteryList
                batteries={batteries}
                onDetail={(battery) => openModal("detail", battery)}
                onEdit={(battery) => openModal("edit", battery)}
                onDelete={(battery) => openModal("delete", battery)}
            />
            <BatteryAddModal
                isOpen={modal === "add"}
                onClose={closeModal}
                onSubmit={handleSubmit}
                form={form}
                setForm={setForm}
            />
            <BatteryDetailModal
                battery={selectedBattery}
                isOpen={modal === "detail"}
                onClose={closeModal}
            />
            <BatteryEditModal
                battery={selectedBattery}
                isOpen={modal === "edit"}
                onClose={closeModal}
                onUpdate={handleUpdate}
                form={form}
                setForm={setForm}
            />
            <BatteryDeleteModal
                battery={selectedBattery}
                isOpen={modal === "delete"}
                onClose={closeModal}
                onConfirm={async () => {
                    if (!selectedBattery) return;
                    await removeBattery(selectedBattery.id);
                    closeModal();
                }}
            />
        </div>
    );
};

export default BatteriesPage;
