const express = require("express");
require("dotenv").config();


const app = express();


app.use(express.json());


const customerRoutes = require("./routes/customers");


app.use("/customers", customerRoutes);


app.get("/", (req, res) => {
    res.send("Server is working");
});

const PORT = process.env.PORT || 9000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
