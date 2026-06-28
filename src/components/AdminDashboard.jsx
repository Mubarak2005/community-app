import { useState } from "react";

import {
  Heart,
  Users,
  Clock,
  CheckCircle,
} from "lucide-react";

import {
  DUMMY_CONTRIBUTORS,
  DUMMY_VOLUNTEERS,
  STATUS_COLOR,
} from "../data/dummyData";

function AdminDashboard({ contributors, volunteers, onBack }) {
  const allC = [...DUMMY_CONTRIBUTORS, ...contributors];
  const allV = [...DUMMY_VOLUNTEERS, ...volunteers];
  const [statuses, setStatuses] = useState({});
 
  const getStatus = (id, def) => statuses[id] || def;
  const setStatus = (id, val) => setStatuses(s => ({ ...s, [id]: val }));
 
  const stats = [
    { label: "Total Contributors", value: allC.length, icon: <Heart size={22} className="text-emerald-500" />, bg: "bg-emerald-50" },
    { label: "Total Volunteers", value: allV.length, icon: <Users size={22} className="text-teal-500" />, bg: "bg-teal-50" },
    { label: "Pending", value: allC.filter(c => getStatus(c.id, c.status) === "Pending").length, icon: <Clock size={22} className="text-yellow-500" />, bg: "bg-yellow-50" },
    { label: "Completed", value: allC.filter(c => getStatus(c.id, c.status) === "Completed").length, icon: <CheckCircle size={22} className="text-blue-500" />, bg: "bg-blue-50" },
  ];
 
  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-800">Admin Dashboard</h1>
            <p className="text-slate-500 text-sm mt-1">Manage contributions and volunteers</p>
          </div>
          <button onClick={onBack} className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1 border border-slate-200 rounded-lg px-3 py-1.5">
            ← Back to Site
          </button>
        </div>
 
        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map(({ label, value, icon, bg }) => (
            <div key={label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
              <div className={`${bg} w-12 h-12 rounded-xl flex items-center justify-center`}>{icon}</div>
              <div>
                <p className="text-2xl font-bold text-slate-800">{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            </div>
          ))}
        </div>
 
        {/* Contributors Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm mb-6 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-800">Contributor Registrations</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead className="bg-slate-50">
                <tr>
                  {["Name", "Type", "Date", "Area", "Pickup", "Status", "Actions"].map(h => (
                    <th key={h} className="text-left text-xs font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {allC.map(c => {
                  const st = getStatus(c.id, c.status);
                  return (
                    <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-5 py-3.5 text-sm font-semibold text-slate-800">{c.name}</td>
                      <td className="px-5 py-3.5 text-sm text-slate-600">{c.type}</td>
                      <td className="px-5 py-3.5 text-sm text-slate-600">{c.date}</td>
                      <td className="px-5 py-3.5 text-sm text-slate-500">{c.area || c.address || "—"}</td>
                      <td className="px-5 py-3.5 text-sm text-slate-500">{c.pickup || "—"}</td>
                      <td className="px-5 py-3.5">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_COLOR[st]}`}>{st}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex gap-1">
                          {["Pending", "Approved", "Completed"].map(s => (
                            <button key={s} onClick={() => setStatus(c.id, s)}
                              className={`text-xs px-2 py-1 rounded-lg font-medium transition-colors ${st === s ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                              {s === "Pending" ? "⏳" : s === "Approved" ? "✅" : "🏁"} {s.slice(0, 3)}
                            </button>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
 
        {/* Volunteers Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100">
            <h2 className="font-bold text-slate-800">Volunteer Registrations</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px]">
              <thead className="bg-slate-50">
                <tr>
                  {["Name", "Age", "City", "Interest", "Available Days"].map(h => (
                    <th key={h} className="text-left text-xs font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {allV.map(v => (
                  <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-5 py-3.5 text-sm font-semibold text-slate-800">{v.name}</td>
                    <td className="px-5 py-3.5 text-sm text-slate-600">{v.age}</td>
                    <td className="px-5 py-3.5 text-sm text-slate-600">{v.city}</td>
                    <td className="px-5 py-3.5 text-sm text-slate-600">{v.interest}</td>
                    <td className="px-5 py-3.5 text-sm text-slate-500">{Array.isArray(v.days) ? (v.days.join(", ") || "—") : "—"}</td>
                  </tr>
                ))}
                {allV.length === 0 && <tr><td colSpan={5} className="text-center py-8 text-slate-400 text-sm">No volunteers yet</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;