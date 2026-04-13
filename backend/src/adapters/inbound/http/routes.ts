import express from "express";
let complianceBalance = 0;

export const routesRouter = express.Router();

const routes = [
  {
    id: "R001",
    vesselType: "Container",
    fuelType: "HFO",
    year: 2024,
    ghgIntensity: 91,
    isBaseline: true
  },
  {
    id: "R002",
    vesselType: "BulkCarrier",
    fuelType: "LNG",
    year: 2024,
    ghgIntensity: 88,
    isBaseline: false
  },
  {
    id: "R003",
    vesselType: "Tanker",
    fuelType: "MDO",
    year: 2024,
    ghgIntensity: 95,
    isBaseline: false
  },
  {
    id: "R004",
    vesselType: "Container",
    fuelType: "Methanol",
    year: 2024,
    ghgIntensity: 82,
    isBaseline: false
  },
  {
    id: "R005",
    vesselType: "BulkCarrier",
    fuelType: "Ammonia",
    year: 2024,
    ghgIntensity: 75,
    isBaseline: false
  },
  {
    id: "R006",
    vesselType: "RoRo",
    fuelType: "LNG",
    year: 2024,
    ghgIntensity: 89,
    isBaseline: false
  },
  {
    id: "R007",
    vesselType: "Cruise",
    fuelType: "HFO",
    year: 2024,
    ghgIntensity: 102,
    isBaseline: false
  }
];

routesRouter.get("/", (req, res) => {
  res.json(routes);
});

routesRouter.post("/:id/baseline", (req, res) => {
  routes.forEach(r => {
    r.isBaseline = r.id === req.params.id;
  });

  res.json({ message: "Baseline updated" });
});

routesRouter.get("/comparison", (req, res) => {
  const baseline = routes.find(r => r.isBaseline);

  if (!baseline) {
    return res.status(400).json({ error: "No baseline set" });
  }

  const result = routes.map(r => {
    const percentDiff = ((r.ghgIntensity / baseline.ghgIntensity) - 1) * 100;

    return {
      ...r,
      percentDiff: percentDiff.toFixed(2),
      compliant: r.ghgIntensity <= 89.3368,
      isBaseline: r.isBaseline
    };
  });

  res.json({
    baseline,
    comparisons: result
  });
});

routesRouter.get("/banking", (req, res) => {
  const target = 89.3368;

  const baseline = routes.find(r => r.isBaseline);

  const result = routes.map((r) => {
    const diff = target - r.ghgIntensity;

    return {
      id: r.id,
      fuelType: r.fuelType,
      ghgIntensity: r.ghgIntensity,
      balance: diff.toFixed(2),
      status: diff >= 0 ? "Credit" : "Penalty",
      isBaseline: r.isBaseline
    };
  });

  res.json({
    baseline,
    data: result
  });
});

routesRouter.get("/pooling", (req, res) => {
  const target = 89.3368;

  let totalBalance = 0;

  const details = routes.map((r) => {
    const diff = target - r.ghgIntensity;
    totalBalance += diff;

    return {
      id: r.id,
      fuelType: r.fuelType,
      ghgIntensity: r.ghgIntensity,
      balance: diff.toFixed(2),
      status: diff >= 0 ? "Credit" : "Penalty",
      isBaseline: r.isBaseline
    };
  });

  res.json({
    totalBalance: totalBalance.toFixed(2),
    poolStatus: totalBalance >= 0 ? "Compliant" : "Non-Compliant",
    routes: details
  });
});

routesRouter.get("/compliance/cb", (req, res) => {
  res.json({
    cb: complianceBalance
  });
});

routesRouter.post("/banking/bank", (req, res) => {
  const target = 89.3368;

  let cb = 0;

  routes.forEach((r) => {
    const diff = target - r.ghgIntensity;
    if (diff > 0) cb += diff;
  });

  if (cb <= 0) {
    return res.status(400).json({
      error: "No positive balance to bank"
    });
  }

  complianceBalance += cb;

  res.json({
    cb_before: (complianceBalance - cb).toFixed(2),
    applied: cb.toFixed(2),
    cb_after: complianceBalance.toFixed(2)
  });
});

routesRouter.post("/banking/apply", (req, res) => {
  const target = 89.3368;

  let deficit = 0;

  routes.forEach((r) => {
    const diff = target - r.ghgIntensity;
    if (diff < 0) deficit += Math.abs(diff);
  });

  if (complianceBalance <= 0) {
    return res.status(400).json({
      error: "No banked balance available"
    });
  }

  const applied = Math.min(deficit, complianceBalance);
  const before = complianceBalance;

  complianceBalance -= applied;

  res.json({
    cb_before: before.toFixed(2),
    applied: applied.toFixed(2),
    cb_after: complianceBalance.toFixed(2)
  });
});

routesRouter.get("/compliance/adjusted-cb", (req, res) => {
  const target = 89.3368;

  const result = routes.map((r) => {
    const adjustedCB = target - r.ghgIntensity;

    return {
      id: r.id,
      fuelType: r.fuelType,
      ghgIntensity: r.ghgIntensity,
      adjustedCB: adjustedCB.toFixed(2)
    };
  });

  res.json(result);
});

routesRouter.post("/pools", (req, res) => {
  const { members } = req.body; // array of route IDs
  const target = 89.3368;

  let total = 0;

  const pool = routes
    .filter((r) => members.includes(r.id))
    .map((r) => {
      const before = target - r.ghgIntensity;
      total += before;

      return {
        id: r.id,
        before: before,
        after: before // will adjust later
      };
    });

  // ❌ Rule 1: Sum must be >= 0
  if (total < 0) {
    return res.status(400).json({
      error: "Pool invalid: total balance negative"
    });
  }

  // ✔ distribute evenly (simple logic)
  const share = total / pool.length;

  pool.forEach((p) => {
    p.after = share;
  });

  res.json({
    total: total.toFixed(2),
    poolStatus: "Compliant",
    members: pool.map(p => ({
      ...p,
      before: p.before.toFixed(2),
      after: p.after.toFixed(2)
    }))
  });
});
