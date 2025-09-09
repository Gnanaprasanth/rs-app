import { FaUser } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";

export default function EmployeeViewModal({ emp, onBack }) {
  if (!emp) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="text-gray-600 hover:text-black">
          <IoArrowBack size={24} />
        </button>
        <h1 className="text-4xl font-extrabold text-gray-800">View Employee Details</h1>
      </div>
      <div className="tab-underline pb-3">
        <div className="section-title">
          <FaUser className="text-brand-600" />
          <span>Personal Information</span>
        </div>
      </div>
      <div className="card p-6">
        <img
          src={emp.avatar || "https://via.placeholder.com/100"}
          alt={emp.name}
          className="w-28 h-28 rounded-xl object-cover mb-6"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
          <Field label="Name" value={emp.name} />
          <Field label="Employee ID" value={emp.employeeId} />

          <div className="md:col-span-2 border-b"></div>

          <Field label="Department" value={emp.department} />
          <Field label="Designation" value={emp.designation} />

          <div className="md:col-span-2 border-b"></div>

          <Field label="Project" value={emp.project || "-"} />
          <Field label="Type" value={emp.type} />

          <div className="md:col-span-2 border-b"></div>

          <Field label="Status" value={emp.status} />
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <div className="text-sm text-gray-500 mb-1">{label}</div>
      <div className="text-gray-900 font-medium">{value}</div>
    </div>
  );
}
