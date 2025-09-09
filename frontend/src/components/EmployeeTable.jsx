import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

export default function EmployeeTable({ employees, onEdit, onView, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border rounded-xl bg-white">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3">Photo</th>
            <th className="p-3">Name</th>
            <th className="p-3">Employee ID</th>
            <th className="p-3">Department</th>
            <th className="p-3">Designation</th>
            <th className="p-3">Project</th>
            <th className="p-3">Type</th>
            <th className="p-3">Status</th>
            <th className="p-3 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="border-t">
              <td className="p-3">
                <img
                  src={
                    emp.avatar
                      ? `http://localhost:5000${emp.avatar}`
                      : `https://i.pravatar.cc/120?u=${emp.employeeId}`
                  }
                  alt="Profile"
                  className="w-12 h-12 rounded-full object-cover"
                />
              </td>
              <td className="p-3">{emp.name}</td>
              <td className="p-3">{emp.employeeId}</td>
              <td className="p-3">{emp.department}</td>
              <td className="p-3">{emp.designation}</td>
              <td className="p-3">{emp.project}</td>
              <td className="p-3">{emp.type}</td>
              <td className="p-3">{emp.status}</td>
              <td className="p-3">
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => onView(emp)}
                    className="text-blue-600 hover:text-blue-800"
                    title="View"
                  >
                    <FaEye size={18} />
                  </button>
                  <button
                    onClick={() => onEdit(emp)}
                    className="text-green-600 hover:text-green-800"
                    title="Edit"
                  >
                    <FaEdit size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(emp.id)}
                    className="text-red-600 hover:text-red-800"
                    title="Delete"
                  >
                    <FaTrash size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}