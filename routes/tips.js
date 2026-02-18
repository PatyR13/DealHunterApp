const express = require("express");
const router = express.Router();
const Tip = require("../models/Tip");

const allowedStatuses = ["new", "processed", "rejected"];
const allowedSorts = ["newest", "oldest"];

function isValidUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidEmail(value) {
  if (!value) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function ensureLoggedIn(req, res) {
  if (!req.session.user) {
    res.redirect("/auth/login");
    return false;
  }
  return true;
}

function buildDealPrefill(tip) {
  const normalizedMessage = tip.message.trim();
  const titleBase = normalizedMessage.length > 57
    ? `${normalizedMessage.slice(0, 57)}...`
    : normalizedMessage;

  const descriptionLines = [
    normalizedMessage,
    "",
    `Source URL: ${tip.url}`,
  ];

  if (tip.email) {
    descriptionLines.push(`Contact email: ${tip.email}`);
  }

  return {
    title: `Tip: ${titleBase}`,
    description: descriptionLines.join("\n"),
    imageUrl: "",
    category: "Other",
    tipId: String(tip._id),
  };
}

router.get("/", async (req, res) => {
  const tipMessage = req.session.tipMessage;
  delete req.session.tipMessage;

  if (!req.session.user) {
    return res.render("tips/index", {
      title: "Tips",
      layout: "./layouts/layout",
      mode: "public",
      tipMessage,
      errors: [],
      formData: {
        url: "",
        message: "",
        email: "",
      },
      showBackToList: false,
    });
  }

  try {
    const status = allowedStatuses.includes(req.query.status) ? req.query.status : "all";
    const sort = allowedSorts.includes(req.query.sort) ? req.query.sort : "newest";

    const filters = {};
    if (status !== "all") {
      filters.status = status;
    }

    const sortCriteria = sort === "oldest" ? { dateAdded: 1 } : { dateAdded: -1 };

    const tips = await Tip.find(filters).sort(sortCriteria).lean();

    res.render("tips/index", {
      title: "Tips",
      layout: "./layouts/layout",
      mode: "admin",
      tipMessage,
      tips,
      selectedStatus: status,
      selectedSort: sort,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

router.get("/new", (req, res) => {
  const tipMessage = req.session.tipMessage;
  delete req.session.tipMessage;

  res.render("tips/index", {
    title: "Add Tip",
    layout: "./layouts/layout",
    mode: "public",
    tipMessage,
    errors: [],
    formData: {
      url: "",
      message: "",
      email: req.session.user?.email || "",
    },
    showBackToList: Boolean(req.session.user),
  });
});

router.post("/", async (req, res) => {
  const url = (req.body.url || "").trim();
  const message = (req.body.message || "").trim();
  const email = (req.body.email || "").trim();
  const errors = [];

  if (!url) {
    errors.push("URL is required.");
  } else if (!isValidUrl(url)) {
    errors.push("Please provide a valid URL (http/https).");
  }

  if (!message) {
    errors.push("Message is required.");
  } else if (message.length > 500) {
    errors.push("Message cannot exceed 500 characters.");
  }

  if (email && !isValidEmail(email)) {
    errors.push("Please provide a valid email address.");
  }

  if (errors.length > 0) {
    return res.status(400).render("tips/index", {
      title: "Tips",
      layout: "./layouts/layout",
      mode: "public",
      tipMessage: null,
      errors,
      formData: { url, message, email },
      showBackToList: Boolean(req.session.user),
    });
  }

  try {
    const tip = new Tip({
      url,
      message,
      email,
      status: "new",
    });

    await tip.save();
    req.session.tipMessage = "Thank you! Your tip has been submitted.";
    res.redirect(req.session.user ? "/tips/new" : "/tips");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

router.get("/:id", async (req, res) => {
  if (!ensureLoggedIn(req, res)) return;

  try {
    const tipDetailMessage = req.session.tipDetailMessage;
    delete req.session.tipDetailMessage;

    const tip = await Tip.findById(req.params.id).lean();

    if (!tip) {
      return res.status(404).send("Tip not found");
    }

    res.render("tips/show", {
      title: "Tip Details",
      layout: "./layouts/layout",
      tip,
      tipDetailMessage,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

router.post("/:id/status", async (req, res) => {
  if (!ensureLoggedIn(req, res)) return;

  const status = (req.body.status || "").trim();

  if (!allowedStatuses.includes(status)) {
    req.session.tipDetailMessage = "Invalid status selected.";
    return res.redirect(`/tips/${req.params.id}`);
  }

  try {
    const updatedTip = await Tip.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedTip) {
      return res.status(404).send("Tip not found");
    }

    req.session.tipDetailMessage = "Tip status has been updated.";
    res.redirect(`/tips/${req.params.id}`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

router.post("/:id/delete", async (req, res) => {
  if (!ensureLoggedIn(req, res)) return;

  try {
    const deletedTip = await Tip.findByIdAndDelete(req.params.id);

    if (!deletedTip) {
      return res.status(404).send("Tip not found");
    }

    req.session.tipMessage = "Tip has been deleted.";
    res.redirect("/tips");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

router.get("/:id/create-deal", async (req, res) => {
  if (!ensureLoggedIn(req, res)) return;

  try {
    const tip = await Tip.findById(req.params.id).lean();

    if (!tip) {
      return res.status(404).send("Tip not found");
    }

    const prefill = buildDealPrefill(tip);
    const query = new URLSearchParams(prefill).toString();
    res.redirect(`/deals/new?${query}`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

module.exports = router;
