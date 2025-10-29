import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Root
app.get("/", (req, res) => {
  res.send("✅ SANEX402 Agent is running. Check /.well-known/x402 for API.");
});

// X402 Main Endpoint
app.get("/.well-known/x402", (req, res) => {
  res.json({
    protocol: "x402",
    version: "1.0",
    recipient: process.env.RECIPIENT_ADDRESS || "0x62Ae4503A0430D94ACebF3C3427a940E85511111",
    token: process.env.PAYMENT_TOKEN || "USDC",
    price_usd: parseFloat(process.env.PRICE_USD) || 5,
    resource: process.env.RESOURCE_NAME || "Mint Token",
    description: "Exclusive on-chain data from SANEX402 Agent",
    endpoints: [
      process.env.ENDPOINT_RESOURCES || "https://sanex-ohoy.vercel.app/recipient/0x62Ae4503A0430D94ACebF3C3427a940E85511111/resources"
    ]
  });
});

// Endpoint Daftar Resource
app.get("/recipient/:address/resources", (req, res) => {
  const { address } = req.params;

  res.json({
    recipient: address,
    resources: [
      {
        id: "premium-data",
        name: "Mint Token",
        description: "Exclusive on-chain data from SANEX402 Agent",
        price_usd: 5,
        token: "USDC",
        payment_address: "0x62Ae4503A0430D94ACebF3C3427a940E85511111",
        url: `https://sanex-ohoy.vercel.app/resource/0x62Ae4503A0430D94ACebF3C3427a940E85511111`,
        requires_payment: true
      }
    ]
  });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
