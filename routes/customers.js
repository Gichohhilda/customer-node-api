const express = require("express");
const router = express.Router();
const db = require("../db/db");


router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM customers");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.get("/:customer_id", async (req, res) => {
  try {
    const [rows] = await db.query(
    "SELECT * FROM customers WHERE id = ?"
    [req.params.id]
  );

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.post("/", async (req, res) => {
  try {
    const { full_name,email } = req.body;


    const [result] = await db.query(
    "INSERT INTO customers (full_name, email) VALUES (?, ?)",
    [full_name, email]
  );

  res.json({customer_id: result.insertcustomer_id, full_name, email });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.put("/:customer_id", async (req, res) => {
  try {
    const { full_name, email } = req.body;

    await db.query(
    "UPDATE customers SET full_name=?, email=? WHERE customer_id=?",
    [full_name, email, req.params.customer_id]
  );

    res.json({ message: "Customer updated" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.delete("/:customer_id", async (req, res) => {
  try {

    await db.query("DELETE FROM customers WHERE customer_id=?", [req.params.customer_id]);

    res.json({ message: "Customer deleted" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
