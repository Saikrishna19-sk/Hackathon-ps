
export default function StatCard({ title, value, subtitle, icon: Icon, color }) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">

            <div className="flex justify-between items-center">
                <p className="text-sm text-slate-500">{title}</p>

                <div className={`p-3 rounded-xl ${color}`}>
                    <Icon size={21} />
                </div>
            </div>

            <h2 className="text-3xl font-bold mt-5">{value}</h2>

            <p className="text-xs text-slate-400 mt-2">
                {subtitle}
            </p>

        </div>
    );
}