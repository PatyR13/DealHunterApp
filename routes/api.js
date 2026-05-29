const express = require("express");
const router = express.Router();
const Deal = require("../models/Deal");

router.get("/deals", async (req, res) => {
  try {
    const deals = await Deal.find({}).sort({ dateAdded: -1 });
    res.json(deals);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

router.post("/deals", async (req, res) => {
  try {
    const { title, description, imageUrl, category } = req.body;

    if (!title || !description || !imageUrl || !category) {
      return res
        .status(400)
        .json({ error: "title, description, imageUrl and category are required" });
    }

    const deal = new Deal({ title, description, imageUrl, category, score: 0 });
    await deal.save();
    res.status(201).json(deal);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

router.get("/deals/:id", async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    if (!deal) {
      return res.status(404).json({ error: "Deal not found" });
    }
    res.json(deal);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

router.post("/deals/:id/vote", async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    if (!deal) {
      return res.status(404).json({ error: "Deal not found" });
    }

    const voteType = req.body.vote;
    if (voteType === "up") {
      deal.score += 1;
    } else if (voteType === "down") {
      deal.score -= 1;
    } else {
      return res.status(400).json({ error: "Invalid vote type" });
    }

    await deal.save();
    res.json(deal);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

module.exports = router;
