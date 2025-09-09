import { useEffect, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeFormModal from "./components/EmployeeFormModal";
import EmployeeViewModal from "./components/EmployeeViewModal";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "./api";
import trashIcon from "./assets/trash-icon.png"; 

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewEmployee, setViewEmployee] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const { data } = await getEmployees();
      setEmployees(data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  const handleAdd = () => {
    setEditingEmployee(null);
    setIsFormOpen(true);
    setIsViewOpen(false);
  };

  const handleEdit = (emp) => {
    setEditingEmployee(emp);
    setIsFormOpen(true);
    setIsViewOpen(false);
  };

  const handleView = (emp) => {
    setViewEmployee(emp);
    setIsViewOpen(true);
    setIsFormOpen(false);
  };

  const handleDeleteRequest = (id) => {
    setConfirmDeleteId(id);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteEmployee(confirmDeleteId);
      fetchEmployees();
      setConfirmDeleteId(null);
    } catch (err) {
      console.error("Error deleting employee:", err);
      alert("Failed to delete employee.");
    }
  };

  const handleCancelDelete = () => {
    setConfirmDeleteId(null);
  };

  const handleSave = async (form) => {
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== null && value !== "") {
        formData.append(key, value);
      }
    });

    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee.id, formData);
      } else {
        await createEmployee(formData);
      }
      fetchEmployees();
      setIsFormOpen(false);
      setEditingEmployee(null);
    } catch (err) {
      console.error("Error saving employee:", err);
      alert("Failed to save employee.");
    }
  };

  const handleCancel = () => {
    setIsFormOpen(false);
    setEditingEmployee(null);
    setIsViewOpen(false);
    setViewEmployee(null);
  };

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-6 space-y-6">
        <Header search={search} setSearch={setSearch} onAdd={handleAdd} />

        {isFormOpen ? (
          <EmployeeFormModal
            editing={editingEmployee}
            onCancel={handleCancel}
            onSave={handleSave}
          />
        ) : isViewOpen ? (
          <EmployeeViewModal emp={viewEmployee} onBack={handleCancel} />
        ) : (
          <EmployeeTable
            employees={filteredEmployees}
            onEdit={handleEdit}
            onView={handleView}
            onDelete={handleDeleteRequest}
          />
        )}
        {confirmDeleteId && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md text-center space-y-6">
              <div className="flex justify-center">
                <img
                  src={trashIcon}
                  alt="Trash Can Icon"
                  className="w-16 h-16 object-contain"
                />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">
                Are you sure you want to Delete
              </h2>
              <div className="flex justify-center gap-6 mt-4">
                <button
                  onClick={handleCancelDelete}
                  className="px-6 py-2 rounded-xl bg-red-100 text-red-600 font-semibold hover:bg-red-200"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-6 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}