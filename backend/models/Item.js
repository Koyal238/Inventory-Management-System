const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema({
  itemName: String,
  sku: String,
  description: String,
  quantity: Number,
  unit: String,
  minStock: Number,
  supplier: String
});

module.exports = mongoose.model("Item", ItemSchema);
