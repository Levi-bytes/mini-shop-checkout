// server.js
// Simple Express backend: REST API + Razorpay payment gateway integration.
// This is intentionally small and readable — you should be able to explain
// every line of this in an interview.

const express = require("express");
const crypto = require("crypto");
const Razorpay = require("razorpay");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(express.static("public")); // serves index.html, style.css, etc.

// --- Razorpay instance (test mode keys go in .env, never hardcode them) ---
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// --- Mock "database" of products (reusable module-style data) ---
const products = [
  { id: 1, name: "Wireless Mouse", price: 499 },
  { id: 2, name: "Mechanical Keyboard", price: 2499 },
  { id: 3, name: "USB-C Hub", price: 1299 },
];

// --- REST API: GET all products ---
app.get("/api/products", (req, res) => {
  res.json(products);
});

// --- REST API: create a Razorpay order for a given product ---
app.post("/api/create-order", async (req, res) => {
  try {
    const { productId } = req.body;
    const product = products.find((p) => p.id === productId);
    if (!product) return res.status(404).json({ error: "Product not found" });

    const order = await razorpay.orders.create({
      amount: product.price * 100, // Razorpay expects paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    res.json({ order, key_id: process.env.RAZORPAY_KEY_ID, product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Order creation failed" });
  }
});

// --- REST API: verify payment signature after checkout completes ---
app.post("/api/verify-payment", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    // In a real app: mark order as paid in the database here.
    res.json({ success: true });
  } else {
    res.status(400).json({ success: false, error: "Signature mismatch" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
