Mini Shop — Checkout Demo

A full-stack e-commerce checkout flow built with Node.js and Express, featuring
real payment gateway integration via Razorpay.

Live demo: https://mini-shop-checkout.onrender.com
(hosted on Render's free tier — may take 30-50s to wake up if idle)

Features


REST API for product listing and order management
Razorpay payment gateway integration (order creation, hosted checkout, and
server-side signature verification)
Responsive UI built with vanilla JS and CSS Grid — works across mobile and
desktop breakpoints
Clean separation between API routes and static frontend assets


Tech Stack

Backend: Node.js, Express
Payments: Razorpay Orders API + Checkout.js
Frontend: HTML, CSS, JavaScript (no framework)

How It Works


GET /api/products returns the product catalog as JSON.
On checkout, POST /api/create-order creates a Razorpay order server-side
— the price is always looked up from the backend's own product data, never
trusted from the client, to prevent tampering.
Razorpay's hosted Checkout UI handles the payment.
POST /api/verify-payment verifies the returned payment signature using
HMAC-SHA256 before confirming success.


Getting Started

```bash
git clone https://github.com/Levi-bytes/mini-shop-checkout.git
cd mini-shop-checkout
npm install
cp env.example .env   # add your own Razorpay test API keys
npm start
```

Visit `http://localhost:3000\`.

Environment Variables

VariableDescription`RAZORPAY_KEY_ID`Razorpay API key ID (test mode)`RAZORPAY_KEY_SECRET`Razorpay API key secret`PORT`Port to run the server on (default 3000)

Possible Improvements


Persist orders in a database instead of in-memory data
Add user authentication
Add order history and admin views


License

MIT
