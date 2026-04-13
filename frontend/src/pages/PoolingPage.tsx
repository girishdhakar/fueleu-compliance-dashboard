import React, { useEffect, useState } from "react";

export default function PoolingPage() {
  const [data, setData] = useState<any>(null);
  const [routesData, setRoutesData] = useState<any[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [poolResult, setPoolResult] = useState<any>(null);
  const [error, setError] = useState("");

useEffect(() => {
  fetch("http://localhost:3000/routes/compliance/adjusted-cb")
    .then(res => res.json())
    .then(data => {
      console.log(data); // 👈 ADD THIS
      setRoutesData(data);
    })
    .catch(err => console.error(err));
}, []);

  if (!routesData) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Pooling</h1>

      <h3 className="mb-2 font-semibold">Select Routes</h3>

      <div className="flex flex-wrap gap-2 mb-4">
        {routesData.map((r) => (
          <label key={r.id} className="flex items-center gap-1">
            <input
              type="checkbox"
              value={r.id}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelected([...selected, r.id]);
                } else {
                  setSelected(selected.filter(id => id !== r.id));
                }
              }}
            />
            {r.id}
          </label>
        ))}
      </div>

      <button
        onClick={async () => {
          setError("");

          const res = await fetch("http://localhost:3000/routes/pools", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ members: selected })
          });

          const data = await res.json();

          if (!res.ok) {
            setError(data.error);
            return;
          }

          setPoolResult(data);
        }}
        className="bg-blue-500 text-white px-4 py-2 rounded"
        >
        Create Pool
      </button>

      
      {error && <p className="text-red-600 mt-2">{error}</p>}

      {poolResult && (
        <div className="mt-6">
          <p>
            Pool Total: <b>{poolResult.total}</b>
          </p>

          <p>
            Status:{" "}
            <span className="text-green-600 font-semibold">
              {poolResult.poolStatus}
            </span>
          </p>

          <table className="w-full border mt-4 text-center">
            <thead>
              <tr>
                <th className="border p-2">ID</th>
                <th className="border p-2">Before</th>
                <th className="border p-2">After</th>
              </tr>
            </thead>

            <tbody>
              {poolResult.members.map((m: any) => (
                <tr key={m.id}>
                  <td className="border p-2">{m.id}</td>
                  <td className="border p-2">{m.before}</td>
                  <td className="border p-2">{m.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-8">
  <h3 className="font-semibold mb-2">All Routes</h3>

  <table className="w-full border border-gray-300 text-center">
    <thead className="bg-gray-200">
      <tr>
        <th className="p-2 border">ID</th>
        <th className="p-2 border">Fuel</th>
        <th className="p-2 border">Adjusted CB</th>
      </tr>
    </thead>

    <tbody>
      {routesData.map((r: any) => (
        <tr
          key={r.id}
          className={`border ${
            selected.includes(r.id) ? "bg-blue-100" : ""
          }`}
          >
          <td className="border p-2">{r.id}</td>
          <td className="border p-2">{r.fuelType}</td>
          <td className="border p-2">{r.adjustedCB}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>



      {/* 🔥 Summary
      <div className="mb-4">
        <p>
          Total Balance: <b>{data.totalBalance}</b>
        </p>

        <p>
          Pool Status:{" "}
          {data.poolStatus === "Compliant" ? (
            <span className="text-green-600 font-semibold">
              Compliant
            </span>
          ) : (
            <span className="text-red-600 font-semibold">
              Non-Compliant
            </span>
          )}
        </p>
      </div> */}

      {/* 🔥 Table */}
      {/* <div className="w-full bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full border border-gray-300 text-center">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Fuel</th>
              <th className="p-3 border">GHG</th>
              <th className="p-3 border">Balance</th>
              <th className="p-3 border">Status</th>
            </tr>
          </thead>

          <tbody>
            {data?.routes?.map((r: any) => (
              <tr
                key={r.id}
                className={`border ${
                  r.isBaseline ? "bg-yellow-100 font-semibold" : ""
                }`}
              >
              <td className="p-3 border">{r.id}</td>
              <td className="p-3 border">{r.fuelType}</td>
              <td className="p-3 border">{r.ghgIntensity}</td>
              <td className="p-3 border">{r.balance}</td>
              <td className="p-3 border">
                {r.status === "Credit" ? (
                  <span className="text-green-600">Credit</span>
                ) : (
                  <span className="text-red-600">Penalty</span>
                )}
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div> */}
    </div>
  );
}