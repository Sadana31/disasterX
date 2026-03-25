import React, { useState, useEffect } from "react";
import OrganizationSidebar from "./organizationSidebar";

export default function ShelterOverview() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [shelters, setShelters] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    capacity: "",
    occupancy: 0,
    areaId: "",
  });

  useEffect(() => {
    fetchShelters();
  }, []);

  const fetchShelters = async () => {
    try {
      const res = await fetch("http://localhost:3000/shelters");
      const data = await res.json();

      const formatted = data.map((s) => ({
        id: s.SHELTERID,
        name: s.SHELTERNAME,
        location: s.LOCATION,
        capacity: s.CAPACITY,
        occupancy: s.OCCUPANCY,
        areaID: s.AREAID,
      }));

      setShelters(formatted);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddShelter = async (e) => {
    e.preventDefault();

    try {
      await fetch("http://localhost:3000/add-shelter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      setIsModalOpen(false);
      fetchShelters();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900">
      <OrganizationSidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main className={`flex-1 p-8 md:p-12 pt-28 ${isOpen ? "lg:pl-80" : "pl-4 md:pl-24"}`}>

        <div className="flex justify-between mb-12">
          <h1 className="text-5xl font-black uppercase">Shelter Oversight</h1>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-slate-900 text-white px-6 py-3 rounded-xl"
          >
            + Add Shelter
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {shelters.map((s) => {
            const rate = Math.round((s.occupancy / s.capacity) * 100);

            return (
              <div key={s.id} className="bg-white p-8 rounded-3xl shadow">
                <p className="text-xs text-gray-400">{s.id}</p>
                <h2 className="text-2xl font-bold">{s.name}</h2>
                <p className="text-sm text-gray-500">{s.location}</p>

                <p className="mt-4 font-bold">
                  {s.occupancy} / {s.capacity} ({rate}%)
                </p>

                <div className="h-2 bg-gray-200 rounded mt-2">
                  <div
                    className="h-full bg-teal-500"
                    style={{ width: `${rate}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70">
          <form
            onSubmit={handleAddShelter}
            className="bg-white p-8 rounded-3xl space-y-4"
          >
            <input
              placeholder="Name"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="border p-3 w-full"
            />

            <input
              placeholder="Location"
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
              className="border p-3 w-full"
            />

            <input
              type="number"
              placeholder="Capacity"
              onChange={(e) =>
                setFormData({ ...formData, capacity: e.target.value })
              }
              className="border p-3 w-full"
            />

            <input
              type="number"
              placeholder="Occupancy"
              onChange={(e) =>
                setFormData({ ...formData, occupancy: e.target.value })
              }
              className="border p-3 w-full"
            />

            <input
              placeholder="Area ID"
              onChange={(e) =>
                setFormData({ ...formData, areaId: e.target.value })
              }
              className="border p-3 w-full"
            />

            <button className="bg-black text-white px-4 py-2 rounded">
              Submit
            </button>
          </form>
        </div>
      )}
    </div>
  );
}