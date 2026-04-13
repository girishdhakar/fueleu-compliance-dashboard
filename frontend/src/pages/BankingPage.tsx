import React, { useEffect, useState } from "react";

export default function BankingPage() {
  const [data, setData] = useState<any>(null);
  const [cb, setCb] = useState(0);
  const [message, setMessage] = useState("");
  const [kpi, setKpi] = useState<any>(null);

  const fetchCB = async () => {
    const res = await fetch("http://localhost:3000/routes/compliance/cb");
    const data = await res.json();
    setCb(data.cb);
  };

  useEffect(() => {
    fetch("http://localhost:3000/routes/banking")
      .then(res => res.json())
      .then(setData);

    fetchCB();
  }, []);

  const handleBank = async () => {
    const res = await fetch("http://localhost:3000/routes/banking/bank", {
      method: "POST",
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.error);
      return;
    }

    setKpi(data);
    setMessage("Banking successful");
    fetchCB();
  };

  const handleApply = async () => {
    const res = await fetch("http://localhost:3000/routes/banking/apply", {
      method: "POST",
    });

    const data = await res.json();

    if (!res.ok) {
      setMessage(data.error);
      return;
    }

    setKpi(data);
    setMessage("Applied successfully");
    fetchCB();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Banking</h1>
        <p className="mb-4">
            Baseline: <b>{data?.baseline?.id}</b> ({data?.baseline?.fuelType})
        </p>

      <div className="mb-4">
        <p>
          Compliance Balance: <b>{cb.toFixed(2)}</b>
        </p>

        <div className="flex gap-4 mt-2">
          <button
            onClick={handleBank}
            disabled={cb > 0}
            className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-300"
          >
            Bank
          </button>

          <button
            onClick={handleApply}
            disabled={cb <= 0}
            className="bg-green-500 text-white px-4 py-2 rounded disabled:bg-gray-300"
          >
            Apply
          </button>
        </div>

        {message && (
          <p className="mt-2 text-blue-600 font-medium">{message}</p>
        )}
      </div>

      {kpi && (
      <div className="mt-4 p-4 bg-gray-100 rounded">
        <p>
          CB Before: <b>{kpi.cb_before}</b>
        </p>
        <p>
          Applied: <b>{kpi.applied}</b>
        </p>
        <p>
          CB After: <b>{kpi.cb_after}</b>
        </p>
      </div>
    )}

      <div className="w-full bg-white shadow rounded-lg overflow-hidden">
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
            {data?.data.map((r: any) => (
                <tr
                  key={r.id}
                  className={`border ${
                    r.isBaseline ? "bg-yellow-100 font-semibold" : ""
                  }`}
                >
                <td className="p-3 border">{r.id}</td>
                <td className="p-3 border">{r.fuelType}</td>
                <td className="p-3 border">{r.ghgIntensity}</td>

                {/* 🔥 Balance */}
                <td className="p-3 border">{r.balance}</td>

                {/* 🔥 Status */}
                <td className="p-3 border">
                  {r.status === "Credit" ? (
                    <span className="text-green-600 font-semibold">
                      Credit
                    </span>
                  ) : (
                    <span className="text-red-600 font-semibold">
                      Penalty
                    </span>
                  )}
                </td>
              </tr>
              
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}