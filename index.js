import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const RECIPIENT_ADDRESS = process.env.RECIPIENT_ADDRESS || "0x62Ae4503A0430D94ACebF3C3427a940E85511111";
const PAYMENT_TOKEN = process.env.PAYMENT_TOKEN || "USDC";
const PRICE_USD = process.env.PRICE_USD || 5;
const RESOURCE_NAME = process.env.RESOURCE_NAME || "Mint Token";

// Hardcode URL Vercel publik
const BASE_URL = process.env.BASE_URL || "https://sanex-ohoy.vercel.app";

// ===== Endpoint utama X402 =====
app.get("/.well-known/x402", (req, res) => {
  res.json({
    protocol: "x402",
    version: "1.0",
    recipient: RECIPIENT_ADDRESS,
    token: PAYMENT_TOKEN,
    price_usd: Number(PRICE_USD),
    resource: RESOURCE_NAME,
    description: "Exclusive on-chain data from SANEX402 Agent",
    endpoints: [
      `${BASE_URL}/recipient/${RECIPIENT_ADDRESS}/resources`
    ]
  });
});

// ===== Endpoint daftar resource 402 compliant =====
app.get("/recipient/:address/resources", (req, res) => {
  const { address } = req.params;
  const paid = req.query.paid === "true"; // sementara untuk testing / demo

  if (!paid) {
    // Belum bayar → 402 Payment Required
    return res.status(402).json({ error: "Payment required to access this resource." });
  }

  // Sudah bayar → kembalikan JSON resource
  res.json({
    recipient: address,
    resources: [
      {
        id: "premium-data",
        name: RESOURCE_NAME,
        description: "Exclusive on-chain data from SANEX402 Agent",
        price_usd: Number(PRICE_USD),
        token: PAYMENT_TOKEN,
        payment_address: RECIPIENT_ADDRESS,
        url: `${BASE_URL}/resource/${RECIPIENT_ADDRESS}`,
        requires_payment: true
      }
    ]
  });
});

// ===== Endpoint individual resource =====
app.get("/resource/:address", (req, res) => {
  const { address } = req.params;

  res.json({
    recipient: address,
    resource: {
      id: "premium-data",
      name: RESOURCE_NAME,
      description: "Exclusive on-chain data from SANEX402 Agent",
      price_usd: Number(PRICE_USD),
      token: PAYMENT_TOKEN,
      payment_address: RECIPIENT_ADDRESS
    }
  });
});

// ===== Jalankan server =====
app.listen(PORT, () => {
  console.log(`✅ SANEX402 Agent is running. Check /.well-known/x402 for API. Port: ${PORT}`);
});
