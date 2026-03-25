import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function OrganizationSidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Resource Hub', path: '/org/resources', icon: '📦' },
    { name: 'Shelter Oversight', path: '/org/shelters', icon: '🏠' },
    { name: 'Affected Areas', path: '/org/areas', icon: '🗺️' },
  ];

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)} className="fixed top-6 left-6 z-50 p-3 bg-white border border-slate-200 rounded-xl shadow-lg">
        {isOpen ? <span className="text-xs font-black text-teal-600 px-1">✕</span> : <div className="space-y-1"><div className="w-4 h-0.5 bg-slate-900"></div><div className="w-4 h-0.5 bg-slate-900"></div><div className="w-2 h-0.5 bg-teal-500"></div></div>}
      </button>
      <div className={`fixed top-0 left-0 h-full w-72 bg-white border-r border-slate-200 z-40 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full p-8 pt-24">
          <div className="flex items-center gap-3 mb-12 px-2">
            <div className="h-8 w-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-black text-xs">O</div>
            <span className="font-black tracking-tighter text-xl text-slate-900 uppercase">Org Portal</span>
          </div>
          <nav className="space-y-2 flex-1">
            {menuItems.map((item) => (
              <Link key={item.path} to={item.path} className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${location.pathname === item.path ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:bg-slate-50'}`}>
                <span className="text-lg">{item.icon}</span>{item.name}
              </Link>
            ))}
          </nav>
          <button onClick={() => navigate('/')} className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-red-400 hover:bg-red-50 transition-all">🚪 Logout</button>
        </div>
      </div>
    </>
  );
}