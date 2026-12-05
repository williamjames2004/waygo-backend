const express = require("express");
const router = express.Router();

const {
  createBus,
  getBuses,
  getBusById,
  getBusesByOwnerId,
  getBusByDriverId,
  updateBus,
  deleteBus
} = require("../controllers/busController");

router.post("/", createBus);
router.get("/", getBuses);
router.get("/:busId", getBusById);
router.get("/owner/:ownerId", getBusesByOwnerId);
router.get("/driver/:driverId", getBusByDriverId);
router.put("/:busId", updateBus);
router.delete("/:busId", deleteBus);

module.exports = router;