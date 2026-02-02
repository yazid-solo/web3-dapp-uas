const express = require("express");
const router = express.Router();

const dummyTransactions = [
  { id: 1, from: "0x1234...abcd", to: "0x5678...efgh", amount: "0.5 ETH", timestamp: "2025-01-12" },
  { id: 2, from: "0x9999...aaaa", to: "0x8888...bbbb", amount: "1.2 ETH", timestamp: "2025-01-11" }
];

router.get("/", (req, res) => {
  res.json({ success: true, data: dummyTransactions });
});

module.exports = router;
