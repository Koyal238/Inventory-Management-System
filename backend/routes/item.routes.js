const router = require("express").Router();
const Item = require("../models/Item");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

// READ (search + sort)
router.get("/", auth, async (req, res) => {
  const { search = "" } = req.query;
  const items = await Item.find({
    itemName: { $regex: search, $options: "i" }
  });
  res.json(items);
});

// CREATE (Admin)
router.post("/", auth, role(["admin"]), async (req, res) => {
  res.json(await Item.create(req.body));
});

// UPDATE (Admin + Staff)
router.put("/:id", auth, role(["admin", "staff"]), async (req, res) => {
  await Item.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Updated" });
});

// DELETE (Admin)
router.delete("/:id", auth, role(["admin"]), async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// LOW STOCK REPORT
router.get("/low-stock", auth, role(["admin"]), async (req, res) => {
  const items = await Item.find({
    $expr: { $lt: ["$quantity", "$minStock"] }
  });
  res.json(items);
});

module.exports = router;
