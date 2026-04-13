import React, { useEffect, useState } from "react";

export default function RoutesPage() {
  const [routes, setRoutes] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  // 🔥 Filters
  const [vesselFilter, setVesselFilter] = useState("");
  const [fuelFilter, setFuelFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const currentBaseline = routes.find((r) => r.isBaseline);

  // 🔥 Fetch routes
  const fetchRoutes = () => {
    fetch("http://localhost:3000/routes")
      .then((res) => res.json())
      .then((data) => setRoutes(data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchRoutes();
  }, []);

  // 🔥 Set baseline
  const setBaseline = async (id: string) => {
    await fetch(`http://localhost:3000/routes/${id}/baseline`, {
      method: "POST",
    });

    setMessage("✅ Baseline set successfully!");
    fetchRoutes();
  };

  // 🔥 KPI Calculations
  const totalRoutes = routes.length;

  const avgGHG =
    routes.length > 0
      ? routes.reduce((sum, r) => sum + r.ghgIntensity, 0) / routes.length
      : 0;

  const compliantCount = routes.filter(
    (r) => r.ghgIntensity <= 89.3368
  ).length;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Routes Dashboard</h1>
      {currentBaseline && (
      <p className="mb-4 text-blue-700 font-medium">
        Current Baseline: <b>{currentBaseline.id}</b> ({currentBaseline.fuelType})
      </p>
      )}

      {/* ✅ KPI CARDS */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-gray-500">Total Routes</h3>
          <p className="text-2xl font-bold">{totalRoutes}</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-gray-500">Avg GHG</h3>
          <p className="text-2xl font-bold">{avgGHG.toFixed(2)}</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="text-gray-500">Compliant Routes</h3>
          <p className="text-2xl font-bold">{compliantCount}</p>
        </div>
      </div>

      {/* ✅ Message */}
      {message && (
        <p className="text-green-600 mb-4">{message}</p>
      )}

      {/* 🔥 Filters */}
      <div className="flex gap-4 mb-6">
        <input
          className="border p-2 rounded"
          placeholder="Vessel"
          value={vesselFilter}
          onChange={(e) => setVesselFilter(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Fuel"
          value={fuelFilter}
          onChange={(e) => setFuelFilter(e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Year"
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
        />
      </div>

      {/* 🔥 TABLE */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Vessel</th>
              <th className="p-3">Fuel</th>
              <th className="p-3">Year</th>
              <th className="p-3">GHG</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {routes
              .filter(
                (r) =>
                  (vesselFilter === "" ||
                    r.vesselType
                      .toLowerCase()
                      .includes(vesselFilter.toLowerCase())) &&
                  (fuelFilter === "" ||
                    r.fuelType
                      .toLowerCase()
                      .includes(fuelFilter.toLowerCase())) &&
                  (yearFilter === "" ||
                    r.year.toString().includes(yearFilter))
              )
              .map((r) => (
                <tr
                  key={r.id}
                  className={`border-t hover:bg-gray-50 ${
                    r.isBaseline ? "bg-yellow-100" : ""
                  }`}
                >
                  <td className="p-3">{r.id}</td>

                  <td className="p-3">{r.vesselType}</td>

                  {/* 🔥 Fuel Badge */}
                  <td className="p-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded">
                      {r.fuelType}
                    </span>
                  </td>

                  <td className="p-3">{r.year}</td>

                  {/* 🔥 Color-coded GHG */}
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 rounded ${
                        r.ghgIntensity <= 89.3368
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {r.ghgIntensity}
                    </span>
                  </td>

                  {/* 🔥 Button */}
                  <td className="p-3">
                    <button
                      disabled={r.isBaseline}
                      onClick={() => setBaseline(r.id)}
                      className={`px-3 py-1 rounded text-white ${
                        r.isBaseline
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-blue-500 hover:bg-blue-600"
                      }`}
                    >
                      {r.isBaseline ? "Baseline" : "Set Baseline"}
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}