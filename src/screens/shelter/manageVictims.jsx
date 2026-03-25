import React, { useState, useEffect } from 'react';
import ShelterSidebar from "./shelterSidebar"; 

export default function ManageVictims() {
  const [isOpen, setIsOpen] = useState(false);
  const [shelters, setShelters] = useState([]);
  const [selectedShelter, setSelectedShelter] = useState(null);
  const [allVictims, setAllVictims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "Male",
    medical: "",
    shelterId: "" // 👈 Now manually input by the user
  });

  const fetchData = async () => {
    try {
      const sRes = await fetch("http://localhost:3000/shelters");
      const sData = await sRes.json();
      setShelters(sData);
      if (sData.length > 0) setSelectedShelter(sData[0]);

      const vRes = await fetch("http://localhost:3000/victims");
      const vData = await vRes.json();
      setAllVictims(vData);
    } catch (err) { 
      console.error("Database Error:", err); 
    } finally { 
      setLoading(false); 
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddVictim = async (e) => {
    e.preventDefault();
    try {
      await fetch("http://localhost:3000/add-victim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData) // 👈 Sends the manual shelterId from state
      });
      setIsModalOpen(false);
      setFormData({ name: "", age: "", gender: "Male", medical: "", shelterId: "" });
      fetchData(); 
    } catch (err) {
      console.error("POST error:", err);
    }
  };

  const filteredVictims = allVictims.filter(v => 
    selectedShelter && v.SHELTERID === Number(selectedShelter.SHELTERID)
  );

  const occupancyRate = selectedShelter 
    ? (filteredVictims.length / selectedShelter.CAPACITY) * 100 
    : 0;

  return (
    <div className="min-h-screen bg-[#f8fafc] flex font-sans text-slate-900 relative overflow-hidden">
      <ShelterSidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main className={`flex-1 p-6 md:p-12 pt-28 transition-all duration-500 ${isOpen ? "lg:pl-80" : "pl-4 md:pl-24"}`}>
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <span className="text-teal-600 font-black text-[10px] uppercase tracking-[0.4em] mb-2 block">Personnel Management</span>
            <h1 className="text-4xl font-black uppercase tracking-tighter leading-none text-slate-900">Survivor Intake</h1>
          </div>

          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto items-end">
            <div className="w-full md:w-64 space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Active Facility View</label>
              <select 
                value={selectedShelter?.SHELTERID || ""}
                onChange={(e) => setSelectedShelter(shelters.find(s => s.SHELTERID == e.target.value))}
                className="w-full bg-white border border-slate-200 p-4 rounded-2xl font-bold text-xs uppercase tracking-widest outline-none focus:border-teal-500 transition-all appearance-none cursor-pointer shadow-sm"
              >
                {shelters.map(s => (
                  <option key={s.SHELTERID} value={s.SHELTERID}>{s.SHELTERNAME}</option>
                ))}
              </select>
            </div>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-teal-600 transition-all shadow-xl shadow-slate-200 flex items-center gap-3 active:scale-95 mb-0.5"
            >
              + Add Victim
            </button>
          </div>
        </div>

        {selectedShelter && (
          <>
            {/* --- STATS PILL --- */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/40 mb-10">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Live Occupancy</p>
                  <h2 className="text-3xl font-black">{filteredVictims.length} <span className="text-slate-200">/</span> {selectedShelter.CAPACITY}</h2>
                </div>
                <div className="text-right">
                  <span className={`text-xl font-black ${occupancyRate > 90 ? 'text-red-500' : 'text-teal-500'}`}>
                    {occupancyRate.toFixed(1)}%
                  </span>
                </div>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full transition-all duration-1000 ${occupancyRate > 90 ? 'bg-red-500' : 'bg-teal-500'}`} style={{ width: `${occupancyRate}%` }} />
              </div>
            </div>

            {/* --- TABLE --- */}
            <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden shadow-xl shadow-slate-200/50">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="p-8 text-[13px] font-black uppercase tracking-widest text-teal-600">ID</th>
                    <th className="p-8 text-[13px] font-black uppercase tracking-widest text-teal-600">Full Name</th>
                    <th className="p-8 text-[13px] font-black uppercase tracking-widest text-teal-600">Profile</th>
                    <th className="p-8 text-[13px] font-black uppercase tracking-widest text-teal-600">Medical Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {loading ? (
                    <tr><td colSpan="4" className="p-20 text-center font-black animate-pulse text-slate-300 uppercase tracking-widest">Accessing Registry...</td></tr>
                  ) : filteredVictims.map((v) => (
                    <tr key={v.VICTIMID} className="group hover:bg-slate-50/30 transition-colors">
                      <td className="p-8 font-mono text-sm text-teal-600 font-bold tracking-tighter">#{v.VICTIMID}</td>
                      <td className="p-8 font-black uppercase text-sm text-slate-800 group-hover:text-teal-600 transition-colors">{v.NAME}</td>
                      <td className="p-8 text-sm font-bold text-slate-500 uppercase">{v.AGE}Y • {v.GENDER}</td>
                      <td className="p-8"><span className={`px-4 py-2 rounded-xl font-bold text-[11px] uppercase border ${v.MEDICALNEEDS === 'None' ? 'bg-slate-50 text-slate-400 border-slate-200' : 'bg-red-50 text-red-500 border-red-100'}`}>{v.MEDICALNEEDS}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>

      {/* --- ADD VICTIM MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[4rem] p-12 shadow-2xl relative border border-white/20 animate-in zoom-in-95 duration-300">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-10 right-10 text-slate-300 hover:text-red-500 text-2xl font-black transition-colors">✕</button>
            <div className="mb-10">
              <span className="bg-teal-50 text-teal-600 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">Manual Registry Entry</span>
              <h2 className="text-4xl font-black uppercase mt-4 tracking-tighter text-slate-900">Add Victim</h2>
            </div>

            <form className="space-y-6" onSubmit={handleAddVictim}>
              {/* Manual Shelter ID Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Target Shelter Number (1-7)</label>
                <input required type="number" min="1" max="100" placeholder="e.g. 1" value={formData.shelterId} onChange={(e) => setFormData({ ...formData, shelterId: e.target.value })}
                  className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2rem] focus:bg-white outline-none font-bold text-slate-700"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                <input required type="text" placeholder="e.g. MARCUS HOLLOWAY" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2rem] focus:bg-white outline-none font-bold text-slate-700 shadow-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Age</label>
                  <input required type="number" placeholder="25" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2rem] outline-none font-bold text-slate-700"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Gender</label>
                  <select value={formData.gender} onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2rem] outline-none font-bold text-slate-700 appearance-none"
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Medical Needs</label>
                <input type="text" placeholder="e.g. ASTHMA" value={formData.medical} onChange={(e) => setFormData({ ...formData, medical: e.target.value })}
                  className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2rem] outline-none font-bold text-slate-700"
                />
              </div>

              <button className="w-full bg-slate-900 text-white py-6 rounded-[2.5rem] font-black uppercase tracking-widest text-[11px] hover:bg-teal-600 transition-all shadow-xl mt-4">
                Finalize Registration
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}