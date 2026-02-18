var express = require("express");
var router = express.Router();

/* GET home page. */
router.get("/", function (req, res, next) {
  const successMessage = req.session.successMessage;
  delete req.session.successMessage; // Clear message after reading
  
  res.render("index", {
    layout: "./layouts/layout",
    title: "DealHunter - Find the Best Deals",
    welcome: "Hello World!",
    successMessage: successMessage
  });
});

router.get("/about", function (req, res, next) {
  res.render("about", {
    layout: "./layouts/layout",
    title: "About",
    welcome: "Hello World!",
  });
});

module.exports = router;
