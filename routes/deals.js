const express = require("express");
const router = express.Router();
const Deal = require("../models/Deal");
const Tip = require("../models/Tip");

// GET API endpoint - return JSON
router.get("/api/all", async (req, res) => {
  try {
    const deals = await Deal.find({});
    res.json(deals);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});

// GET All Deals with Fetch API
router.get("/all", async (req, res) => {
  res.render("deals/all", {
    title: "All Deals (Fetch API)",
    layout: "./layouts/layout",
  });
});

// GET All Deals
router.get("/", async (req, res) => {
  try {
    const deals = await Deal.find({});
    res.render("deals/index", {
      title: "Deals",
      deals,
      layout: "./layouts/layout",
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// GET New Deal Form
router.get("/new", async (req, res) => {
  try {
    const prefill = {
      title: req.query.title || "",
      description: req.query.description || "",
      imageUrl: req.query.imageUrl || "",
      category: req.query.category || "",
      tipId: req.query.tipId || "",
    };

    res.render("deals/new", {
      title: "Add New Deal",
      layout: "./layouts/layout",
      prefill,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// POST Create New Deal
router.post("/", async (req, res) => {
  try {
    const { title, description, imageUrl, category, tipId } = req.body;

    const newDeal = new Deal({
      title,
      description,
      imageUrl,
      category,
      score: 0,
    });

    await newDeal.save();

    if (tipId) {
      await Tip.findByIdAndUpdate(tipId, { status: "processed" });
    }

    res.redirect("/deals");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// POST Add Comment to Deal (MUST BE BEFORE /:id route)
router.post("/:id/comment", async (req, res) => {
  try {
    // Check if user is logged in
    if (!req.session.user) {
      return res.status(401).send("You must be logged in to comment");
    }

    const deal = await Deal.findById(req.params.id);
    if (!deal) {
      return res.status(404).send("Deal not found");
    }

    const { text } = req.body;
    if (!text || text.trim() === "") {
      return res.redirect(`/deals/${req.params.id}`);
    }

    deal.comments.push({
      author: req.session.user.name,
      text: text.trim(),
      dateAdded: new Date(),
    });

    await deal.save();
    res.redirect(`/deals/${req.params.id}`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// POST Vote on Deal (MUST BE BEFORE /:id route)
router.post("/:id/vote", async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);
    if (!deal) {
      return res.status(404).send("Deal not found");
    }

    const voteType = req.body.vote;
    if (voteType === "up") {
      deal.score += 1;
    } else if (voteType === "down") {
      deal.score -= 1;
    }

    await deal.save();
    res.redirect("/deals");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// GET Deal Details
router.get("/:id", async (req, res) => {
  try {
    if (req.params.id === "new") {
      return res.redirect("/deals/new");
    }

    const deal = await Deal.findById(req.params.id);
    if (!deal) {
      return res.status(404).send("Deal not found");
    }
    res.render("deals/show", {
      title: deal.title,
      deal,
      layout: "./layouts/layout",
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

module.exports = router;
