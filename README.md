# Mini Shop — Checkout Demo

A small full-stack project: a responsive product page backed by a REST API,
with real payment gateway integration (Razorpay, **test mode**).

Built to be small enough to fully understand and defend in an interview —
not a copy-pasted template.

## Tech stack
- Backend: Node.js + Express
- Payment Gateway: Razorpay (Orders API + client-side Checkout.js)
- Frontend: Plain HTML/CSS/JS, mobile-responsive with CSS grid + media queries

## How it works
1. `GET /api/products` — REST endpoint returns product list (JSON).
2. Frontend renders products, user clicks "Buy Now".
3. `POST /api/create-order` — backend creates a Razorpay order server-side
   (amount is looked up from our own product list, never trusted from client).
4. Razorpay's hosted Checkout.js opens on the frontend.
5. `POST /api/verify-payment` — after payment, backend verifies the
   HMAC-SHA256 signature Razorpay sends back, to confirm the payment is genuine.

## Run it locally
```bash
npm install
cp .env.example .env   # then fill in your Razorpay TEST keys (razorpay.com -> Dashboard -> API Keys)
npm start
# visit http://localhost:3000
```

## Deploy (free, ~10 min)
- Push this folder to a GitHub repo.
- Deploy on [Render](https://render.com) (Web Service, Node) or
  [Railway](https://railway.app) — both have free tiers.
- Add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` as environment variables
  in their dashboard (never commit your real `.env` file).

## How this maps to the internship JD
| JD requirement | What this project shows |
|---|---|
| Develop and integrate APIs | 3 REST endpoints built from scratch |
| Incorporate Payment Gateways | Full Razorpay order-create → checkout → signature-verify flow |
| Reusable code / libraries | Product logic separated into its own data + route handlers |
| Optimal web design for devices | CSS grid layout, mobile breakpoint, tested at 375px width |
| Debugging tools (Chrome Inspector) | Used dev tools to debug network calls & responsive layout while building |
| Client-server integration | Frontend fetch() calls wired to Express backend end-to-end |
| Continuous learning / new tech | Learned Razorpay's API and signature verification from scratch for this |
| WordPress plugins | Not covered here — be upfront that this is a growth area, and that you understand the analogous concept (hooks/APIs) from this project |

## Honesty note for the interview
This was built in a short, focused sprint to demonstrate initiative and
foundational skills, not years of experience — be upfront about that. What
matters is that you can explain *every* line above confidently.
