var express = require("express");
var router = express.Router();

/* GET home page. */
router.get("/", function (req, res, next) {
  res.render("index", {
    layout: "./layouts/empty",
    title: "Express",
    welcome: "Hello World!",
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
