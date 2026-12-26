const express = require("express");
const requireAuth = require("../middleware/requireAuth");
const { schedules } = require("../store");

const router = express.Router();
router.use(requireAuth);

router.get("/", (req, res) => {
  const mine = schedules.filter((item) => item.userId === req.user.id);
  res.json({ schedules: mine });
});

router.post("/", (req, res) => {
  const title = String(req.body.title || "").trim();
  const date = String(req.body.date || "").trim();

  if (!title || !date) {
    return res.status(400).json({ error: "title and date are required" });
  }

  const item = {
    id: schedules.length + 1,
    userId: req.user.id,
    title,
    date,
    createdAt: new Date().toISOString()
  };
  schedules.push(item);
  res.status(201).json({ schedule: item });
});

module.exports = router;
