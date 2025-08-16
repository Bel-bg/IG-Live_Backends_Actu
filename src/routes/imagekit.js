const express = require("express");
const { imagekit } = require("../lib/imagekit");
const router = express.Router();

router.get("/signature", (req, res) => {
  const authenticationParameters = imagekit.getAuthenticationParameters();
  res.json(authenticationParameters);
});

module.exports = router;
