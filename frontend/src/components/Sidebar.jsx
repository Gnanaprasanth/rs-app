  import { FaTachometerAlt, FaUsers, FaCalendarAlt, FaCommentDots } from "react-icons/fa";

  export default function Sidebar() {
    return (
      <aside className="w-64 bg-white border-r min-h-screen hidden md:flex flex-col">
        <div className="px-6 py-5 border-b">
          <div className="text-2xl font-extrabold tracking-wide text-brand-600">RS–TECH</div>
        </div>

        <nav className="px-4 py-4 space-y-1">
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-50" href="#!">
            <FaTachometerAlt className="text-gray-500" />
            <span className="font-medium">Dashboard</span>
          </a>

          <a className="flex items-center gap-3 px-4 py-3 rounded-xl bg-brand-500 text-white" href="#!">
            <FaUsers />
            <span className="font-semibold">Employee</span>
          </a>

          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-50" href="#!">
            <FaCalendarAlt className="text-gray-500" />
            <span className="font-medium">Calendar</span>
          </a>

          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-50" href="#!">
            <FaCommentDots className="text-gray-500" />
            <span className="font-medium">Messages</span>
          </a>
        </nav>
      </aside>
    );
  }
