import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const VictimLogin = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Navigates to the functional sub-route we set up in App.jsx
    navigate('/victim/view-shelter');
  };

  return (
    <div className="min-h-screen w-full bg-white flex font-sans overflow-hidden">
      {/* LEFT: Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 md:p-16 lg:p-24">
        <div className="max-w-md w-full mx-auto">
          {/* Back to Home Logo */}
          <Link to="/" className="mb-12 flex items-center gap-3">
            <div className="h-10 w-10 bg-teal-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-teal-200">X</div>
            <span className="font-black tracking-tighter text-2xl text-slate-900">Disaster X</span>
          </Link>

          <header className="mb-10">
            <h1 className="text-4xl font-black text-slate-900 mb-3">Survivor Access</h1>
            <p className="text-slate-500 font-medium">Log in to request rescue or track medical aid.</p>
          </header>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Registered Name</label>
              <input 
                required
                type="text" 
                placeholder="Enter name" 
                className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-teal-500/20 focus:bg-white outline-none rounded-2xl transition-all font-medium text-slate-700" 
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Access Pin</label>
              <input 
                required
                type="password" 
                placeholder="••••" 
                maxLength={4}
                className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-teal-500/20 focus:bg-white outline-none rounded-2xl transition-all font-medium text-slate-700" 
              />
            </div>
            <button 
              type="submit"
              className="w-full py-4 bg-red-500 hover:bg-red-600 text-white font-black rounded-2xl shadow-xl shadow-red-100 transition-all active:scale-[0.98] mt-4 uppercase tracking-widest text-xs"
            >
              Request Emergency Aid
            </button>
          </form>
        </div>
      </div>

      {/* RIGHT: Card Thingy */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center p-12">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-[120px]" />
        <div className="relative z-10 w-full max-w-sm bg-white/5 border border-white/10 backdrop-blur-xl rounded-[3rem] p-10 shadow-2xl">
          <div className="text-6xl mb-8">🆘</div>
          <h2 className="text-3xl font-black text-white mb-4 leading-tight">Help is Coming.</h2>
          <p className="text-red-100/60 leading-relaxed font-medium mb-8">Your safety is our priority. Track your assigned rescue team in real-time.</p>
          <div className="flex gap-2 text-center items-center">
            <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            <p className="text-[10px] text-red-400 font-bold uppercase tracking-widest">Emergency GPS Link Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VictimLogin;