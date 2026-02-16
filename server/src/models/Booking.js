const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
{
  buyer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  service: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Service",
    required: true
  },

  bookingDate: {
    type: Date,
    required: true
  },

  quantity: {
    type: Number,
    default: 1
  },

  totalAmount: {
    type: Number,
    required: true
  },

  payment: {
    method: {
      type: String,
      enum: ["online", "offline"],
      default: "online"
    },

    status: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending"
    },

    transactionId: String
  },

  bookingStatus: {
    type: String,
    enum: ["pending", "confirmed", "cancelled", "completed"],
    default: "pending"
  },

  cancellationReason: String

},
{ timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
