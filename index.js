import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Endpoint utama: /.well-known/x402
app.get("/.well-known/x402", (req, res) => {
  res.json({
    protocol: "x402",
    version: "1.0",
    recipient: "0x62Ae4503A0430D94ACebF3C3427a940E85511111",
    token: "USDC",
    price_usd: 5,
    resource: "Mint Token",
    description: "Exclusive on-chain data from SANEX402 Agent",
    endpoints: [
      "https://sanex402-nherkww3t-ega-stias-projects.vercel.app/recipient/0x62Ae4503A0430D94ACebF3C3427a940E85511111/resources"
    ]
  });
});

// Endpoint daftar resource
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
        url: "https://sanex402-nherkww3t-ega-stias-projects.vercel.app/resource/0x62Ae4503A0430D94ACebF3C3427a940E85511111",
        requires_payment: true
      }
    ]
  });
});

// Jalankan server lokal
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
