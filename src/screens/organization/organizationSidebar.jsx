import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function OrganizationSidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Resource Hub', path: '/org/resources', icon: '📦' },
    { name: 'Shelter Oversight', path: '/org/shelters', icon: '🏠' },
    { name: 'Affected Areas', path: '/org/areas', icon: '🗺️' },
    { name: 'Disaster Alerts', path: '/org/disasters', icon: '🚨' }, // 👈 New Disaster Viewing Item
  ];

  return (
    <>
      {/* HAMBURGER TOGGLE */}
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="fixed top-6 left-6 z-50 p-4 bg-white border border-slate-200 rounded-2xl shadow-xl transition-all active:scale-90 hover:border-teal-400"
      >
        {isOpen ? (
          <span className="text-xs font-black text-teal-600 px-1">✕</span>
        ) : (
          <div className="space-y-1">
            <div className="w-5 h-0.5 bg-slate-900 rounded-full"></div>
            <div className="w-5 h-0.5 bg-slate-900 rounded-full"></div>
            <div className="w-3 h-0.5 bg-teal-500 rounded-full"></div>
          </div>
        )}
      </button>

      {/* SIDEBAR BODY */}
      <div className={`fixed top-0 left-0 h-full w-72 bg-white border-r border-slate-100 z-40 transform transition-all duration-500 ease-in-out shadow-2xl shadow-slate-200/50 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full p-8 pt-28">
          
          {/* BRANDING */}
          <div className="flex items-center gap-4 mb-14 px-2">
            <div className="h-10 w-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-lg shadow-slate-200">HQ</div>
            <div>
              <span className="font-black tracking-tighter text-xl text-slate-900 uppercase block leading-none">Command</span>
              <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">Org Portal</span>
            </div>
          </div>

          {/* NAVIGATION */}
          <nav className="space-y-3 flex-1">
            {menuItems.map((item) => (
              <Link 
                key={item.path} 
                to={item.path} 
                className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 ${
                  location.pathname === item.path 
                  ? 'bg-slate-900 text-white shadow-2xl shadow-slate-400/20 translate-x-2' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                }`}
              >
                <span className={`text-xl transition-transform duration-300 ${location.pathname === item.path ? 'scale-110' : 'group-hover:scale-110'}`}>
                  {item.icon}
                </span>
                {item.name}
              </Link>
            ))}
          </nav>

          {/* FOOTER ACTION */}
          <div className="pt-8 border-t border-slate-50">
            <button 
              onClick={() => navigate('/')} 
              className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-red-400 hover:bg-red-50 hover:text-red-600 transition-all active:scale-95"
            >
              🚪 Terminate Session
            </button>
          </div>
        </div>
      </div>

      {/* OVERLAY (Close sidebar when clicking outside) */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)} 
          className="fixed inset-0 bg-slate-900/10 backdrop-blur-[2px] z-30 lg:hidden"
        />
      )}
    </>
  );
}