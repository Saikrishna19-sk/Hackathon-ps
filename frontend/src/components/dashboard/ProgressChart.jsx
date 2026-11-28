
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const data = [
    { attempt: "Attempt 1", score: 35 },
    { attempt: "Attempt 2", score: 48 },
    { attempt: "Attempt 3", score: 55 },
    { attempt: "Attempt 4", score: 68 },
    { attempt: "Attempt 5", score: 78 },
];

export default function ProgressChart() {
    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">

            <h3 className="font-bold text-lg">Learning Progress</h3>
            <p className="text-sm text-slate-400 mb-6">
                Your quiz performance over time
            </p>

            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="attempt" tick={{ fontSize: 11 }} />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Line
                            type="monotone"
                            dataKey="score"
                            stroke="#6366f1"
                            strokeWidth={3}
                            dot={{ r: 5 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

        </div>
    );
}