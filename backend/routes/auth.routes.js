const router = require("express").Router();
const jwt = require("jsonwebtoken");

router.post("/login", (req, res) => {
  const { role } = req.body;
  const token = jwt.sign({ role }, process.env.JWT_SECRET);
  res.json({ token, role });
});

module.exports = router;
