import { useState } from "react";
import { STATUS_COLOR, DUMMY_CONTRIBUTORS } from "../data/dummyData";

function UpcomingContributions({ contributors }) {
  const all = [...DUMMY_CONTRIBUTORS, ...contributors];
  const [filter, setFilter] = useState("All");
 
  const filtered = filter === "All" ? all : all.filter(c => c.status === filter);
 
  return (
    <section id="upcoming" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Schedule</span>
          <h2 className="text-3xl font-extrabold text-slate-800 mt-2">Upcoming Contributions</h2>
        </div>
        <div className="flex gap-2 justify-center mb-6 flex-wrap">
          {["All", "Pending", "Approved", "Completed"].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`text-sm px-4 py-1.5 rounded-lg font-medium transition-colors ${filter === s ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
              {s}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto rounded-2xl border border-slate-100 shadow-sm">
          <table className="w-full min-w-[600px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {["Date", "Contributor", "Type", "Area", "Status"].map(h => (
                  <th key={h} className="text-left text-xs font-bold text-slate-500 uppercase tracking-wide px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map(c => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-4 text-sm text-slate-700 font-medium">{c.date}</td>
                  <td className="px-5 py-4 text-sm text-slate-800 font-semibold">{c.name}</td>
                  <td className="px-5 py-4 text-sm text-slate-600">{c.type}</td>
                  <td className="px-5 py-4 text-sm text-slate-500">{c.area || "—"}</td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${STATUS_COLOR[c.status]}`}>{c.status}</span>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="text-center py-10 text-slate-400 text-sm">No contributions found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default UpcomingContributions;