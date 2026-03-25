import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function ShelterSidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Victim Intake', path: '/shelter/manage', icon: '📋' },
    // Updated path to /shelter/resources to match your App.jsx
    { name: 'Shelter Resources', path: '/shelter/resources', icon: '📦' },
  ];

  return (
    <>
      {/* HAMBURGER BUTTON */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-50 p-3 bg-white border border-slate-200 rounded-xl shadow-lg hover:bg-slate-50 transition-all active:scale-90"
      >
        {isOpen ? (
          <span className="text-xs font-black text-teal-600 px-1 text-center block w-4">✕</span>
        ) : (
          <div className="space-y-1">
            <div className="w-4 h-0.5 bg-slate-900"></div>
            <div className="w-4 h-0.5 bg-slate-900"></div>
            <div className="w-2 h-0.5 bg-teal-500"></div>
          </div>
        )}
      </button>

      {/* SIDEBAR PANEL */}
      <div className={`fixed top-0 left-0 h-full w-72 bg-white border-r border-slate-200 z-40 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full p-8 pt-24">
          
          {/* LOGO AREA */}
          <div className="flex items-center gap-3 mb-12 px-2">
            <div className="h-8 w-8 bg-teal-500 rounded-lg flex items-center justify-center text-white font-black text-xs shadow-lg shadow-teal-100">X</div>
            <span className="font-black tracking-tighter text-xl text-slate-900 uppercase">Shelter Hub</span>
          </div>

          {/* NAVIGATION */}
          <nav className="space-y-2 flex-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${
                  location.pathname === item.path 
                  ? 'bg-teal-500 text-white shadow-xl shadow-teal-100' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </Link>
            ))}
          </nav>

          {/* LOGOUT */}
          <div className="pt-6 border-t border-slate-100">
            <button 
              onClick={() => navigate('/')} 
              className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
            >
              <span>🚪</span> Logout
            </button>
          </div>
        </div>
      </div>

      {/* OVERLAY (Closes sidebar on mobile when clicking outside) */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-slate-900/10 backdrop-blur-sm z-30 lg:hidden"
        />
      )}
    </>
  );
}