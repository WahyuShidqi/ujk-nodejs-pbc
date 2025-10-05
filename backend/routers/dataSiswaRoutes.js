import {
  createSiswa,
  deleteSiswa,
  getDataSiswa,
  getDataSiswaById,
  updateSiswa,
} from "../controllers/dataSiswaControllers.js";
import express from "express";

const router = express.Router();

// Importing routes

router.get("/siswa", getDataSiswa);
router.get("/siswa/:id", getDataSiswaById);
router.post("/siswa", createSiswa);
router.put("/siswa/:id", updateSiswa);
router.delete("/siswa/:id", deleteSiswa);

export default router;
