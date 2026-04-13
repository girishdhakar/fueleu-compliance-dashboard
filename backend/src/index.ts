import express from "express";
import cors from "cors";
import { routesRouter } from "./adapters/inbound/http/routes.routes";

const app = express();   // ✅ FIRST create app

app.use(cors());
app.use(express.json());

app.use("/routes", routesRouter);  // ✅ THEN use it

app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});