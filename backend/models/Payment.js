const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({

  txnId: String,

  amount: Number,

  status: {
    type: String,
    enum: ["PENDING", "PAID", "EXPIRED"],
    default: "PENDING",
  },

  expiresAt: Date,

});

module.exports =
  mongoose.model("Payment", paymentSchema);