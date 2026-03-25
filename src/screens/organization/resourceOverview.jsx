import React, { useState, useEffect } from "react";
import OrganizationSidebar from "./organizationSidebar";

export default function ResourceOverview() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [resources, setResources] = useState([]);
  const [formData, setFormData] = useState({ type: "", unit: "Units", expiry: "" });

  useEffect(() => { fetchResources(); }, []);

  const fetchResources = async () => {
    try {
      const res = await fetch("http://localhost:3000/resource");
      const data = await res.json();
      const formatted = data.map((r) => ({
        id: r.RESOURCEID,
        type: r.RESOURCETYPE,
        unit: r.UNIT,
        expiry: new Date(r.EXPIRYDATE).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        rawDate: r.EXPIRYDATE // Keep for logic
      }));
      setResources(formatted);
    } catch (err) { console.error(err); }
  };

  const handleAddResource = async (e) => {
    e.preventDefault();
    
    try {

      const finalData = {
        ...formData,
        unit: `${formData.quantity} ${formData.unit}` // 👈 MAGIC LINE
      };

      await fetch("http://localhost:3000/add-resource", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });
      setIsModalOpen(false);
      fetchResources();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex font-sans text-slate-900 relative overflow-hidden">
      <OrganizationSidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main className={`flex-1 p-6 md:p-12 pt-28 transition-all duration-500 ${isOpen ? "lg:pl-80" : "pl-4 md:pl-24"}`}>
        
        {/* --- DASHBOARD HEADER --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <span className="text-teal-600 font-black text-[10px] uppercase tracking-[0.4em] mb-2 block">Logistics Command</span>
            <h1 className="text-4xl font-black uppercase tracking-tighter leading-none text-slate-900">Inventory</h1>
          </div>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="group bg-slate-900 text-white px-8 py-2 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:bg-teal-600 transition-all shadow-2xl shadow-slate-200 flex items-center gap-3 active:scale-95"
          >
            <span className="text-xl group-hover:rotate-90 transition-transform">+</span> 
            Register Resource
          </button>
        </div>


        {/* --- DATA TABLE --- */}
        <div className="bg-white rounded-[3rem] border-2 border-slate-100 overflow-hidden shadow-xl shadow-slate-200/50">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="p-8 text-[15px] font-black uppercase tracking-widest text-teal-600">Ref ID</th>
                <th className="p-8 text-[15px] font-black uppercase tracking-widest text-teal-600">Resource Type</th>
                <th className="p-8 text-[15px] font-black uppercase tracking-widest text-teal-600">Unit Label</th>
                <th className="p-8 text-[15px] font-black uppercase tracking-widest text-teal-600">Expiration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {resources.map((r) => (
                <tr key={r.id} className="group hover:bg-slate-50/30 transition-colors">
                  <td className="p-8 font-mono text-s text-teal-600 font-bold tracking-tighter">#{r.id}</td>
                  <td className="p-8">
                    <p className="font-black uppercase text-sm text-slate-800 group-hover:text-teal-600 transition-colors">{r.type}</p>
                  </td>
                  <td className="p-8">
                    <span className="px-4 py-2 bg-slate-100 rounded-xl font-bold text-[15px] uppercase text-slate-500 border border-slate-200">
                      {r.unit}
                    </span>
                  </td>
                  <td className="p-8 text-slate-400 font-bold text-s uppercase tracking-widest">{r.expiry}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {resources.length === 0 && (
            <div className="p-20 text-center text-slate-300 font-black uppercase tracking-widest text-xs">
              Waiting for Database Broadcast...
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
              <span className="bg-teal-50 text-teal-600 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest">Secure Entry</span>
              <h2 className="text-4xl font-black uppercase mt-4 tracking-tighter text-slate-900">Add Resource</h2>
            </div>

           <form className="space-y-8" onSubmit={handleAddResource}>
  {/* 1. Item Designation (Full Row) */}
  <div className="group space-y-2">
    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-2 group-focus-within:text-slate-900 transition-all duration-300">
      Item Designation
    </label>
    <input
      required
      type="text"
      placeholder="e.g. MEDICAL SUPPLIES"
      value={formData.type}
      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
      className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2.5rem] focus:bg-white focus:border-slate-900 outline-none transition-all font-bold text-slate-700 placeholder:text-slate-200 shadow-sm"
    />
  </div>

  {/* 2. Quantity & Unit (Shared Row) */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="group space-y-2">
      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-2 group-focus-within:text-slate-900 transition-all">
        Quantity Amount
      </label>
      <input
        required
        type="number"
        placeholder="0000"
        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
        className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2.5rem] focus:bg-white focus:border-slate-900 outline-none transition-all font-bold text-slate-700 shadow-sm"
      />
    </div>

    <div className="group space-y-2">
      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-2 group-focus-within:text-slate-900 transition-all">
        Measurement Unit
      </label>
      <div className="relative">
        <select
          onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
          className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2.5rem] focus:bg-white focus:border-slate-900 outline-none font-bold text-slate-700 appearance-none cursor-pointer shadow-sm"
        >
          <option>Units</option>
          <option>Liters</option>
          <option>Boxes</option>
          <option>Kgs</option>
          <option>Pallets</option>
        </select>
        <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 font-black">
          ↓
        </div>
      </div>
    </div>
  </div>

  {/* 3. Expiration Date (Separate Full Row) */}
  <div className="group space-y-2">
    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 ml-2 group-focus-within:text-slate-900 transition-all">
      Logistics Expiration Date
    </label>
    <input
      required
      type="date"
      onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
      className="w-full p-6 bg-slate-50 border border-slate-100 rounded-[2.5rem] focus:bg-white focus:border-slate-900 outline-none font-bold text-slate-700 uppercase tracking-widest shadow-sm cursor-text"
    />
  </div>

  {/* 4. Submit Action */}
  <button className="group relative w-full bg-slate-900 text-white py-7 rounded-[3rem] font-black uppercase tracking-[0.5em] text-[11px] transition-all hover:bg-teal-600 active:scale-95 shadow-2xl shadow-slate-200 mt-6 overflow-hidden">
    <span className="relative z-10">Confirm Resource Entry</span>
    {/* Animated Shine Layer */}
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
  </button>
</form>
          </div>
        </div>
      )}
    </div>
  );
}