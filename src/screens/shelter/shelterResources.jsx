import React, { useState, useEffect } from 'react';
import ShelterSidebar from "./shelterSidebar"; 

export default function ShelterResources() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [resources, setResources] = useState([]);
  
  // Updated state for the request form
  const [requestData, setRequestData] = useState({
    name: "",
    quantity: "",
    unit: "Units" // Default unit
  });

  // 🔥 FETCH FROM BACKEND
  const fetchResources = async () => {
    try {
      const res = await fetch("http://localhost:3000/resource");
      const data = await res.json();

      const formatted = data.map((r) => {
        let qty = r.UNIT || "0";
        let unit = "";
        if (typeof r.UNIT === "string") {
          const parts = r.UNIT.split(" ");
          qty = parts[0];
          unit = parts.slice(1).join(" ");
        }

        const typeName = r.RESOURCETYPE || r.resourcetype || r.ResourceType || "";
        const isApproved = typeName.toLowerCase().includes("(approved)");

        // ✅ FIXED LOGIC: if it includes approved, status is "Approved"
        let status = isApproved ? "Waiting" : "Approved";

        return {
          type: typeName.replace(/ \(approved\)/i, ""),
          qty: qty,
          unit: unit,
          status: status
        };
      });

      setResources(formatted);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchResources();
  }, []);

  // 🔥 POST TO BACKEND
  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const finalData = {
        type: requestData.name,
        // Using your "Magic Line" logic to combine qty and unit
        unit: `${requestData.quantity} ${requestData.unit}`,
        expiry: new Date().toISOString().split('T')[0] // Defaulting to today's date for request
      };

      const res = await fetch("http://localhost:3000/add-resource", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      if (res.ok) {
        alert(`Request broadcasted for ${requestData.name}`);
        setIsModalOpen(false);
        setRequestData({ name: "", quantity: "", unit: "Units" });
        fetchResources(); // Refresh the list
      }
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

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
            <div 
              key={i} 
              className={`bg-white p-10 rounded-[3.5rem] shadow-sm flex flex-col justify-between transition-all border-2 ${
                r.status === 'Approved' 
                  ? 'border-green-500 shadow-lg shadow-green-50' 
                  : 'border-amber-400 shadow-lg shadow-amber-50'
              }`}
            >
              <div className="mb-8">
                <span className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest ${
                  r.status === 'Approved' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-amber-400 text-white'
                }`}>
                  {r.status === "Approved" ? "Approved ✅" : "Waiting ⏳"}
                </span>
                
                <h3 className="text-3xl font-black uppercase mt-6 tracking-tighter text-slate-800 leading-none">
                  {r.type}
                </h3>
              </div>
              
              <div className="flex items-baseline gap-2">
                <span className={`text-5xl font-black ${
                  r.status === 'Approved' ? 'text-green-600' : 'text-amber-500'
                }`}>
                  {r.qty}
                </span>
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
            
            <form className="space-y-6" onSubmit={handleRequestSubmit}>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Resource Name</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Rice Bags, First Aid Kit"
                  value={requestData.name}
                  onChange={(e) => setRequestData({...requestData, name: e.target.value})}
                  className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-[2rem] font-bold outline-none focus:border-teal-500 transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Quantity</label>
                  <input 
                    type="number"
                    required
                    placeholder="0"
                    value={requestData.quantity}
                    onChange={(e) => setRequestData({...requestData, quantity: e.target.value})}
                    className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-[2rem] font-bold outline-none focus:border-teal-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">Unit</label>
                  <select 
                    className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-[2rem] font-bold outline-none appearance-none"
                    value={requestData.unit}
                    onChange={(e) => setRequestData({...requestData, unit: e.target.value})}
                  >
                    <option>Units</option>
                    <option>Kg</option>
                    <option>Liters</option>
                    <option>Boxes</option>
                    <option>Sets</option>
                  </select>
                </div>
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