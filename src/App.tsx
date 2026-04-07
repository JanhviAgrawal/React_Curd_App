import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Form from "./components/Form";
import Table from "./components/Table";
import { useState, useEffect } from "react";
import type { shipmentType } from "./utils/global";

export default function App() {
  const [allShipments, setAllShipments] = useState<shipmentType[]>(() => {
    const saved = localStorage.getItem("shipments");
    return saved ? JSON.parse(saved) : [];
  });

  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editShipment, setEditShipment] = useState<shipmentType | undefined>();

  useEffect(() => {
    localStorage.setItem("shipments", JSON.stringify(allShipments));
  }, [allShipments]);

  const deleteShipment = (index: number) => {
    setAllShipments((prev) => prev.filter((_, i) => i !== index));
    toast.error("Shipment record deleted.");

    if (editIndex === index) {
      setEditIndex(null);
      setEditShipment(undefined);
    }
  };

  const updateShipment = (index: number) => {
    setEditIndex(index);
    setEditShipment(allShipments[index]);

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Form
          allShipments={allShipments}
          setAllShipments={setAllShipments}
          editShipment={editShipment}
          editIndex={editIndex}
          setEditIndex={setEditIndex}
        />

        <div className="py-10">
          <Table
            allShipments={allShipments}
            deleteShipment={deleteShipment}
            updateShipment={updateShipment}
          />
        </div>

        <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="colored" />
      </div>
    </>
  );
}