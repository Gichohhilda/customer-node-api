const express = require("express");
require("dotenv").config();

const customerRoutes = require("./routes/customers");

const app = express();

app.use(express.json());

app.use("/customers", customerRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
