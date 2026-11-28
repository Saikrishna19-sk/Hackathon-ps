
import { Bell, Search } from "lucide-react";

export default function Navbar() {
    return (
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">

            <div>
                <h2 className="text-xl font-bold">Dashboard</h2>
                <p className="text-sm text-slate-400">
                    Track your learning progress
                </p>
            </div>

            <div className="flex items-center gap-5">

                <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-xl gap-2">
                    <Search size={18} className="text-slate-400" />
                    <input
                        placeholder="Search topics..."
                        className="bg-transparent outline-none text-sm w-40"
                    />
                </div>

                <button className="relative text-slate-500">
                    <Bell size={22} />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                    S
                </div>

            </div>
        </header>
    );
}