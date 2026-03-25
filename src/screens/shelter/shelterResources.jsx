import React, { useState, useEffect } from 'react';
import ShelterSidebar from "./shelterSidebar"; 

export default function ShelterResources() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 🔥 REAL DATA STATE
  const [resources, setResources] = useState([]);

  // 🔥 FETCH FROM BACKEND
  useEffect(() => {
    const fetchResources = async () => {
      try {
        const res = await fetch("http://localhost:3000/resource");
        const data = await res.json();

        // Map backend → UI format
        const formatted = data.map((r) => {
          // Example: "120 Liters" → split
          let qty = r.UNIT;
          let unit = "";

          if (typeof r.UNIT === "string") {
            const parts = r.UNIT.split(" ");
            qty = parts[0];
            unit = parts.slice(1).join(" ");
          }

          return {
            type: r.RESOURCETYPE,
            qty: qty,
            unit: unit,
            status: Number(qty) < 20 ? "Low" : "Stable" // simple logic
          };
        });

        setResources(formatted);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchResources();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900 relative">
      <ShelterSidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main className={`flex-1 p-8 md:p-12 pt-28 transition-all duration-300 ${isOpen ? 'lg:pl-80' : 'pl-4 md:pl-24'}`}>
        <header className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-5xl font-black uppercase tracking-tighter">Inventory</h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px] mt-2">Table: Resources • Internal Stock Control</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-teal-500 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-teal-600 shadow-xl shadow-teal-100 transition-all"
          >
            📦 Request from Org
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resources.map((r, i) => (
            <div key={i} className="bg-white border-2 border-slate-100 p-10 rounded-[3.5rem] shadow-sm flex flex-col justify-between">
              <div className="mb-8">
                <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase ${r.status === 'Low' ? 'bg-red-500 text-white' : 'bg-teal-500 text-white'}`}>
                  Stock {r.status}
                </span>
                <h3 className="text-3xl font-black uppercase mt-6 tracking-tighter text-slate-800">{r.type}</h3>
              </div>
              
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black">{r.qty}</span>
                <span className="text-xs font-bold text-slate-400 uppercase">{r.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* --- REQUEST MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md">
          <div className="bg-white w-full max-w-md rounded-[4rem] p-12 shadow-2xl relative animate-in zoom-in duration-300">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-10 right-10 text-slate-300 hover:text-slate-900 text-2xl font-black">✕</button>
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-8 text-center leading-none">Supply Request</h2>
            
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); alert("Request Sent to Organisation Hub!"); }}>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Select Need</label>
                <select className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-[2rem] font-bold">
                  <option>Bottled Water</option>
                  <option>Medical Kits</option>
                  <option>Blankets</option>
                </select>
              </div>
              <button type="submit" className="w-full py-6 bg-teal-500 text-white font-black rounded-full shadow-2xl uppercase tracking-[0.3em] text-[10px] hover:bg-teal-600 transition-all">
                Broadcast Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}