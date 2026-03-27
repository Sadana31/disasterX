import React, { useState, useEffect } from "react";
import OrganizationSidebar from "./organizationSidebar";

export default function DisasterAlerts() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State for the Modal
  const [formData, setFormData] = useState({
    type: "",
    startDate: "",
    endDate: "",
    severity: "Medium",
    status: "Active"
  });

  useEffect(() => { fetchDisasters(); }, []);

  // 🔥 FETCH ALL DISASTERS
  const fetchDisasters = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/disasters");
      const data = await res.json();
      setDisasters(data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔥 ADD NEW DISASTER
  const handleAddDisaster = async (e) => {
    e.preventDefault();
    try {
      await fetch("http://localhost:3000/add-disaster", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setIsModalOpen(false);
      setFormData({ type: "", startDate: "", endDate: "", severity: "Medium", status: "Active" });
      fetchDisasters(); 
    } catch (err) {
      console.error("POST error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex font-sans text-slate-900 relative overflow-hidden">
      <OrganizationSidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main className={`flex-1 p-6 md:p-12 pt-28 transition-all duration-500 ${isOpen ? "lg:pl-80" : "pl-4 md:pl-24"}`}>
        
        {/* --- DASHBOARD HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <span className="text-teal-600 font-black text-[10px] uppercase tracking-[0.4em] mb-2 block">Incident Command</span>
            <h1 className="text-4xl font-black uppercase tracking-tighter leading-none text-slate-900">Disaster Feed</h1>
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="group bg-slate-900 text-white px-8 py-2 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-teal-600 transition-all shadow-2xl shadow-slate-200 flex items-center gap-3 active:scale-95"
          >
            <span className="text-xl group-hover:rotate-90 transition-transform">+</span> 
            Log New Event
          </button>
        </div>

        {/* --- DATA TABLE --- */}
        <div className="bg-white rounded-[3rem] border-2 border-slate-100 overflow-hidden shadow-xl shadow-slate-200/50">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="p-8 text-[15px] font-black uppercase tracking-widest text-teal-600">ID</th>
                <th className="p-8 text-[15px] font-black uppercase tracking-widest text-teal-600">Event Type</th>
                <th className="p-8 text-[15px] font-black uppercase tracking-widest text-teal-600">Timeline</th>
                <th className="p-8 text-[15px] font-black uppercase tracking-widest text-teal-600 text-right">Context</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                 <tr><td colSpan="4" className="p-20 text-center font-black animate-pulse text-slate-300 uppercase tracking-widest">Accessing Intelligence...</td></tr>
              ) : disasters.map((d) => (
                <tr key={d.DISASTERID} className="group hover:bg-slate-50/30 transition-colors">
                  <td className="p-8 font-mono text-s text-teal-600 font-bold tracking-tighter">#{d.DISASTERID}</td>
                  <td className="p-8">
                    <p className="font-black uppercase text-sm text-slate-800 group-hover:text-teal-600 transition-colors">{d.DISASTERTYPE}</p>
                  </td>
                  <td className="p-8">
                    <span className="px-4 py-2 bg-slate-100 rounded-xl font-bold text-[13px] uppercase text-slate-500 border border-slate-200">
                      {new Date(d.STARTDATE).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} 
                      {d.ENDDATE ? ` — ${new Date(d.ENDDATE).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}` : " — Ongoing"}
                    </span>
                  </td>
                  <td className="p-8 text-right">
                    <div className="flex flex-col items-end gap-1">
                        <span className={`text-[10px] font-black uppercase tracking-widest ${d.SEVERITYLEVEL === 'Severe' || d.SEVERITYLEVEL === 'High' ? 'text-red-500' : 'text-orange-500'}`}>
                            {d.SEVERITYLEVEL} SEVERITY
                        </span>
                        <span className={`text-[9px] font-bold uppercase tracking-[0.2em] ${d.STATUS === 'Active' ? 'text-teal-500' : 'text-slate-300'}`}>
                            Status: {d.STATUS}
                        </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && disasters.length === 0 && (
            <div className="p-20 text-center text-slate-300 font-black uppercase tracking-widest text-xs italic">
              No Incident Records Found
            </div>
          )}
        </div>
      </main>

      {/* --- PREMIUM MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[4rem] p-12 shadow-2xl relative border border-white/20 animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setIsModalOpen(false)} 
              className="absolute top-10 right-10 text-slate-300 hover:text-red-500 text-2xl font-black transition-colors"
            >
              ✕
            </button>

            <div className="mb-10">
              <span className="bg-teal-50 text-teal-600 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">Registry Entry</span>
              <h2 className="text-4xl font-black uppercase mt-4 tracking-tighter text-slate-900">Log Event</h2>
            </div>

            <form className="space-y-6" onSubmit={handleAddDisaster}>
              <div className="group space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-2">Disaster Type</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. CYCLONE"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2rem] focus:bg-white focus:border-slate-900 outline-none transition-all font-bold text-slate-700 placeholder:text-slate-200 shadow-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="group space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-2">Start Date</label>
                  <input
                    required
                    type="date"
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2rem] focus:bg-white focus:border-slate-900 outline-none font-bold text-slate-700 uppercase"
                  />
                </div>
                <div className="group space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-2">End Date (Opt)</label>
                  <input
                    type="date"
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2rem] focus:bg-white focus:border-slate-900 outline-none font-bold text-slate-700 uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="group space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-2">Severity</label>
                    <select 
                      value={formData.severity} 
                      onChange={(e) => setFormData({ ...formData, severity: e.target.value })}
                      className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2rem] font-bold text-slate-700 appearance-none outline-none focus:border-slate-900"
                    >
                        <option>Severe</option>
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                    </select>
                 </div>
                 <div className="group space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-2">Status</label>
                    <select 
                      value={formData.status} 
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2rem] font-bold text-slate-700 appearance-none outline-none focus:border-slate-900"
                    >
                        <option>Active</option>
                        <option>Ongoing</option>
                        <option>Resolved</option>
                    </select>
                 </div>
              </div>

              <button className="group relative w-full bg-slate-900 text-white py-7 rounded-[3rem] font-black uppercase tracking-[0.5em] text-[11px] transition-all hover:bg-teal-600 active:scale-95 shadow-2xl shadow-slate-200 mt-4 overflow-hidden">
                <span className="relative z-10">Broadcast Alert</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}