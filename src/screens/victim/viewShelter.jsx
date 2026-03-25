import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import Sidebar from "./victimSidebar"; 

export default function ViewShelter() {
  const [isOpen, setIsOpen] = useState(false); 
  const [shelters, setShelters] = useState([]);
  const [victims, setVictims] = useState([]);
  const navigate = useNavigate(); // 🔥 navigation engine

  // 🔥 FETCH FROM BACKEND
  const fetchShelters = async () => {
  try {
    const [sRes, vRes] = await Promise.all([
      fetch("http://localhost:3000/shelters"),
      fetch("http://localhost:3000/victims")
    ]);

    const sData = await sRes.json();
    const vData = await vRes.json();

    setVictims(vData);

    const formatted = sData.map((s, index) => {
      const count = vData.filter(
        v => v.SHELTERID === Number(s.SHELTERID)
      ).length;

      return {
        id: index + 1,
        name: s.SHELTERNAME,
        area: s.LOCATION,
        capacity: s.CAPACITY,
        occupancy: count, // 🔥 REAL occupancy
        status: count >= s.CAPACITY ? "Full" : "Open",
      };
    });

    setShelters(formatted);

  } catch (err) {
    console.error("Fetch error:", err);
  }
};

  useEffect(() => {
    fetchShelters();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col relative overflow-hidden">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main className={`flex-1 transition-all duration-300 ease-in-out h-screen ${isOpen ? 'lg:pl-72' : 'pl-0'}`}>
        <div className="max-w-7xl mx-auto p-8 md:p-12 pt-24">

          <header className="mb-12">
            <h1 className="text-5xl font-black tracking-tighter text-slate-900 mb-2 uppercase">
              Available Shelters
            </h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px]">
              Live Data 🚀
            </p>
          </header>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {shelters.map((s) => (
              <div key={s.id} className="group bg-white border-2 border-slate-100 p-10 rounded-[3.5rem] shadow-sm hover:shadow-2xl transition-all duration-500">
                
                <div className="flex justify-between items-start mb-6">
                  <span className={`text-[10px] font-black uppercase px-4 py-1.5 rounded-full ${
                    s.status === 'Open'
                      ? 'bg-green-50 text-green-600'
                      : 'bg-red-50 text-red-600'
                  }`}>
                    {s.status}
                  </span>
                </div>

                <h3 className="text-3xl font-black text-slate-800 mb-2 uppercase">
                  {s.name}
                </h3>

                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs mb-8">
                  {s.area}
                </p>

                <div className="flex justify-between items-center mb-6 px-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                  <span>Occupancy</span>
                  <span className="text-slate-900">
                    {s.occupancy} / {s.capacity}
                  </span>
                </div>

                {/* 🔥 MAGIC BUTTON */}
                <button 
                  onClick={() => {
                    navigate("/victim/request-help", {
                      state: {
                        shelterId: `shelter${s.id}`, // 👈 THIS IS YOUR "shelter2"
                        shelterName: s.name
                      }
                    });
                  }}
                  disabled={s.status === 'Full'}
                  className={`w-full py-5 rounded-3xl font-black uppercase tracking-[0.2em] text-[10px] transition-all ${
                    s.status === 'Full'
                      ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                      : 'bg-teal-500 text-white hover:bg-teal-600 shadow-lg shadow-teal-100'
                  }`}
                >
                  {s.status === 'Full' ? 'Shelter Full' : 'Request Help'}
                </button>
              </div>
            ))}
          </div>

          {/* EMPTY STATE */}
          {shelters.length === 0 && (
            <div className="text-center text-slate-400 font-bold mt-20">
              No shelters found 👀
            </div>
          )}
        </div>
      </main>
    </div>
  );
}