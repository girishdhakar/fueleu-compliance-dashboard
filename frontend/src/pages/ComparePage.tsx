import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

export default function ComparePage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:3000/routes/comparison")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <p>Loading...</p>;

return (
  <div className="p-6">
    <h1 className="text-2xl font-bold mb-2">Compare Routes</h1>

    <p className="mb-4">
      Baseline: <b>{data.baseline.id}</b> ({data.baseline.fuelType})
    </p>

    <div className="w-full bg-white shadow rounded-lg overflow-hidden">
      <table className="w-full border border-gray-300 text-center">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3 border">ID</th>
            <th className="p-3 border">Fuel</th>
            <th className="p-3 border">GHG</th>
            <th className="p-3 border">% Difference</th>
            <th className="p-3 border">Status</th>
          </tr>
        </thead>

        <tbody>
          {data.comparisons.map((r: any) => (
              <tr
                key={r.id}
                className={`border ${
                  r.isBaseline ? "bg-yellow-100 font-semibold" : ""
                }`}
              >
              <td className="p-3 border">{r.id}</td>

              {/* 🔥 Fuel Added */}
              <td className="p-3 border">{r.fuelType}</td>

              <td className="p-3 border">{r.ghgIntensity}</td>

              <td className="p-3 border">{r.percentDiff}%</td>

              {/* 🔥 Status Text */}
              <td className="p-3 border">
                {r.compliant ? (
                  <span className="text-green-600 font-semibold">
                    Compliant
                  </span>
                ) : (
                  <span className="text-red-600 font-semibold">
                    Non-Compliant
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="mt-10">
        <h2 className="text-xl font-bold mb-4">
            GHG Comparison Chart
        </h2>

        <div className="bg-white p-4 rounded shadow">
            <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data.comparisons}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="id" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="ghgIntensity" fill="#3b82f6" />
            </BarChart>
            </ResponsiveContainer>
        </div>
    </div>

  </div>

  
);

}