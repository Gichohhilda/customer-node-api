const express = require("express");
const router = express.Router();
const db = require("../db/db");


router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT  customer_id, full_name, email FROM customers");

    res.status(200).json({
     success: true,
     message: "Customers retrieved successfully",
     data: rows
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });

  }
});


router.get("/:customer_id", async (req, res) => {
  try {

    const [rows] = await db.query(
    "SELECT  customer_id, full_name, email FROM customers WHERE customer_id = ?"
    [req.params.id]
  );

    if (rows.length === 0) {
     return res.status(404).json({
        success: false,
        message: "Customer not found"
     });
    }

    res.status(200).json({
      success: true,
      data: rows[0]
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });

  }
});


router.post("/", async (req, res) => {
  try {

    const { full_name,email } = req.body;

    if (!full_name || !email) {
      return res.status(400).json({
        success: false,
        message: "full_name and email are required"
      });
    }


    const [result] = await db.query(
    "INSERT INTO customers (full_name, email) VALUES (?, ?)",
    [full_name, email]
  );

    res.status(201).json({
      success: true,
      message: "Customer created successfully",
      customerId: result.insertCustomer_id
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });

  }
});


router.put("/:customer_id", async (req, res) => {
  try {

    const { full_name, email } = req.body;

    const [result] =  await db.query(
    "UPDATE customers SET full_name=?, email=? WHERE customer_id=?",
    [full_name, email, req.params.customer_id]
  );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }

    res.status(200).json({
     success: true,
     message: "Customer updated successfully"
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });

  }
});


router.delete("/:customer_id", async (req, res) => {
  try {

    const [result] = await db.query("DELETE FROM customers WHERE customer_id=?", [req.params.customer_id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Customer not found"
      });
    }


    res.status(200).json({
     success: true,
     message: "Customer deleted successfully"
 });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });

  }
});

module.exports = router;
