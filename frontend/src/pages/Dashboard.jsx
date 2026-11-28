
import {
    BookOpen,
    Target,
    TrendingUp,
    Brain,
    ArrowRight
} from "lucide-react";

import Sidebar from "../components/common/Sidebar";
import Navbar from "../components/common/Navbar";
import StatCard from "../components/dashboard/StatCard";
import ProgressChart from "../components/dashboard/ProgressChart";
import WeakTopics from "../components/dashboard/WeakTopics";

export default function Dashboard() {
    return (
        <div className="flex min-h-screen bg-slate-50">

            <Sidebar />

            <main className="flex-1 min-w-0">

                <Navbar />

                <div className="p-8">

                    <div className="mb-8">
                        <h1 className="text-2xl font-bold">
                            Welcome back, Student! 👋
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Let's discover what you need to improve today.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                        <StatCard
                            title="Materials Uploaded"
                            value="8"
                            subtitle="Across your subjects"
                            icon={BookOpen}
                            color="bg-blue-50 text-blue-600"
                        />

                        <StatCard
                            title="Quizzes Completed"
                            value="12"
                            subtitle="Keep practicing!"
                            icon={Target}
                            color="bg-purple-50 text-purple-600"
                        />

                        <StatCard
                            title="Average Score"
                            value="72%"
                            subtitle="Across completed quizzes"
                            icon={TrendingUp}
                            color="bg-green-50 text-green-600"
                        />

                        <StatCard
                            title="Weak Topics"
                            value="3"
                            subtitle="Need your attention"
                            icon={Brain}
                            color="bg-red-50 text-red-600"
                        />

                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

                        <ProgressChart />

                        <WeakTopics />

                    </div>

                    <div className="bg-indigo-600 text-white rounded-2xl p-7 mt-8 flex flex-col md:flex-row justify-between items-center gap-5">

                        <div>
                            <h2 className="text-xl font-bold">
                                Ready to improve your weak areas?
                            </h2>

                            <p className="text-indigo-100 mt-2 text-sm">
                                Start a diagnostic quiz and discover your knowledge gaps.
                            </p>
                        </div>

                        <button className="bg-white text-indigo-600 px-5 py-3 rounded-xl font-semibold flex items-center gap-2">
                            Start Quiz
                            <ArrowRight size={18} />
                        </button>

                    </div>

                </div>

            </main>

        </div>
    );
}