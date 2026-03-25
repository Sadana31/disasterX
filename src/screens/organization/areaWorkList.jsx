import React, { useState, useEffect } from "react";
import OrganizationSidebar from "./organizationSidebar";

export default function AreaWorkList() {
  const [isOpen, setIsOpen] = useState(false);

  const [currentDisaster, setCurrentDisaster] = useState(null);
  const [areas, setAreas] = useState([]);

  useEffect(() => {
    fetchDisaster();
    fetchAreas();
  }, []);

  const fetchDisaster = async () => {
    try {
      const res = await fetch("http://localhost:3000/disasters");
      const data = await res.json();

      if (data.length > 0) {
        const d = data[0];

        setCurrentDisaster({
          id: d.DISASTERID,
          type: d.DISASTERTYPE,
          severity: d.SEVERITYLEVEL,
          status: d.STATUS,
          start: new Date(d.STARTDATE).toLocaleDateString(),
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAreas = async () => {
    try {
      const res = await fetch("http://localhost:3000/areas");
      const data = await res.json();

      const formatted = data.map((a) => ({
        id: a.AREAID,
        name: a.AREANAME,
        risk: a.RISKLEVEL,
        pop: a.POPULATION,
      }));

      setAreas(formatted);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      <OrganizationSidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main
        className={`flex-1 p-8 md:p-12 pt-28 transition-all duration-300 ${
          isOpen ? "lg:pl-80" : "pl-4 md:pl-24"
        }`}
      >
        {currentDisaster && (
          <header className="mb-12 bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse" />

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">
                  Live Disaster Table Feed
                </span>
                <h1 className="text-4xl font-black tracking-tighter uppercase mt-4">
                  {currentDisaster.type}{" "}
                  <span className="text-slate-500">
                    #{currentDisaster.id}
                  </span>
                </h1>
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2">
                  Started: {currentDisaster.start} • Status:{" "}
                  {currentDisaster.status}
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl text-right">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                  Severity Level
                </p>
                <p className="text-2xl font-black text-red-500 uppercase">
                  {currentDisaster.severity}
                </p>
              </div>
            </div>
          </header>
        )}

        <div className="flex items-center justify-between mb-8 px-4">
          <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">
            Affected Areas Worklist
          </h2>
          <button
            onClick={() => {
              fetchDisaster();
              fetchAreas();
            }}
            className="bg-slate-900 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-teal-500 transition-all"
          >
            Refresh Data
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area) => (
            <div
              key={area.id}
              className="bg-white border-2 border-slate-100 p-8 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="font-mono text-[10px] font-bold text-slate-300">
                  {area.id}
                </span>
                <span
                  className={`text-[9px] font-black uppercase px-3 py-1 rounded-full ${
                    area.risk === "Critical"
                      ? "bg-red-500 text-white shadow-lg shadow-red-100"
                      : "bg-orange-100 text-orange-600"
                  }`}
                >
                  {area.risk} Risk
                </span>
              </div>

              <h3 className="text-2xl font-black text-slate-800 mb-2 uppercase group-hover:text-teal-600 transition-colors">
                {area.name}
              </h3>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-8">
                Affected Pop: {area.pop}
              </p>

              <button className="w-full py-4 bg-slate-50 text-slate-900 border border-slate-100 font-black rounded-2xl uppercase tracking-widest text-[10px] hover:bg-slate-900 hover:text-white transition-all">
                Dispatch Aid
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}