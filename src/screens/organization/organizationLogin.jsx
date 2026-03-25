import React from 'react';
import { useNavigate, Link } from 'react-router-dom'; // 1. Import useNavigate

const organizationLogin = () => {
  const navigate = useNavigate(); // 2. Initialize the hook

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd check the name/password here
    // For the Prof, we just push them to the next functional screen 😤🔥
    navigate('/org/shelters'); 
  };

  return (
    <div className="min-h-screen w-full bg-white flex font-sans overflow-hidden">
      {/* LEFT: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-16 lg:p-24">
        <div className="max-w-md w-full mx-auto">
          {/* 3. Wrap Logo in Link to go back home easily */}
          <Link to="/" className="mb-12 flex items-center gap-3 cursor-pointer">
            <div className="h-10 w-10 bg-teal-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-teal-200">X</div>
            <span className="font-black tracking-tighter text-2xl text-slate-900">Disaster X</span>
          </Link>

          <header className="mb-10">
            <h1 className="text-4xl font-black text-slate-900 mb-3">organization Login</h1>
            <p className="text-slate-500 font-medium">Ready to deploy? Access your deployment dashboard.</p>
          </header>

          {/* 4. Add handleSubmit to the form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Full Name</label>
              <input 
                required
                type="text" 
                placeholder="Enter name" 
                className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-teal-500/20 focus:bg-white outline-none rounded-2xl transition-all font-medium text-slate-700" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">organization ID Password</label>
              <input 
                required
                type="password" 
                placeholder="••••••••" 
                className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-teal-500/20 focus:bg-white outline-none rounded-2xl transition-all font-medium text-slate-700" 
              />
            </div>
            <button 
              type="submit"
              className="w-full py-4 bg-teal-500 hover:bg-teal-600 text-white font-black rounded-2xl shadow-xl shadow-teal-100 transition-all active:scale-[0.98] mt-4 uppercase tracking-widest text-xs"
            >
              Login to Portal
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT: Card Thingy */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center p-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/20 rounded-full blur-[120px]" />
        <div className="relative z-10 w-full max-w-sm bg-white/5 border border-white/10 backdrop-blur-xl rounded-[3rem] p-10 shadow-2xl">
          <div className="text-6xl mb-8">👤</div>
          <h2 className="text-3xl font-black text-white mb-4 leading-tight">Be the Change.</h2>
          <p className="text-teal-100/60 leading-relaxed font-medium mb-8">Join thousands of responders providing aid in real-time across active crisis zones.</p>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-teal-400 w-3/4 rounded-full" />
          </div>
          <p className="text-[10px] text-teal-400/50 mt-4 font-bold uppercase tracking-widest">Active Responders: 12,402</p>
        </div>
      </div>
    </div>
  );
};

export default organizationLogin;