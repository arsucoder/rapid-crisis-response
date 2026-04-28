const express = require("express");
const upload = require("../middleware/uploadMiddleware");
const { protect } = require("../middleware/authMiddleware");
const {
  createIncident,
  getAllIncidents,
  getIncidentById,
  updateIncident,
  deleteIncident,
} = require("../controllers/incidentController");

const router = express.Router();

router.get("/", protect, getAllIncidents);
router.get("/:id", protect, getIncidentById);
router.post("/", protect, upload.single("image"), createIncident);
router.put("/:id", protect, upload.single("image"), updateIncident);
router.delete("/:id", protect, deleteIncident);

module.exports = router;
