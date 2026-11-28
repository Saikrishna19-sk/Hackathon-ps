
import {
  LayoutDashboard,
  BookOpen,
  Brain,
  Target,
  CalendarDays,
  MessageCircle,
  Settings,
  GraduationCap,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "My Materials", icon: BookOpen, path: "/materials" },
  { name: "Topic Map", icon: Brain },
  { name: "Diagnostic Quiz", icon: Target },
  { name: "Gap Report", icon: GraduationCap },
  { name: "Revision Plan", icon: CalendarDays },
  { name: "Explain Topic", icon: MessageCircle },
];

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-200 p-5 flex flex-col shrink-0">

      <div className="flex items-center gap-3 mb-10">
        <div className="bg-indigo-600 p-2 rounded-xl text-white">
          <Brain size={24} />
        </div>

        <div>
          <h1 className="font-bold text-xl">GapFinder</h1>
          <p className="text-xs text-slate-400">
            AI Learning Assistant
          </p>
        </div>
      </div>

      <p className="text-xs font-semibold text-slate-400 mb-4">
        MAIN MENU
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return item.path ? (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:bg-slate-50"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          ) : (
            <button
              key={item.name}
              type="button"
              disabled
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 cursor-not-allowed"
              title="Coming soon"
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <button
          type="button"
          className="flex items-center gap-3 text-slate-500 p-3"
        >
          <Settings size={19} />
          Settings
        </button>
      </div>

    </aside>
  );
}
