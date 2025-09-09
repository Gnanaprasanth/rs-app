import { FaSearch, FaCog, FaBell } from "react-icons/fa";

export default function Header({ search, setSearch, onAdd }) {
  return (
    <header className="flex items-center justify-between mb-6">
      <h1 className="text-4xl font-extrabold text-gray-800">Employee</h1>

      <div className="flex items-center gap-4">
        <div className="relative w-[420px] max-w-[60vw]">
          <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <button
          onClick={onAdd}
          className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold px-5 py-3 rounded-xl shadow hover:bg-blue-700"
        >
          <span className="text-xl leading-none">+</span>
          Add New Employee
        </button>

        <div className="hidden sm:flex items-center gap-3 ml-2">
          <button className="p-3 rounded-full bg-white border border-gray-200 hover:bg-gray-50">
            <FaCog className="text-gray-600" />
          </button>
          <button className="p-3 rounded-full bg-white border border-gray-200 hover:bg-gray-50">
            <FaBell className="text-gray-600" />
          </button>
          <img
            src="https://i.pravatar.cc/40?img=12"
            alt="user"
            className="w-10 h-10 rounded-full border border-gray-200"
          />
        </div>
      </div>
    </header>
  );
}