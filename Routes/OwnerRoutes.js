const express = require("express");
const router = express.Router();

const {
  registerOwner,
  loginOwner,
  updateOwner,
  deleteOwner
} = require("../controllers/OwnerController");

router.post("/", registerOwner);
router.post("/", loginOwner);
router.put("/:ownerId", updateOwner);
router.delete("/:ownerId", deleteOwner);

module.exports = router;