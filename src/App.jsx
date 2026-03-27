import React from "react";
import { Routes, Route, Link, Navigate, Outlet } from "react-router-dom";

// Auth Screens
import OrganizationLogin from "./screens/organization/organizationLogin";
import VictimLogin from "./screens/victim/victimLogin";
import ShelterLogin from "./screens/shelter/shelterLogin";

// --- 👤 Victim Screens ---
import RequestHelp from "./screens/victim/requestHelp";
import ViewShelter from "./screens/victim/viewShelter";

// --- 🏠 Shelter Screens ---
import ManageVictims from "./screens/shelter/manageVictims";
import ShelterResources from "./screens/shelter/shelterResources";

// --- 🏢 Organization Screens ---
import ResourceOverview from "./screens/organization/resourceOverview";
import ShelterOverview from "./screens/organization/shelterOverview";
import AreaWorkList from "./screens/organization/areaWorkList";
import DisasterViewing from "./screens/organization/disasterViewing";

// Layout Wrapper 
const RoleLayout = () => (
  <div className="min-h-screen bg-slate-50">
    <Outlet />
  </div>
);

function RoleSelection() {
  const roles = [
    { 
      title: "Organization", 
      path: "/organizationLogin", 
      icon: "🏢", 
      desc: "Manage global resources, shelter oversight, and area deployment.", 
      btnText: "Organization Login" 
    },
    { 
      title: "Victim", 
      path: "/victimLogin", 
      icon: "🆘", 
      desc: "Request rescue, medical aid, or register for emergency shelter.", 
      btnText: "Get Emergency Help" 
    },
    { 
      title: "Shelter", 
      path: "/shelterLogin", 
      icon: "🏠", 
      desc: "Manage facility intake, survivor records, and local inventory.", 
      btnText: "Shelter Management" 
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col items-center">
      {/* Header Section */}
      <section className="flex flex-col items-center justify-center pt-20 pb-12 px-6 text-center">
        <div className="mb-6 h-20 w-20 bg-teal-500 rounded-3xl flex items-center justify-center text-white shadow-lg shadow-teal-200">
           <span className="text-4xl font-bold">X</span>
        </div>
        <h1 className="text-6xl font-black tracking-tighter mb-4">
          Disaster <span className="text-teal-500">X</span>
        </h1>
        <p className="text-slate-400 font-bold uppercase tracking-[0.4em] text-[10px]">
          Emergency Response Network
        </p>
      </section>

      {/* Role Cards Section */}
      <section className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
        {roles.map((role) => (
          <div key={role.title} className="group bg-white p-10 rounded-[3rem] border-2 border-transparent shadow-sm hover:shadow-2xl hover:border-teal-500/20 hover:-translate-y-2 transition-all duration-500 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6 text-3xl group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
              {role.icon}
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-3">{role.title}</h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">{role.desc}</p>
            <Link to={role.path} className="w-full py-4 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-2xl transition-colors shadow-md shadow-teal-100 text-center">
              {role.btnText}
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* 1. LANDING / ROLE SELECTION */}
      <Route path="/" element={<RoleSelection />} />

      {/* 2. AUTHENTICATION ROUTES */}
      <Route path="/organizationLogin" element={<OrganizationLogin />} />
      <Route path="/victimLogin" element={<VictimLogin />} />
      <Route path="/shelterLogin" element={<ShelterLogin />} />

      {/* 3. VICTIM PORTAL ROUTES */}
      <Route path="/victim" element={<RoleLayout />}>
        <Route index element={<Navigate to="request-help" />} />
        <Route path="request-help" element={<RequestHelp />} />
        <Route path="view-shelter" element={<ViewShelter />} />
      </Route>

      {/* 4. SHELTER ADMIN PORTAL ROUTES */}
      <Route path="/shelter" element={<RoleLayout />}>
        <Route index element={<Navigate to="manage" />} />
        <Route path="manage" element={<ManageVictims />} />
        <Route path="resources" element={<ShelterResources />} />
      </Route>

      {/* 5. ORGANIZATION LOGISTICS ROUTES */}
      <Route path="/org" element={<RoleLayout />}>
        <Route index element={<Navigate to="resources" />} />
        <Route path="resources" element={<ResourceOverview />} />
        <Route path="shelters" element={<ShelterOverview />} />
        <Route path="areas" element={<AreaWorkList />} />
        <Route path="disasters" element={<DisasterViewing />} />
      </Route>

      {/* FALLBACK / 404 */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}