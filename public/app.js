// app.js — fetches products from our own REST API, then handles the
// Razorpay checkout flow when a user clicks "Buy Now".

async function loadProducts() {
  const res = await fetch("/api/products");
  const products = await res.json();

  const container = document.getElementById("product-list");
  container.innerHTML = products
    .map(
      (p) => `
      <div class="card">
        <h3>${p.name}</h3>
        <div class="price">₹${p.price}</div>
        <button onclick="buyNow(${p.id})">Buy Now</button>
      </div>`
    )
    .join("");
}

async function buyNow(productId) {
  // 1. Ask our backend to create a Razorpay order
  const res = await fetch("/api/create-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId }),
  });
  const { order, key_id, product } = await res.json();

  // 2. Open Razorpay's hosted checkout UI
  const rzp = new Razorpay({
    key: key_id,
    amount: order.amount,
    currency: order.currency,
    name: "Mini Shop",
    description: product.name,
    order_id: order.id,
    handler: async function (response) {
      // 3. Verify the payment signature on our backend
      const verifyRes = await fetch("/api/verify-payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(response),
      });
      const result = await verifyRes.json();
      alert(result.success ? "Payment verified! ✅" : "Verification failed.");
    },
    theme: { color: "#1a1a2e" },
  });

  rzp.open();
}

loadProducts();
