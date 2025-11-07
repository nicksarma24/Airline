const express = require("express");

const router = express.Router();

const { InfoController } = require("../../controllers");

// router.get("/info", (req, res) => {
//   return res.json({ message: "API v1 is working fine" });
// });

router.get("/info", InfoController.info);

module.exports = router;
