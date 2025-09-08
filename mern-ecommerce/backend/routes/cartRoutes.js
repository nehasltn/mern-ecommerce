const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");
const router = express.Router();

// Add to cart
router.post("/add", auth, async (req, res) => {
  const user = await User.findById(req.user);
  const { productId, quantity } = req.body;
  const item = user.cart.find(i => i.productId === productId);
  if (item) item.quantity += quantity;
  else user.cart.push({ productId, quantity });
  await user.save();
  res.json(user.cart);
});

// Remove from cart
router.post("/remove", auth, async (req, res) => {
  const user = await User.findById(req.user);
  user.cart = user.cart.filter(i => i.productId !== req.body.productId);
  await user.save();
  res.json(user.cart);
});

// Get cart
router.get("/", auth, async (req, res) => {
  const user = await User.findById(req.user);
  res.json(user.cart);
});

module.exports = router;