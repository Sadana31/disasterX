import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Sidebar from "./victimSidebar"; 

export default function RequestHelp() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isOpen, setIsOpen] = useState(false); 
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    medicalNeeds: '',
    areaId: 'Sector 4',
    groupSize: 1,
    notes: '',
    shelterId: location.state?.shelterId || '',
    shelterName: location.state?.shelterName || ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch("http://localhost:3000/add-victim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          age: formData.age,
          gender: formData.gender,
          medical: formData.medicalNeeds || "None",
          shelterId: Number(
            String(formData.shelterId).replace("shelter", "")
          )
        }),
      });

      alert(`Success! Request sent to ${formData.shelterName}`);
      navigate('/victim/view-shelter'); 
    } catch (err) {
      console.error("Submission error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col relative overflow-hidden">
      
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main className={`flex-1 transition-all duration-300 ease-in-out ${isOpen ? 'lg:pl-72' : 'pl-0'}`}>
        <div className="w-full max-w-7xl mx-auto p-8 md:p-12 pt-24 md:pt-28">
          
          <header className="mb-12">
            <h1 className="text-5xl font-black tracking-tighter text-slate-900 mb-2 uppercase">Request Assistance</h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px]">
                Target Shelter: <span className="text-teal-600">{formData.shelterName || "None Selected"}</span> ({formData.shelterId})
            </p>
          </header>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            <div className="lg:col-span-2 space-y-12">
              
              <section>
                <div className="flex items-center gap-4 mb-6">
                   <span className="text-xs font-black bg-teal-500 text-white h-6 w-6 rounded-lg flex items-center justify-center">01</span>
                   <h3 className="text-xs font-black uppercase tracking-widest text-teal-600 border-b border-slate-200 flex-1 pb-1">Personal Details (Victims Table)</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Full Name</label>
                    <input 
                        required 
                        type="text" 
                        placeholder="John Doe" 
                        className="w-full p-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-teal-500 outline-none shadow-sm font-medium" 
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Age</label>
                    <input 
                        required 
                        type="number" 
                        placeholder="e.g. 25" 
                        className="w-full p-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-teal-500 outline-none shadow-sm font-medium" 
                        onChange={(e) => setFormData({...formData, age: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Gender</label>
                    <select 
                        className="w-full p-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-teal-500 outline-none shadow-sm font-medium appearance-none"
                        onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                      <option>Prefer not to say</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Medical Needs / Alerts</label>
                    <input 
                        type="text" 
                        placeholder="e.g. Diabetes, Asthma, None" 
                        className="w-full p-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-teal-500 outline-none shadow-sm font-medium" 
                        onChange={(e) => setFormData({...formData, medicalNeeds: e.target.value})}
                    />
                  </div>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-4 mb-6">
                   <span className="text-xs font-black bg-teal-500 text-white h-6 w-6 rounded-lg flex items-center justify-center">02</span>
                   <h3 className="text-xs font-black uppercase tracking-widest text-teal-600 border-b border-slate-200 flex-1 pb-1">Location Context</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Current Area</label>
                    <select 
                        className="w-full p-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-teal-500 outline-none shadow-sm font-medium appearance-none"
                        onChange={(e) => setFormData({...formData, areaId: e.target.value})}
                    >
                      <option>North Block (Sector 4)</option>
                      <option>Downtown (Sector 1)</option>
                      <option>East Harbor (Sector 9)</option>
                      <option>West Industrial (Sector 2)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Group Size</label>
                    <input 
                        required 
                        type="number" 
                        min="1" 
                        placeholder="1" 
                        className="w-full p-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-teal-500 outline-none shadow-sm font-medium" 
                        onChange={(e) => setFormData({...formData, groupSize: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Additional Situation Notes</label>
                  <textarea 
                    required 
                    placeholder="Provide critical details for responders..." 
                    className="w-full p-5 bg-white border-2 border-slate-100 rounded-2xl focus:border-teal-500 outline-none shadow-sm h-32 font-medium resize-none" 
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  />
                </div>
              </section>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-12 space-y-6">
                <div className="bg-white border border-slate-200 p-10 rounded-[3rem] shadow-xl shadow-slate-200/50">
                  <h4 className="font-black text-2xl mb-4 tracking-tight text-slate-900">Finalize Signal</h4>
                  
                  <div className="mb-6 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                    <p className="text-[9px] font-black text-slate-400 uppercase mb-1">Assigned Shelter</p>
                    <p className="font-bold text-slate-800 uppercase">{formData.shelterName || "None Selected"}</p>
                    <p className="text-[10px] text-teal-600 font-mono mt-1">{formData.shelterId}</p>
                  </div>

                  <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium italic">
                    {formData.shelterId 
                        ? "You are requesting aid from this specific facility. Data will be transmitted immediately."
                        : "Error: No shelter selected. Please go back and select a shelter."
                    }
                  </p>
                  
                  <button 
                    type="submit"
                    disabled={loading || !formData.shelterId}
                    className={`w-full py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-xl ${
                      loading || !formData.shelterId
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' 
                      : 'bg-teal-500 text-white hover:bg-teal-600 shadow-teal-100 hover:shadow-teal-200 active:scale-95'
                    }`}
                  >
                    {loading ? 'Transmitting SOS...' : 'Confirm Request'}
                  </button>
                </div>
              </div>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}