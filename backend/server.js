import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import dataSiswaRoutes from "./routers/dataSiswaRoutes.js";

const app = express();
dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());

// Routes

app.use(dataSiswaRoutes);

// Port configuration
const PORT = process.env.PORT || 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
