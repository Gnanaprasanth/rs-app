import { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";
import { IoArrowBack } from "react-icons/io5";

const EMPTY = {
  name: "",
  employeeId: "",
  department: "",
  designation: "",
  project: "",
  type: "",
  status: "",
  avatar: null,
};

export default function EmployeeFormModal({ editing, onCancel, onSave }) {
  const [form, setForm] = useState(EMPTY);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (editing) {
      setForm({
        name: editing.name || "",
        employeeId: editing.employeeId || "",
        department: editing.department || "",
        designation: editing.designation || "",
        project: editing.project || "",
        type: editing.type || "",
        status: editing.status || "",
        avatar: null,
      });
      setPreview(editing.avatar ? `http://localhost:5000${editing.avatar}` : "");
    } else {
      setForm(EMPTY);
      setPreview("");
    }
  }, [editing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setForm((f) => ({ ...f, avatar: file }));
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const submit = (e) => {
    e.preventDefault();
    const required = ["name", "employeeId", "department", "designation", "type", "status"];
    const missing = required.filter((k) => !form[k]?.trim());
    if (missing.length) {
      alert("Please fill all required fields.");
      return;
    }
    onSave(form);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={onCancel} className="text-gray-600 hover:text-black">
          <IoArrowBack size={24} />
        </button>
        <h1 className="text-4xl font-extrabold text-gray-800">
          {editing ? "Edit Employee" : "Add New Employee"}
        </h1>
      </div>

      <div className="tab-underline pb-3">
        <div className="section-title flex items-center gap-2 text-lg font-semibold text-gray-700">
          <FaUser className="text-blue-600" />
          <span>Personal Information</span>
        </div>
      </div>
      <form onSubmit={submit} className="card p-6 bg-white rounded-xl shadow space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Photo */}
          <div className="md:col-span-2">
            <label className="inline-flex items-center gap-4 cursor-pointer">
              <div className="w-20 h-20 rounded-xl border flex items-center justify-center overflow-hidden bg-gray-50">
                {preview ? (
                  <img src={preview} className="w-full h-full object-cover" alt="preview" />
                ) : (
                  <span className="text-2xl text-gray-400">📷</span>
                )}
              </div>
              <input type="file" name="avatar" accept="image/*" onChange={handlePhoto} className="hidden" />
              <span className="text-gray-700">Upload Photo</span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Name*</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Enter name" className="input w-full border p-2 rounded" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Employee ID*</label>
            <input name="employeeId" value={form.employeeId} onChange={handleChange} placeholder="Enter employee ID" className="input w-full border p-2 rounded" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Department*</label>
            <select name="department" value={form.department} onChange={handleChange} className="input w-full border p-2 rounded">
              <option value="">Select Department</option>
              <option>Design</option>
              <option>Development</option>
              <option>HR</option>
              <option>Finance</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Designation*</label>
            <select name="designation" value={form.designation} onChange={handleChange} className="input w-full border p-2 rounded">
              <option value="">Select Designation</option>
              <option>Design Lead</option>
              <option>Software Engineer</option>
              <option>HR Manager</option>
              <option>Accountant</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Project</label>
            <input name="project" value={form.project} onChange={handleChange} placeholder="Enter Project" className="input w-full border p-2 rounded" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Type*</label>
            <select name="type" value={form.type} onChange={handleChange} className="input w-full border p-2 rounded">
              <option value="">Select Type</option>
              <option>Office</option>
              <option>Remote</option>
              <option>Hybrid</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Status*</label>
            <select name="status" value={form.status} onChange={handleChange} className="input w-full border p-2 rounded">
              <option value="">Select Status</option>
              <option>Permanent</option>
              <option>Contract</option>
              <option>Probation</option>
              <option>Intern</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-8">
          <button type="button" onClick={onCancel} className="px-4 py-2 rounded-xl border border-gray-300">
            Cancel
          </button>
          <button type="submit" className="px-6 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700">
            Confirm
          </button>
        </div>
      </form>
    </div>
  );
}