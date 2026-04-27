import express from "express";
import cors from "cors";
import { config } from "./src/config/index.js";
import clinicalRoutes from "./src/routes/clinical_routes.js";

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/", clinicalRoutes);

app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
});