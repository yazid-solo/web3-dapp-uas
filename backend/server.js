const express = require("express");
const cors = require("cors");

const transactionsRouter = require("./routes/transactions");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/transactions", transactionsRouter);

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend jalan di http://localhost:${PORT}`));
