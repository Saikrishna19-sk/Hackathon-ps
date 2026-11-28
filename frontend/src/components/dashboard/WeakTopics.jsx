
const topics = [
    { name: "Quadratic Equations", score: 32, status: "Weak", color: "bg-red-500" },
    { name: "Trigonometry", score: 54, status: "Medium", color: "bg-amber-500" },
    { name: "Linear Equations", score: 86, status: "Strong", color: "bg-green-500" },
];

export default function WeakTopics() {
    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">

            <h3 className="font-bold text-lg">Topic Mastery</h3>
            <p className="text-sm text-slate-400 mb-6">
                Your current understanding by topic
            </p>

            <div className="space-y-6">
                {topics.map((topic) => (
                    <div key={topic.name}>

                        <div className="flex justify-between mb-2">
                            <span className="text-sm font-medium">
                                {topic.name}
                            </span>

                            <span className="text-sm text-slate-500">
                                {topic.score}% · {topic.status}
                            </span>
                        </div>

                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full ${topic.color}`}
                                style={{ width: `${topic.score}%` }}
                            />
                        </div>

                    </div>
                ))}
            </div>

        </div>
    );
}