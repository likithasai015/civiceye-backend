const express = require("express");
const router = express.Router();

const Complaint = require("../models/Complaint");

router.post("/", async (req, res) => {
  try {
    const { category, description, location } = req.body;

    const complaintId =
      "CE-" + Date.now().toString().slice(-6);

    const complaint = new Complaint({
      complaintId,
      category,
      description,
      location,
    });

    await complaint.save();

    res.status(201).json({
      message: "Complaint Submitted Successfully",
      complaint,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;